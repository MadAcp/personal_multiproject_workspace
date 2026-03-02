import { useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, FolderRoot, PlusCircle, Settings, X, Menu } from 'lucide-react';
import NavItem from './NavItem';
import NavGroup from './NavGroup';

const Sidebar = ({ sidebarOpen, setSidebarOpen, mobileMenuOpen }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const path = location.pathname;

    return (
        <aside className={`
            fixed inset-y-0 left-0 z-40 bg-[var(--bg-card)] border-r border-[var(--border)] sidebar-transition
            ${sidebarOpen ? 'w-72' : 'w-20'}
            ${mobileMenuOpen ? 'translate-x-0 w-full' : '-translate-x-full lg:translate-x-0'}
        `}>
            <div className="flex flex-col h-full p-6">
                <div className="flex items-center justify-between mb-10">
                    {sidebarOpen && (
                        <div className="flex items-center gap-2 font-bold text-2xl text-[var(--accent)]">
                            <LayoutDashboard size={28} />
                            <span>Zenith</span>
                        </div>
                    )}
                    <button className="hidden lg:block text-[var(--text-muted)]" onClick={() => setSidebarOpen(!sidebarOpen)}>
                        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>

                <nav className="flex-1 space-y-2">
                    <NavItem
                        icon={<LayoutDashboard size={22} />}
                        label="Dashboard"
                        active={path === '/dashboard' || path === '/'}
                        expanded={sidebarOpen}
                        onClick={() => navigate('/dashboard')}
                    />
                    <NavGroup
                        icon={<FolderRoot size={22} />}
                        label="Projects"
                        expanded={sidebarOpen}
                        active={path.startsWith('/projects')}
                    >
                        <NavItem
                            label="All Portfolio"
                            active={path === '/projects'}
                            isSubItem
                            expanded={sidebarOpen}
                            onClick={() => navigate('/projects')}
                        />
                        <NavItem
                            label="Archived"
                            active={path === '/projects-archived'}
                            isSubItem
                            expanded={sidebarOpen}
                            onClick={() => navigate('/projects-archived')}
                        />
                    </NavGroup>
                    <NavItem
                        icon={<PlusCircle size={22} />}
                        label="New Project"
                        active={path === '/create'}
                        expanded={sidebarOpen}
                        onClick={() => navigate('/create')}
                    />
                    <NavItem
                        icon={<Settings size={22} />}
                        label="Settings"
                        active={path === '/settings'}
                        expanded={sidebarOpen}
                        onClick={() => navigate('/settings')}
                    />
                </nav>

                <div className="mt-auto pt-6 border-t border-[var(--border)]">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[var(--accent)] flex items-center justify-center text-white font-bold">A</div>
                        {sidebarOpen && (
                            <div>
                                <p className="text-sm font-bold">Alex Johnson</p>
                                <p className="text-xs text-[var(--text-muted)]">Professional Plan</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;

