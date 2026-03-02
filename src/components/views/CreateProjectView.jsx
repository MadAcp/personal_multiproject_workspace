import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusCircle, CheckCircle2, Trash2 } from 'lucide-react';
import Card from '../ui/Card';
import { CATEGORIES } from '../../constants';

const TaskInput = ({ task, index, onUpdate, onRemove }) => (
    <div className="flex flex-col md:flex-row gap-4 items-end p-4 border border-[var(--border)] rounded-xl bg-gray-50/50 dark:bg-white/5">
        <div className="flex-1 w-full space-y-1">
            <label className="text-[10px] uppercase font-bold text-[var(--text-muted)]">Task Name</label>
            <input
                className="w-full"
                value={task.name}
                onChange={e => onUpdate(index, 'name', e.target.value)}
                placeholder="Task name..."
            />
        </div>
        <div className="w-full md:w-32 space-y-1">
            <label className="text-[10px] uppercase font-bold text-[var(--text-muted)]">Cost ($)</label>
            <input
                className="w-full"
                type="number"
                value={task.cost}
                onChange={e => onUpdate(index, 'cost', e.target.value)}
                placeholder="0.00"
            />
        </div>
        <div className="flex gap-2">
            <button
                onClick={() => onUpdate(index, 'active', !task.active)}
                className={`p-2 rounded-lg border border-[var(--border)] ${task.active ? 'text-blue-500' : 'text-gray-400'}`}
            >
                <CheckCircle2 size={20} />
            </button>
            <button
                onClick={() => onRemove(index)}
                className="p-2 rounded-lg border border-[var(--border)] text-red-400 hover:bg-red-50"
            >
                <Trash2 size={20} />
            </button>
        </div>
    </div>
);

const CreateProjectView = ({ onAdd }) => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ name: '', tag: 'Work', budget: '', description: '' });
    const [tasks, setTasks] = useState([{ name: 'Initial Planning', cost: '500', active: true }]);
    const [errors, setErrors] = useState({});

    const addTask = () => setTasks([...tasks, { name: '', cost: '', active: true }]);

    const updateTask = (index, field, value) => {
        const updated = [...tasks];
        updated[index][field] = value;
        setTasks(updated);
    };

    const removeTask = (index) => setTasks(tasks.filter((_, i) => i !== index));

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = {};
        if (!formData.name) newErrors.name = 'Project name is required';
        if (!formData.budget) newErrors.budget = 'Overall budget is required';
        if (Object.keys(newErrors).length > 0) return setErrors(newErrors);
        onAdd({ ...formData, tasks });
        navigate('/dashboard');
    };

    const plannedAllocation = tasks.reduce((sum, t) => sum + (Number(t.cost) || 0), 0);
    const remaining = (Number(formData.budget) || 0) - plannedAllocation;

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
                            />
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
                            <TaskInput key={i} task={task} index={i} onUpdate={updateTask} onRemove={removeTask} />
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
                                <span className="font-bold">${plannedAllocation}</span>
                            </div>
                            <div className="flex justify-between text-sm mb-2">
                                <span>Remaining:</span>
                                <span className="font-bold">${remaining}</span>
                            </div>
                        </div>
                        <button onClick={handleSubmit} className="btn-primary w-full mt-4 py-4">Create Workspace</button>
                        <button onClick={() => navigate('/dashboard')} className="w-full text-[var(--text-muted)] font-bold text-sm">Cancel</button>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default CreateProjectView;

