function DatePicker({ value, onChange, min }) {
	return (
		<input
			type="date"
			value={value}
			min={min}
			onChange={(event) => onChange(event.target.value)}
			className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
		/>
	);
}

export default DatePicker;
