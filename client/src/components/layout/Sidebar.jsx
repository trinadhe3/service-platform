function Sidebar({ items = [] }) {
	return (
		<aside className="rounded-2xl border border-brand-200 bg-white p-4 shadow-panel">
			<ul className="space-y-2 text-sm">
				{items.map((item) => (
					<li key={item.label} className="rounded-lg px-3 py-2 hover:bg-brand-50">
						{item.label}
					</li>
				))}
			</ul>
		</aside>
	);
}

export default Sidebar;
