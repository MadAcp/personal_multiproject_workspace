import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
    LayoutDashboard,
    FolderRoot,
    PlusCircle,
    Settings,
    ChevronDown,
    ChevronRight,
    Trash2,
    Edit3,
    CheckCircle2,
    Circle,
    AlertCircle,
    Menu,
    X,
    Moon,
    Sun,
    PieChart,
    DollarSign,
    Download,
    Upload,
    RefreshCcw
} from 'lucide-react';

// --- CUSTOM HOOKS ---

const useLocalStorage = (key, initialValue) => {
    const [value, setValue] = useState(() => {
        try {
            const saved = localStorage.getItem(key);
            return saved ? JSON.parse(saved) : initialValue;
        } catch (error) {
            return initialValue;
        }
    });

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(value));
    }, [key, value]);

    return [value, setValue];
};

// --- CONSTANTS & MOCK DATA ---

const DEFAULT_SETTINGS = {
    theme: 'light',
    accentColor: '#4318ff',
    currency: 'USD',
    notifications: true,
    defaultTag: 'Work'
};

const CATEGORIES = ['Work', 'Personal', 'Side Hustle', 'Health', 'Finance'];

// --- COMPONENTS ---

const Card = ({ children, className = "" }) => (
    <div className={`bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-6 shadow-sm ${className}`}>
        {children}
    </div>
);

const Badge = ({ children, type = 'default' }) => {
    const colors = {
        default: 'bg-gray-100 text-gray-700',
        Work: 'bg-blue-100 text-blue-700',
        Personal: 'bg-green-100 text-green-700',
        'Side Hustle': 'bg-purple-100 text-purple-700'
    };
    return (
        <span className={`px-2 py-1 rounded-md text-xs font-medium ${colors[children] || colors.default}`}>
            {children}
        </span>
    );
};

// --- MAIN APP ---

