import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Edit3, Trash2, CheckCircle2, Circle, PieChart } from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import ListIcon from '../ui/ListIcon';

const TaskItem = ({ task }) => (
    <div className="flex items-center justify-between p-3 bg-[var(--bg-card)] border border-[var(--border)] rounded-lg">
        <div className="flex items-center gap-3">
            {task.active
                ? <CheckCircle2 size={18} className="text-blue-500" />
                : <Circle size={18} className="text-[var(--text-muted)]" />
            }
            <span className={task.active ? '' : 'line-through text-[var(--text-muted)]'}>{task.name}</span>
        </div>
        <span className="text-sm font-bold">${task.cost}</span>
    </div>
);

const ProjectExpandedRow = ({ project }) => (
    <tr>
        <td colSpan="5" className="p-6 bg-gray-50/30 dark:bg-white/5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <h4 className="font-bold text-sm mb-4 flex items-center gap-2">
                        <ListIcon size={16} /> Task Breakdown
                    </h4>
                    <div className="space-y-3">
                        {project.tasks?.map((task, i) => (
                            <TaskItem key={i} task={task} />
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
                                <p className="text-2xl font-bold">${project.budget}</p>
                            </div>
                            <PieChart size={32} className="text-[var(--accent)] opacity-50" />
                        </div>
                        <div className="w-full h-3 bg-gray-200 dark:bg-gray-800 rounded-full">
                            <div className="h-full bg-[var(--accent)] rounded-full" style={{ width: '65%' }}></div>
                        </div>
                        <p className="text-xs text-[var(--text-muted)] italic text-center">
                            Project is within 15% of projected spending thresholds.
                        </p>
                    </div>
                </Card>
            </div>
        </td>
    </tr>
);

const ProjectRow = ({ project, isExpanded, onToggle, onDelete }) => (
    <React.Fragment>
        <tr className={`border-b border-[var(--border)] hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors ${isExpanded ? 'bg-blue-50/30' : ''}`}>
            <td className="p-6">
                <button onClick={onToggle} className="flex items-center gap-3 font-bold">
                    {isExpanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                    {project.name}
                </button>
            </td>
            <td className="p-6"><Badge>{project.tag}</Badge></td>
            <td className="p-6 text-sm">
                {project.tasks?.filter(t => t.active)?.length || 0} / {project.tasks?.length || 0} Active
            </td>
            <td className="p-6 font-semibold">${project.budget}</td>
            <td className="p-6 text-right space-x-3">
                <button className="text-blue-500 hover:bg-blue-50 p-2 rounded-md"><Edit3 size={18} /></button>
                <button onClick={() => onDelete(project.id)} className="text-red-500 hover:bg-red-50 p-2 rounded-md"><Trash2 size={18} /></button>
            </td>
        </tr>
        {isExpanded && <ProjectExpandedRow project={project} />}
    </React.Fragment>
);

const ProjectsView = ({ projects, onDelete, onUpdate }) => {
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
                        {projects.map(project => (
                            <ProjectRow
                                key={project.id}
                                project={project}
                                isExpanded={expandedId === project.id}
                                onToggle={() => setExpandedId(expandedId === project.id ? null : project.id)}
                                onDelete={onDelete}
                            />
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
    );
};

export default ProjectsView;

