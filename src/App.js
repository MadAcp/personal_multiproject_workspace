import { useState, useMemo } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import { DEFAULT_SETTINGS } from './constants';
import Sidebar from './components/layout/Sidebar';
import MobileHeader from './components/layout/MobileHeader';
import AppHeader from './components/layout/AppHeader';
import DashboardView from './components/views/DashboardView';
import ProjectsView from './components/views/ProjectsView';
import CreateProjectView from './components/views/CreateProjectView';
import SettingsView from './components/views/SettingsView';

export default function App() {
    const [projects, setProjects] = useLocalStorage('zenith_projects', []);
    const [settings, setSettings] = useLocalStorage('zenith_settings', DEFAULT_SETTINGS);
    const [currentPath, setCurrentPath] = useState('dashboard');
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const stats = useMemo(() => {
        const totalProjects = projects.length;
        const activeTasks = projects.reduce((acc, p) => acc + (p.tasks?.filter(t => t.active)?.length || 0), 0);
        const totalBudget = projects.reduce((acc, p) => acc + (Number(p.budget) || 0), 0);
        return { totalProjects, activeTasks, totalBudget };
    }, [projects]);

    const addProject = (project) => setProjects([...projects, { ...project, id: Date.now(), createdAt: new Date().toISOString() }]);
    const deleteProject = (id) => setProjects(projects.filter(p => p.id !== id));
    const updateProject = (id, updated) => setProjects(projects.map(p => p.id === id ? { ...p, ...updated } : p));
    const toggleTheme = () => setSettings(s => ({ ...s, theme: s.theme === 'light' ? 'dark' : 'light' }));

    const navigate = (path) => {
        setCurrentPath(path);
        setMobileMenuOpen(false);
    };

    return (
        <div
            className={`flex min-h-screen transition-colors duration-300 ${settings.theme === 'dark' ? 'dark-theme' : ''}`}
            style={{
                '--accent': settings.accentColor,
                '--bg-main': settings.theme === 'dark' ? '#0b1437' : '#f4f7fe',
                '--bg-card': settings.theme === 'dark' ? '#111c44' : '#ffffff',
                '--text-main': settings.theme === 'dark' ? '#ffffff' : '#2b3674',
                '--text-muted': settings.theme === 'dark' ? '#a3b1cc' : '#707eae',
                '--border': settings.theme === 'dark' ? '#1b254b' : '#e0e5f2',
            }}
        >
            <MobileHeader mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />

            <Sidebar
                sidebarOpen={sidebarOpen}
                setSidebarOpen={setSidebarOpen}
                mobileMenuOpen={mobileMenuOpen}
                currentPath={currentPath}
                navigate={navigate}
            />

            <main className={`flex-1 p-6 lg:p-10 pt-24 lg:pt-10 sidebar-transition ${sidebarOpen ? 'lg:ml-72' : 'lg:ml-20'}`}>
                <AppHeader
                    currentPath={currentPath}
                    settings={settings}
                    toggleTheme={toggleTheme}
                    navigate={navigate}
                />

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
