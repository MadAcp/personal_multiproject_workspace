import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const NavGroup = ({ icon, label, children, expanded, active }) => {
    const [isOpen, setIsOpen] = useState(active);

    return (
        <div className="space-y-1">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all text-[var(--text-muted)] hover:bg-gray-100 dark:hover:bg-white/10 ${active && !isOpen ? 'border-l-4 border-[var(--accent)]' : ''}`}
            >
                <div className="flex-shrink-0">{icon}</div>
                {expanded && (
                    <>
                        <span className="font-semibold flex-1 text-left">{label}</span>
                        <ChevronDown size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </>
                )}
            </button>
            {isOpen && expanded && <div className="space-y-1">{children}</div>}
        </div>
    );
};

export default NavGroup;

