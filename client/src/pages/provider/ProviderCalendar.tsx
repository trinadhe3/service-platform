import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import SlideOver from "@/components/ui/SlideOver";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  blockSlotById,
  generateProviderSlots,
  getProviderCalendar,
  getProviderSlotsByDate,
  unblockSlotById,
} from "@/services/providerService";
import type { GenerateSlotsPayload, ProviderCalendarDay, ProviderSlot } from "@/types/dashboard";
import { useEffect } from "react";

function monthLabel(date: Date): string {
  return date.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
}

function buildMonthDays(current: Date): Date[] {
  const year = current.getFullYear();
  const month = current.getMonth();
  const start = new Date(year, month, 1);
  const end = new Date(year, month + 1, 0);
  const days: Date[] = [];
  for (let i = 1; i <= end.getDate(); i += 1) {
    days.push(new Date(year, month, i));
  }
  return days;
}

export default function ProviderCalendar() {
  const [monthDate, setMonthDate] = useState(() => new Date());
  const [calendarData, setCalendarData] = useState<ProviderCalendarDay[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [slots, setSlots] = useState<ProviderSlot[]>([]);
  const [openPanel, setOpenPanel] = useState(false);
  const [generateOpen, setGenerateOpen] = useState(false);
  const [generatePayload, setGeneratePayload] = useState<GenerateSlotsPayload>({
    fromDate: "",
    toDate: "",
    startTime: "09:00",
    endTime: "18:00",
    durationMinutes: 60,
    breakMinutes: 10,
  });

  const days = useMemo(() => buildMonthDays(monthDate), [monthDate]);

  const loadMonth = async () => {
    const month = `${monthDate.getFullYear()}-${String(monthDate.getMonth() + 1).padStart(2, "0")}`;
    const data = await getProviderCalendar({ month });
    setCalendarData(data);
  };

  useEffect(() => {
    void loadMonth();
  }, [monthDate]);

  const openDate = async (date: string) => {
    setSelectedDate(date);
    const daySlots = await getProviderSlotsByDate(date);
    setSlots(daySlots);
    setOpenPanel(true);
  };

  const toggleSlot = async (slot: ProviderSlot) => {
    if (slot.status === "BOOKED") return;
    if (slot.status === "BLOCKED") {
      await unblockSlotById(slot.id);
      toast.success("Slot unblocked");
    } else {
      await blockSlotById(slot.id);
      toast.success("Slot blocked");
    }
    await openDate(selectedDate);
    await loadMonth();
  };

  const generate = async () => {
    const response = await generateProviderSlots(generatePayload);
    toast.success(`Generated ${response.generatedCount} slots`);
    setGenerateOpen(false);
    await loadMonth();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border bg-white p-4 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setMonthDate((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1))}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <p className="min-w-44 text-center font-semibold">{monthLabel(monthDate)}</p>
          <Button variant="outline" size="sm" onClick={() => setMonthDate((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1))}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        <Button onClick={() => setGenerateOpen(true)}>
          <Plus className="mr-1 h-4 w-4" /> Generate Slots
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-2 rounded-2xl border bg-white p-3 sm:grid-cols-4 lg:grid-cols-7 dark:bg-slate-900">
        {days.map((date) => {
          const iso = date.toISOString().slice(0, 10);
          const info = calendarData.find((item) => item.date === iso);
          return (
            <button key={iso} className="rounded-xl border p-3 text-left hover:border-primary" onClick={() => void openDate(iso)}>
              <p className="font-semibold">{date.getDate()}</p>
              <p className="mt-2 flex items-center gap-1 text-xs text-emerald-600">
                <span className="h-2 w-2 rounded-full bg-emerald-500" /> {info?.availableSlots ?? 0} available
              </p>
              <p className="mt-1 flex items-center gap-1 text-xs text-indigo-600">
                <span className="h-2 w-2 rounded-full bg-indigo-500" /> {info?.bookedSlots ?? 0} booked
              </p>
            </button>
          );
        })}
      </div>

      <SlideOver open={openPanel} title={selectedDate ? `Slots for ${selectedDate}` : "Slots"} onClose={() => setOpenPanel(false)}>
        <div className="space-y-3">
          {slots.map((slot) => (
            <div key={slot.id} className="flex items-center justify-between rounded-xl border p-3">
              <div>
                <p className="font-semibold">{slot.startTime} - {slot.endTime}</p>
                <p className="text-xs text-slate-500">{slot.status}</p>
              </div>
              <label className="inline-flex items-center gap-2">
                <input type="checkbox" disabled={slot.status === "BOOKED"} checked={slot.status === "BLOCKED"} onChange={() => void toggleSlot(slot)} />
                <span className="text-xs">Block</span>
              </label>
            </div>
          ))}
          {slots.length === 0 ? <p className="text-sm text-slate-500">No slots available.</p> : null}
        </div>
      </SlideOver>

      <SlideOver open={generateOpen} title="Generate Slots" onClose={() => setGenerateOpen(false)}>
        <div className="space-y-3">
          <Input type="date" value={generatePayload.fromDate} onChange={(e) => setGeneratePayload((p) => ({ ...p, fromDate: e.target.value }))} />
          <Input type="date" value={generatePayload.toDate} onChange={(e) => setGeneratePayload((p) => ({ ...p, toDate: e.target.value }))} />
          <Input type="time" value={generatePayload.startTime} onChange={(e) => setGeneratePayload((p) => ({ ...p, startTime: e.target.value }))} />
          <Input type="time" value={generatePayload.endTime} onChange={(e) => setGeneratePayload((p) => ({ ...p, endTime: e.target.value }))} />
          <select
            value={generatePayload.durationMinutes}
            onChange={(e) => setGeneratePayload((p) => ({ ...p, durationMinutes: Number(e.target.value) as 30 | 60 | 90 }))}
            className="h-11 rounded-xl border border-slate-300 px-3 text-sm dark:bg-slate-900"
          >
            <option value={30}>30 min</option>
            <option value={60}>60 min</option>
            <option value={90}>90 min</option>
          </select>
          <Input
            type="number"
            placeholder="Break minutes"
            value={generatePayload.breakMinutes}
            onChange={(e) => setGeneratePayload((p) => ({ ...p, breakMinutes: Number(e.target.value) }))}
          />
          <Button className="w-full" onClick={() => void generate()}>
            Generate
          </Button>
        </div>
      </SlideOver>
    </div>
  );
}
