import { LayoutDashboard, Menu, X } from 'lucide-react';

const MobileHeader = ({ mobileMenuOpen, setMobileMenuOpen }) => (
    <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-[var(--bg-card)] border-b border-[var(--border)] flex items-center justify-between px-6 z-50">
        <div className="flex items-center gap-2 font-bold text-xl text-[var(--accent)]">
            <LayoutDashboard size={24} />
            <span>Zenith</span>
        </div>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
        </button>
    </div>
);

export default MobileHeader;

