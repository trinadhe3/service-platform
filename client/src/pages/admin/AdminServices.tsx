import { Edit3, Plus, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import DataTable, { type TableColumn } from "@/components/ui/DataTable";
import SlideOver from "@/components/ui/SlideOver";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  createAdminService,
  getAdminServices,
  getProvidersForSelect,
  softDeleteAdminService,
  toggleAdminServiceStatus,
  updateAdminService,
} from "@/services/adminService";
import type { AdminServiceItem, AdminServicePayload } from "@/types/dashboard";

const initialForm: AdminServicePayload = {
  name: "",
  description: "",
  category: "",
  providerId: 0,
  basePrice: 0,
  weekendPrice: undefined,
  durationMinutes: 60,
  active: true,
};

export default function AdminServices() {
  const [rows, setRows] = useState<AdminServiceItem[]>([]);
  const [providers, setProviders] = useState<Array<{ id: number; name: string }>>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AdminServiceItem | null>(null);
  const [form, setForm] = useState<AdminServicePayload>(initialForm);

  const load = async () => {
    setLoading(true);
    try {
      const [servicesRes, providersRes] = await Promise.all([getAdminServices({ page: 0, size: 100 }), getProvidersForSelect()]);
      setRows(servicesRes.content);
      setProviders(providersRes);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const openCreate = () => {
    setEditing(null);
    setForm(initialForm);
    setOpen(true);
  };

  const openEdit = (item: AdminServiceItem) => {
    setEditing(item);
    setForm({
      name: item.name,
      description: item.description,
      category: item.category,
      providerId: item.providerId,
      basePrice: item.basePrice,
      weekendPrice: item.weekendPrice,
      durationMinutes: item.durationMinutes,
      active: item.active,
    });
    setOpen(true);
  };

  const submit = async () => {
    if (!form.name || !form.category || !form.providerId || !form.basePrice) {
      toast.error("Please fill all required fields");
      return;
    }

    if (editing) {
      await updateAdminService(editing.id, form);
      toast.success("Service updated");
    } else {
      await createAdminService(form);
      toast.success("Service created");
    }
    setOpen(false);
    await load();
  };

  const remove = async (id: number) => {
    if (!window.confirm("Delete this service?")) return;
    await softDeleteAdminService(id);
    toast.success("Service deleted");
    await load();
  };

  const columns: TableColumn<AdminServiceItem>[] = useMemo(
    () => [
      { key: "name", header: "Name", render: (r) => r.name },
      { key: "category", header: "Category", render: (r) => r.category },
      { key: "provider", header: "Provider", render: (r) => r.providerName },
      { key: "base", header: "Base Price", render: (r) => `₹${r.basePrice}` },
      { key: "weekend", header: "Weekend Price", render: (r) => (r.weekendPrice ? `₹${r.weekendPrice}` : "--") },
      { key: "duration", header: "Duration", render: (r) => `${r.durationMinutes} min` },
      {
        key: "status",
        header: "Status",
        render: (r) => (
          <label className="inline-flex cursor-pointer items-center gap-2" onClick={(e) => e.stopPropagation()}>
            <input
              type="checkbox"
              checked={r.active}
              onChange={async (e) => {
                await toggleAdminServiceStatus(r.id, e.target.checked);
                void load();
              }}
            />
            <span className="text-xs">{r.active ? "Active" : "Inactive"}</span>
          </label>
        ),
      },
      {
        key: "actions",
        header: "",
        render: (r) => (
          <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
            <Button variant="outline" size="sm" onClick={() => openEdit(r)}>
              <Edit3 className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={() => void remove(r.id)}>
              <Trash2 className="h-4 w-4 text-rose-600" />
            </Button>
          </div>
        ),
      },
    ],
    [rows]
  );

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={openCreate}>
          <Plus className="mr-1 h-4 w-4" /> Add Service
        </Button>
      </div>

      <DataTable columns={columns} data={rows} loading={loading} getRowKey={(row) => row.id} />

      <SlideOver open={open} title={editing ? "Edit Service" : "Add Service"} onClose={() => setOpen(false)}>
        <div className="space-y-3">
          <Input placeholder="Name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
          <textarea
            className="min-h-24 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:bg-slate-900"
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
          />
          <Input placeholder="Category" value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} />
          <select
            className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm dark:bg-slate-900"
            value={form.providerId}
            onChange={(e) => setForm((f) => ({ ...f, providerId: Number(e.target.value) }))}
          >
            <option value={0}>Select Provider</option>
            {providers.map((provider) => (
              <option key={provider.id} value={provider.id}>
                {provider.name}
              </option>
            ))}
          </select>
          <div className="grid gap-3 sm:grid-cols-2">
            <Input
              type="number"
              placeholder="Base Price"
              value={form.basePrice || ""}
              onChange={(e) => setForm((f) => ({ ...f, basePrice: Number(e.target.value) }))}
            />
            <Input
              type="number"
              placeholder="Weekend Price"
              value={form.weekendPrice || ""}
              onChange={(e) => setForm((f) => ({ ...f, weekendPrice: Number(e.target.value) || undefined }))}
            />
          </div>
          <Input
            type="number"
            placeholder="Duration (minutes)"
            value={form.durationMinutes || ""}
            onChange={(e) => setForm((f) => ({ ...f, durationMinutes: Number(e.target.value) }))}
          />
          <Button className="w-full" onClick={() => void submit()}>
            {editing ? "Save Changes" : "Create Service"}
          </Button>
        </div>
      </SlideOver>
    </div>
  );
}
