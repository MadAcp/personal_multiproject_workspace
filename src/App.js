import { useState, useMemo, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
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
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();

    // Close mobile menu on every route change
    useEffect(() => {
        setMobileMenuOpen(false);
    }, [location]);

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
            />

            <main className={`flex-1 p-6 lg:p-10 pt-24 lg:pt-10 sidebar-transition ${sidebarOpen ? 'lg:ml-72' : 'lg:ml-20'}`}>
                <AppHeader
                    settings={settings}
                    toggleTheme={toggleTheme}
                />

                <Routes>
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route path="/dashboard" element={<DashboardView stats={stats} projects={projects} />} />
                    <Route path="/projects" element={<ProjectsView projects={projects} onDelete={deleteProject} onUpdate={updateProject} />} />
                    <Route path="/create" element={<CreateProjectView onAdd={addProject} />} />
                    <Route path="/settings" element={<SettingsView settings={settings} setSettings={setSettings} />} />
                </Routes>
            </main>
        </div>
    );
}