export default function App() {
    const [projects, setProjects] = useLocalStorage('zenith_projects', []);
    const [settings, setSettings] = useLocalStorage('zenith_settings', DEFAULT_SETTINGS);
    const [currentPath, setCurrentPath] = useState('dashboard');
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Computed Values
    const stats = useMemo(() => {
        const totalProjects = projects.length;
        const activeTasks = projects.reduce((acc, p) => acc + (p.tasks?.filter(t => t.active)?.length || 0), 0);
        const totalBudget = projects.reduce((acc, p) => acc + (Number(p.budget) || 0), 0);
        return { totalProjects, activeTasks, totalBudget };
    }, [projects]);

    // Operations
    const addProject = (project) => setProjects([...projects, { ...project, id: Date.now(), createdAt: new Date().toISOString() }]);
    const deleteProject = (id) => setProjects(projects.filter(p => p.id !== id));
    const updateProject = (id, updated) => setProjects(projects.map(p => p.id === id ? { ...p, ...updated } : p));

    const toggleTheme = () => setSettings(s => ({ ...s, theme: s.theme === 'light' ? 'dark' : 'light' }));

    // Render Helpers
    const navigate = (path) => {
        setCurrentPath(path);
        setMobileMenuOpen(false);
    };

    return (
        <div className={`flex min-h-screen transition-colors duration-300 ${settings.theme === 'dark' ? 'dark-theme' : ''}`}
            style={{
                '--accent': settings.accentColor,
                '--bg-main': settings.theme === 'dark' ? '#0b1437' : '#f4f7fe',
                '--bg-card': settings.theme === 'dark' ? '#111c44' : '#ffffff',
                '--text-main': settings.theme === 'dark' ? '#ffffff' : '#2b3674',
                '--text-muted': settings.theme === 'dark' ? '#a3b1cc' : '#707eae',
                '--border': settings.theme === 'dark' ? '#1b254b' : '#e0e5f2',
            }}>

            {/* Styles for the app themes */}
            <style>{`
        .dark-theme { background-color: var(--bg-main); color: var(--text-main); }
        body { background-color: var(--bg-main); color: var(--text-main); transition: background 0.3s; margin: 0; font-family: sans-serif; }
        .sidebar-transition { transition: width 0.3s ease, transform 0.3s ease; }
        input, select { background: transparent; border: 1px solid var(--border); border-radius: 8px; padding: 8px 12px; color: inherit; }
        .btn-primary { background: var(--accent); color: white; padding: 10px 20px; border-radius: 10px; font-weight: 600; cursor: pointer; border: none; }
        .btn-primary:hover { opacity: 0.9; }
      `}</style>

            {/* MOBILE HEADER */}
            <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-[var(--bg-card)] border-b border-[var(--border)] flex items-center justify-between px-6 z-50">
                <div className="flex items-center gap-2 font-bold text-xl text-[var(--accent)]">
                    <LayoutDashboard size={24} />
                    <span>Zenith</span>
                </div>
                <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                    {mobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* SIDEBAR */}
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
                            active={currentPath === 'dashboard'}
                            expanded={sidebarOpen}
                            onClick={() => navigate('dashboard')}
                        />

                        <NavGroup
                            icon={<FolderRoot size={22} />}
                            label="Projects"
                            expanded={sidebarOpen}
                            active={currentPath.startsWith('projects')}
                        >
                            <NavItem
                                label="All Portfolio"
                                active={currentPath === 'projects'}
                                isSubItem
                                expanded={sidebarOpen}
                                onClick={() => navigate('projects')}
                            />
                            <NavItem
                                label="Archived"
                                active={currentPath === 'projects-archived'}
                                isSubItem
                                expanded={sidebarOpen}
                                onClick={() => navigate('projects-archived')}
                            />
                        </NavGroup>

                        <NavItem
                            icon={<PlusCircle size={22} />}
                            label="New Project"
                            active={currentPath === 'create'}
                            expanded={sidebarOpen}
                            onClick={() => navigate('create')}
                        />

                        <NavItem
                            icon={<Settings size={22} />}
                            label="Settings"
                            active={currentPath === 'settings'}
                            expanded={sidebarOpen}
                            onClick={() => navigate('settings')}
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

            {/* MAIN CONTENT AREA */}
            <main className={`flex-1 p-6 lg:p-10 pt-24 lg:pt-10 sidebar-transition ${sidebarOpen ? 'lg:ml-72' : 'lg:ml-20'}`}>
                <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                    <div>
                        <h1 className="text-2xl font-bold capitalize">{currentPath.replace('-', ' ')}</h1>
                        <p className="text-[var(--text-muted)]">Welcome back, here's what's happening today.</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--accent)]"
                        >
                            {settings.theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                        </button>
                        <button onClick={() => navigate('create')} className="btn-primary flex items-center gap-2">
                            <PlusCircle size={18} /> <span>New Project</span>
                        </button>
                    </div>
                </header>

                {currentPath === 'dashboard' && (
                    <DashboardView stats={stats} projects={projects} navigate={navigate} />
                )}

                {currentPath === 'projects' && (
                    <ProjectsView projects={projects} onDelete={deleteProject} onUpdate={updateProject} />
                )}

                {currentPath === 'create' && (
                    <CreateProjectView onAdd={addProject} onCancel={() => navigate('dashboard')} />
                )}

                {currentPath === 'settings' && (
                    <SettingsView settings={settings} setSettings={setSettings} />
                )}
            </main>
        </div>
    );
}

// --- SUB-VIEWS ---

