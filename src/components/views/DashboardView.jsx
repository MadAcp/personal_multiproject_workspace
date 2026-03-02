import { useNavigate } from 'react-router-dom';
import { FolderRoot, CheckCircle2, DollarSign, AlertCircle, ChevronRight } from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';

const StatCard = ({ iconBg, iconColor, icon, label, value }) => (
    <Card className="flex items-center gap-4">
        <div className={`p-4 rounded-xl ${iconBg} ${iconColor}`}>{icon}</div>
        <div>
            <p className="text-[var(--text-muted)] text-sm">{label}</p>
            <p className="text-2xl font-bold">{value}</p>
        </div>
    </Card>
);

const ProjectCard = ({ project }) => (
    <Card className="hover:border-[var(--accent)] transition-colors cursor-pointer group">
        <div className="flex justify-between items-start mb-4">
            <Badge>{project.tag}</Badge>
            <div className="text-[var(--text-muted)] group-hover:text-[var(--accent)]">
                <ChevronRight size={20} />
            </div>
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
);

const DashboardView = ({ stats, projects }) => {
    const navigate = useNavigate();
    return (
    <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard
                iconBg="bg-blue-100"
                iconColor="text-blue-600"
                icon={<FolderRoot />}
                label="Total Projects"
                value={stats.totalProjects}
            />
            <StatCard
                iconBg="bg-purple-100"
                iconColor="text-purple-600"
                icon={<CheckCircle2 />}
                label="Active Tasks"
                value={stats.activeTasks}
            />
            <StatCard
                iconBg="bg-green-100"
                iconColor="text-green-600"
                icon={<DollarSign />}
                label="Budget Allocated"
                value={`$${stats.totalBudget.toLocaleString()}`}
            />
        </div>

        <h2 className="text-xl font-bold">Recent Workspaces</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {projects.length === 0 ? (
                <div className="col-span-full py-20 flex flex-col items-center text-[var(--text-muted)] border-2 border-dashed border-[var(--border)] rounded-2xl">
                    <AlertCircle size={48} className="mb-4 opacity-20" />
                    <p>No projects found. Create your first workspace!</p>
                    <button onClick={() => navigate('/create')} className="mt-4 text-[var(--accent)] font-semibold">
                        Get Started &rarr;
                    </button>
                </div>
            ) : (
                projects.slice(0, 6).map(project => (
                    <ProjectCard key={project.id} project={project} />
                ))
            )}
        </div>
    </div>
    );
};

export default DashboardView;

