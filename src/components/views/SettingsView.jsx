import { Moon, Sun, Download, Upload, RefreshCcw } from 'lucide-react';
import Card from '../ui/Card';

const SettingsView = ({ settings, setSettings }) => (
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
                    onClick={() => {
                        if (window.confirm('Clear everything?')) {
                            localStorage.clear();
                            window.location.reload();
                        }
                    }}
                    className="w-full flex items-center justify-center gap-2 p-3 text-red-500 font-bold border border-red-200 rounded-xl hover:bg-red-50 transition-colors"
                >
                    <RefreshCcw size={18} /> Reset All Application Data
                </button>
            </div>
        </Card>
    </div>
);

export default SettingsView;

