const NavItem = ({ icon, label, active, isSubItem, expanded, onClick }) => (
    <button
        onClick={onClick}
        className={`
            w-full flex items-center gap-4 p-3 rounded-xl transition-all duration-200
            ${active ? 'text-white shadow-lg' : 'hover:bg-gray-100 dark:hover:bg-white/10'}
            ${isSubItem ? 'pl-12 text-sm' : ''}
        `}
        style={active ? { backgroundColor: 'var(--accent)' } : { color: 'var(--text-muted)' }}
    >
        <div className="flex-shrink-0">{icon}</div>
        {expanded && <span className="font-semibold">{label}</span>}
        {active && expanded && <div className="ml-auto w-1.5 h-1.5 bg-white rounded-full"></div>}
    </button>
);

export default NavItem;