function DashboardView({ stats, projects, navigate }) {
    return (
        <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="flex items-center gap-4">
                    <div className="p-4 rounded-xl bg-blue-100 text-blue-600"><FolderRoot /></div>
                    <div>
                        <p className="text-[var(--text-muted)] text-sm">Total Projects</p>
                        <p className="text-2xl font-bold">{stats.totalProjects}</p>
                    </div>
                </Card>
                <Card className="flex items-center gap-4">
                    <div className="p-4 rounded-xl bg-purple-100 text-purple-600"><CheckCircle2 /></div>
                    <div>
                        <p className="text-[var(--text-muted)] text-sm">Active Tasks</p>
                        <p className="text-2xl font-bold">{stats.activeTasks}</p>
                    </div>
                </Card>
                <Card className="flex items-center gap-4">
                    <div className="p-4 rounded-xl bg-green-100 text-green-600"><DollarSign /></div>
                    <div>
                        <p className="text-[var(--text-muted)] text-sm">Budget Allocated</p>
                        <p className="text-2xl font-bold">${stats.totalBudget.toLocaleString()}</p>
                    </div>
                </Card>
            </div>

            {/* Project Cards */}
            <h2 className="text-xl font-bold">Recent Workspaces</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {projects.length === 0 ? (
                    <div className="col-span-full py-20 flex flex-col items-center text-[var(--text-muted)] border-2 border-dashed border-[var(--border)] rounded-2xl">
                        <AlertCircle size={48} className="mb-4 opacity-20" />
                        <p>No projects found. Create your first workspace!</p>
                        <button onClick={() => navigate('create')} className="mt-4 text-[var(--accent)] font-semibold">Get Started &rarr;</button>
                    </div>
                ) : (
                    projects.slice(0, 6).map(project => (
                        <Card key={project.id} className="hover:border-[var(--accent)] transition-colors cursor-pointer group">
                            <div className="flex justify-between items-start mb-4">
                                <Badge>{project.tag}</Badge>
                                <div className="text-[var(--text-muted)] group-hover:text-[var(--accent)]"><ChevronRight size={20} /></div>
                            </div>
                            <h3 className="font-bold text-lg mb-1">{project.name}</h3>
                            <p className="text-sm text-[var(--text-muted)] mb-6 truncate">{project.description || "No description provided."}</p>

                            <div className="space-y-4">
                                <div className="flex justify-between text-xs font-bold mb-1">
                                    <span>Budget Tracker</span>
                                    <span>${project.budget} Goal</span>
                                </div>
                                <div className="h-2 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-[var(--accent)]" style={{ width: '45%' }}></div>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                                    <CheckCircle2 size={14} />
                                    <span>{project.tasks?.filter(t => t.active)?.length || 0} Active Tasks</span>
                                </div>
                            </div>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
}

function ProjectsView({ projects, onDelete, onUpdate }) {
    const [expandedId, setExpandedId] = useState(null);

    return (
        <Card className="overflow-hidden p-0">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-[var(--border)] text-[var(--text-muted)] text-sm uppercase">
                            <th className="p-6">Project Name</th>
                            <th className="p-6">Tag</th>
                            <th className="p-6">Tasks</th>
                            <th className="p-6">Budget</th>
                            <th className="p-6 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {projects.map(p => (
                            <React.Fragment key={p.id}>
                                <tr className={`border-b border-[var(--border)] hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors ${expandedId === p.id ? 'bg-blue-50/30' : ''}`}>
                                    <td className="p-6">
                                        <button
                                            onClick={() => setExpandedId(expandedId === p.id ? null : p.id)}
                                            className="flex items-center gap-3 font-bold"
                                        >
                                            {expandedId === p.id ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                                            {p.name}
                                        </button>
                                    </td>
                                    <td className="p-6"><Badge>{p.tag}</Badge></td>
                                    <td className="p-6 text-sm">
                                        {p.tasks?.filter(t => t.active)?.length || 0} / {p.tasks?.length || 0} Active
                                    </td>
                                    <td className="p-6 font-semibold">${p.budget}</td>
                                    <td className="p-6 text-right space-x-3">
                                        <button className="text-blue-500 hover:bg-blue-50 p-2 rounded-md"><Edit3 size={18} /></button>
                                        <button onClick={() => onDelete(p.id)} className="text-red-500 hover:bg-red-50 p-2 rounded-md"><Trash2 size={18} /></button>
                                    </td>
                                </tr>
                                {expandedId === p.id && (
                                    <tr>
                                        <td colSpan="5" className="p-6 bg-gray-50/30 dark:bg-white/5">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fadeIn">
                                                <div>
                                                    <h4 className="font-bold text-sm mb-4 flex items-center gap-2"><List size={16} /> Task Breakdown</h4>
                                                    <div className="space-y-3">
                                                        {p.tasks?.map((t, i) => (
                                                            <div key={i} className="flex items-center justify-between p-3 bg-[var(--bg-card)] border border-[var(--border)] rounded-lg">
                                                                <div className="flex items-center gap-3">
                                                                    {t.active ? <CheckCircle2 size={18} className="text-blue-500" /> : <Circle size={18} className="text-[var(--text-muted)]" />}
                                                                    <span className={t.active ? '' : 'line-through text-[var(--text-muted)]'}>{t.name}</span>
                                                                </div>
                                                                <span className="text-sm font-bold">${t.cost}</span>
                                                            </div>
                                                        ))}
                                                        <button className="text-[var(--accent)] text-sm font-bold p-2">+ Add Task to Phase</button>
                                                    </div>
                                                </div>
                                                <Card className="bg-[var(--bg-card)]">
                                                    <h4 className="font-bold text-sm mb-4">Budget Roll-Up</h4>
                                                    <div className="space-y-4">
                                                        <div className="flex justify-between items-end">
                                                            <div>
                                                                <p className="text-xs text-[var(--text-muted)]">Total Budget</p>
                                                                <p className="text-2xl font-bold">${p.budget}</p>
                                                            </div>
                                                            <PieChart size={32} className="text-[var(--accent)] opacity-50" />
                                                        </div>
                                                        <div className="w-full h-3 bg-gray-200 dark:bg-gray-800 rounded-full">
                                                            <div className="h-full bg-[var(--accent)] rounded-full" style={{ width: '65%' }}></div>
                                                        </div>
                                                        <p className="text-xs text-[var(--text-muted)] italic text-center">Project is within 15% of projected spending thresholds.</p>
                                                    </div>
                                                </Card>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </React.Fragment>
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
    );
}

function CreateProjectView({ onAdd, onCancel }) {
    const [formData, setFormData] = useState({ name: '', tag: 'Work', budget: '', description: '' });
    const [tasks, setTasks] = useState([{ name: 'Initial Planning', cost: '500', active: true }]);
    const [errors, setErrors] = useState({});

    const addTask = () => setTasks([...tasks, { name: '', cost: '', active: true }]);
    const updateTask = (index, field, value) => {
        const updated = [...tasks];
        updated[index][field] = value;
        setTasks(updated);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = {};
        if (!formData.name) newErrors.name = 'Project name is required';
        if (!formData.budget) newErrors.budget = 'Overall budget is required';

        if (Object.keys(newErrors).length > 0) return setErrors(newErrors);

        onAdd({ ...formData, tasks });
        onCancel();
    };

    return (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            <div className="xl:col-span-2 space-y-8">
                <Card>
                    <h3 className="text-lg font-bold mb-6">Project Basics</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold">Project Name</label>
                            <input
                                className={`w-full ${errors.name ? 'border-red-500' : ''}`}
                                placeholder="e.g. Website Redesign"
                                value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold">Category Tag</label>
                            <select className="w-full" value={formData.tag} onChange={e => setFormData({ ...formData, tag: e.target.value })}>
                                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <div className="md:col-span-2 space-y-2">
                            <label className="text-sm font-bold">Description</label>
                            <textarea
                                className="w-full h-24 bg-transparent border border-[var(--border)] rounded-lg p-3"
                                placeholder="Briefly describe the project scope..."
                                value={formData.description}
                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                            ></textarea>
                        </div>
                    </div>
                </Card>

                <Card>
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold">Task Breakdown & Cost Allocation</h3>
                        <button onClick={addTask} className="text-[var(--accent)] text-sm font-bold flex items-center gap-1">
                            <PlusCircle size={16} /> Add Task
                        </button>
                    </div>
                    <div className="space-y-4">
                        {tasks.map((task, i) => (
                            <div key={i} className="flex flex-col md:flex-row gap-4 items-end p-4 border border-[var(--border)] rounded-xl bg-gray-50/50 dark:bg-white/5">
                                <div className="flex-1 w-full space-y-1">
                                    <label className="text-[10px] uppercase font-bold text-[var(--text-muted)]">Task Name</label>
                                    <input className="w-full" value={task.name} onChange={e => updateTask(i, 'name', e.target.value)} placeholder="Task name..." />
                                </div>
                                <div className="w-full md:w-32 space-y-1">
                                    <label className="text-[10px] uppercase font-bold text-[var(--text-muted)]">Cost ($)</label>
                                    <input className="w-full" type="number" value={task.cost} onChange={e => updateTask(i, 'cost', e.target.value)} placeholder="0.00" />
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => updateTask(i, 'active', !task.active)}
                                        className={`p-2 rounded-lg border border-[var(--border)] ${task.active ? 'text-blue-500' : 'text-gray-400'}`}
                                    >
                                        <CheckCircle2 size={20} />
                                    </button>
                                    <button
                                        onClick={() => setTasks(tasks.filter((_, idx) => idx !== i))}
                                        className="p-2 rounded-lg border border-[var(--border)] text-red-400 hover:bg-red-50"
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            <div className="space-y-6">
                <Card className="sticky top-24">
                    <h3 className="text-lg font-bold mb-6">Summary</h3>
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-bold">Total Project Goal ($)</label>
                            <input
                                className={`w-full text-xl font-bold ${errors.budget ? 'border-red-500' : ''}`}
                                type="number"
                                value={formData.budget}
                                onChange={e => setFormData({ ...formData, budget: e.target.value })}
                                placeholder="10000"
                            />
                        </div>

                        <div className="pt-4 border-t border-[var(--border)]">
                            <div className="flex justify-between text-sm mb-2">
                                <span>Planned Allocation:</span>
                                <span className="font-bold">${tasks.reduce((sum, t) => sum + (Number(t.cost) || 0), 0)}</span>
                            </div>
                            <div className="flex justify-between text-sm mb-2">
                                <span>Remaining:</span>
                                <span className="font-bold">${(Number(formData.budget) || 0) - tasks.reduce((sum, t) => sum + (Number(t.cost) || 0), 0)}</span>
                            </div>
                        </div>

                        <button onClick={handleSubmit} className="btn-primary w-full mt-4 py-4">Create Workspace</button>
                        <button onClick={onCancel} className="w-full text-[var(--text-muted)] font-bold text-sm">Cancel</button>
                    </div>
                </Card>
            </div>
        </div>
    );
}

function SettingsView({ settings, setSettings }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2"><Moon size={20} /> Appearance</h3>
                <div className="space-y-6">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="font-bold">Theme Mode</p>
                            <p className="text-xs text-[var(--text-muted)]">Switch between light and dark UI</p>
                        </div>
                        <div className="flex gap-2 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl">
                            <button
                                onClick={() => setSettings({ ...settings, theme: 'light' })}
                                className={`p-2 px-4 rounded-lg flex items-center gap-2 ${settings.theme === 'light' ? 'bg-white shadow text-blue-600' : ''}`}
                            >
                                <Sun size={16} /> Light
                            </button>
                            <button
                                onClick={() => setSettings({ ...settings, theme: 'dark' })}
                                className={`p-2 px-4 rounded-lg flex items-center gap-2 ${settings.theme === 'dark' ? 'bg-gray-700 shadow text-white' : ''}`}
                            >
                                <Moon size={16} /> Dark
                            </button>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <p className="font-bold">Accent Color</p>
                        <div className="flex flex-wrap gap-3">
                            {['#4318ff', '#0070f3', '#7928ca', '#ff0080', '#f5a623', '#27ae60'].map(color => (
                                <button
                                    key={color}
                                    onClick={() => setSettings({ ...settings, accentColor: color })}
                                    className={`w-8 h-8 rounded-full border-2 ${settings.accentColor === color ? 'border-white ring-2 ring-blue-500' : 'border-transparent'}`}
                                    style={{ backgroundColor: color }}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </Card>

            <Card>
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2"><Download size={20} /> Data Management</h3>
                <div className="space-y-6">
                    <div className="p-4 rounded-xl border border-[var(--border)] flex items-center justify-between">
                        <div>
                            <p className="font-bold">Export Data</p>
                            <p className="text-xs text-[var(--text-muted)]">Download your workspaces as JSON</p>
                        </div>
                        <button className="p-3 bg-gray-100 dark:bg-white/10 rounded-lg hover:bg-[var(--accent)] hover:text-white transition-colors">
                            <Download size={20} />
                        </button>
                    </div>

                    <div className="p-4 rounded-xl border border-[var(--border)] flex items-center justify-between">
                        <div>
                            <p className="font-bold">Import Backup</p>
                            <p className="text-xs text-[var(--text-muted)]">Restore your setup from a file</p>
                        </div>
                        <button className="p-3 bg-gray-100 dark:bg-white/10 rounded-lg hover:bg-[var(--accent)] hover:text-white transition-colors">
                            <Upload size={20} />
                        </button>
                    </div>

                    <button
                        onClick={() => { if (window.confirm('Clear everything?')) localStorage.clear(); window.location.reload(); }}
                        className="w-full flex items-center justify-center gap-2 p-3 text-red-500 font-bold border border-red-200 rounded-xl hover:bg-red-50 transition-colors"
                    >
                        <RefreshCcw size={18} /> Reset All Application Data
                    </button>
                </div>
            </Card>
        </div>
    );
}

// --- SHARED UI HELPERS ---

function NavItem({ icon, label, active, isSubItem, expanded, onClick }) {
    return (
        <button
            onClick={onClick}
            className={`
        w-full flex items-center gap-4 p-3 rounded-xl transition-all duration-200
        ${active ? 'bg-[var(--accent)] text-white shadow-lg' : 'text-[var(--text-muted)] hover:bg-gray-100 dark:hover:bg-white/10'}
        ${isSubItem ? 'pl-12 text-sm' : ''}
      `}
        >
            <div className="flex-shrink-0">{icon}</div>
            {expanded && <span className="font-semibold">{label}</span>}
            {active && expanded && <div className="ml-auto w-1.5 h-1.5 bg-white rounded-full"></div>}
        </button>
    );
}

function NavGroup({ icon, label, children, expanded, active }) {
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
}

// Simple icons component
const List = ({ size }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>;
