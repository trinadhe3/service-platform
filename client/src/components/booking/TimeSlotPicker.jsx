function TimeSlotPicker({ slots = [], selectedSlot, onSelect }) {
	return (
		<div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
			{slots.map((item) => (
				<button
					key={item.slot}
					type="button"
					onClick={() => item.isAvailable && onSelect(item.slot)}
					disabled={!item.isAvailable}
					className={`rounded-lg border px-3 py-2 text-sm ${
						selectedSlot === item.slot
							? "border-brand-600 bg-brand-100"
							: "border-slate-200 bg-white"
					} ${!item.isAvailable ? "cursor-not-allowed opacity-50" : "hover:border-brand-400"}`}
				>
					{item.slot}
				</button>
			))}
		</div>
	);
}

export default TimeSlotPicker;
