"use client";

import React, { useState, useEffect } from 'react';
import { taskService } from '@/services/taskService';
import { userService } from '@/services/userService';
import { projectService } from '@/services/projectService';
import { Card } from '@/components/shared/Card';
import { Button } from '@/components/shared/Button';
import { Modal } from '@/components/shared/Modal';
import { Input } from '@/components/shared/Input';
import { CustomSelect } from '@/components/shared/CustomSelect';
import { Task, User as AppUser, Project } from '@/types';
import { useAuth } from '@/context/AuthContext';
import { 
    CheckSquare, PlusCircle,
    ArrowLeft, ArrowRight, Trash2, 
    Sparkles, Calendar, User, Edit2, Eye, AlertTriangle, Search, X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type ColumnType = 'todo' | 'in_progress' | 'review' | 'done';

interface Column {
    id: ColumnType;
    title: string;
    borderColor: string;
    badgeColor: string;
}

export const TasksView: React.FC = () => {
    const { user } = useAuth();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [staff, setStaff] = useState<AppUser[]>([]);
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Role-based access control
    const canManage = user?.role === 'admin' || user?.role === 'pm';

    // Task Detail Modal
    const [selectedTask, setSelectedTask] = useState<Task | null>(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);

    // Add/Edit Task Modal
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingTaskId, setEditingTaskId] = useState<string | null>(null);

    // Confirmation Modals
    const [isConfirmCreateOpen, setIsConfirmCreateOpen] = useState(false);
    const [isConfirmSaveOpen, setIsConfirmSaveOpen] = useState(false);
    const [isConfirmDeleteOpen, setIsConfirmDeleteOpen] = useState(false);
    const [taskToDeleteId, setTaskToDeleteId] = useState<string | null>(null);

    // Staged form data (held before confirmation)
    const [stagedTaskData, setStagedTaskData] = useState<Partial<Task> | null>(null);

    // Form states
    const [taskTitle, setTaskTitle] = useState('');
    const [taskDesc, setTaskDesc] = useState('');
    const [taskPriority, setTaskPriority] = useState<'high' | 'medium' | 'low'>('medium');
    const [taskAssigneeId, setTaskAssigneeId] = useState('');
    
    // Project Auto-suggest State
    const [projectSearch, setProjectSearch] = useState('');
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [showProjectSuggest, setShowProjectSuggest] = useState(false);

    useEffect(() => {
        if (!user) return;
        const fetchData = async () => {
            setLoading(true);
            const fetchedTasks = await taskService.getTasks(user);
            setTasks(fetchedTasks);
            
            const fetchedStaff = await userService.getStaff();
            setStaff(fetchedStaff);
            if (fetchedStaff.length > 0) {
                setTaskAssigneeId(fetchedStaff[0].id);
            }

            const fetchedProjects = await projectService.getProjects(user);
            setProjects(fetchedProjects);

            setLoading(false);
        };
        fetchData();
    }, [user]);

    const columns: Column[] = [
        { id: 'todo', title: 'To Do', borderColor: 'border-white/10 light:border-black/5', badgeColor: 'bg-white/10 text-white/60 light:bg-black/5 light:text-black/60' },
        { id: 'in_progress', title: 'In Progress', borderColor: 'border-brand-magenta/30', badgeColor: 'bg-brand-magenta/10 text-brand-magenta border border-brand-magenta/20' },
        { id: 'review', title: 'Code Review', borderColor: 'border-brand-purple/30', badgeColor: 'bg-brand-purple/10 text-brand-purple border border-brand-purple/20' },
        { id: 'done', title: 'Completed', borderColor: 'border-emerald-500/20', badgeColor: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' }
    ];

    const moveTask = async (taskId: string, direction: 'left' | 'right') => {
        const columnOrder: ColumnType[] = ['todo', 'in_progress', 'review', 'done'];
        
        const taskToMove = tasks.find(t => t.id === taskId);
        if (!taskToMove) return;
        
        const currentIndex = columnOrder.indexOf(taskToMove.status);
        let nextIndex = currentIndex;
        
        if (direction === 'right' && currentIndex < columnOrder.length - 1) {
            nextIndex = currentIndex + 1;
        } else if (direction === 'left' && currentIndex > 0) {
            nextIndex = currentIndex - 1;
        }

        const newStatus = columnOrder[nextIndex];
        await taskService.updateTask(taskId, { status: newStatus });

        setTasks(prev => prev.map(t => {
            if (t.id === taskId) {
                return { ...t, status: newStatus };
            }
            return t;
        }));
    };

    const resetForm = () => {
        setTaskTitle('');
        setTaskDesc('');
        setTaskPriority('medium');
        setSelectedProject(null);
        setProjectSearch('');
        if (staff.length > 0) setTaskAssigneeId(staff[0].id);
        setEditingTaskId(null);
    };

    const openAddModal = () => {
        resetForm();
        setIsFormOpen(true);
    };

    const openEditModal = (task: Task) => {
        setEditingTaskId(task.id);
        setTaskTitle(task.title);
        setTaskDesc(task.description);
        setTaskPriority(task.priority);
        const proj = projects.find(p => p.id === task.projectId);
        setSelectedProject(proj || null);
        setProjectSearch('');
        setTaskAssigneeId(task.assigneeId);
        setIsDetailOpen(false);
        setIsFormOpen(true);
    };

    const openDetailModal = (task: Task) => {
        setSelectedTask(task);
        setIsDetailOpen(true);
    };

    // Called when form is submitted – stage data and open confirmation
    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!taskTitle.trim() || !taskDesc.trim() || !selectedProject) return;
        const assignee = staff.find(s => s.id === taskAssigneeId) || staff[0];
        const data: Partial<Task> = {
            projectId: selectedProject.id,
            projectName: selectedProject.name,
            title: taskTitle,
            description: taskDesc,
            priority: taskPriority,
            assigneeId: assignee.id,
            assigneeName: assignee.name,
        };
        setStagedTaskData(data);
        if (editingTaskId) {
            setIsConfirmSaveOpen(true);
        } else {
            setIsConfirmCreateOpen(true);
        }
    };

    const handleConfirmCreate = async () => {
        if (!stagedTaskData) return;
        setIsSubmitting(true);
        const newTask: Task = {
            id: `tsk-${Date.now()}`,
            projectId: stagedTaskData.projectId!,
            projectName: stagedTaskData.projectName!,
            title: stagedTaskData.title!,
            description: stagedTaskData.description!,
            status: 'todo',
            priority: stagedTaskData.priority!,
            assigneeId: stagedTaskData.assigneeId!,
            assigneeName: stagedTaskData.assigneeName!,
            dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            createdAt: new Date().toISOString().split('T')[0]
        };
        const added = await taskService.addTask(newTask);
        setTasks(prev => [...prev, added]);
        setIsSubmitting(false);
        setIsConfirmCreateOpen(false);
        setIsFormOpen(false);
        setStagedTaskData(null);
        resetForm();
    };

    const handleConfirmSave = async () => {
        if (!stagedTaskData || !editingTaskId) return;
        setIsSubmitting(true);
        await taskService.updateTask(editingTaskId, stagedTaskData);
        setTasks(prev => prev.map(t => t.id === editingTaskId ? { ...t, ...stagedTaskData } : t));
        setIsSubmitting(false);
        setIsConfirmSaveOpen(false);
        setIsFormOpen(false);
        setStagedTaskData(null);
        resetForm();
    };

    const openDeleteConfirm = (taskId: string) => {
        setTaskToDeleteId(taskId);
        setIsDetailOpen(false);
        setIsConfirmDeleteOpen(true);
    };

    const handleConfirmDelete = async () => {
        if (!taskToDeleteId) return;
        setIsSubmitting(true);
        await taskService.deleteTask(taskToDeleteId);
        setTasks(prev => prev.filter(t => t.id !== taskToDeleteId));
        setIsSubmitting(false);
        setIsConfirmDeleteOpen(false);
        setTaskToDeleteId(null);
    };

    const getPriorityColor = (prio: Task['priority']) => {
        const colors = {
            high: 'bg-red-500/10 text-red-400 border border-red-500/20',
            medium: 'bg-brand-orange/10 text-brand-orange border border-brand-orange/20',
            low: 'bg-brand-purple/10 text-brand-purple border border-brand-purple/20'
        };
        return colors[prio];
    };

    const filteredProjects = projects.filter(p => 
        p.name.toLowerCase().includes(projectSearch.toLowerCase()) || 
        p.id.toLowerCase().includes(projectSearch.toLowerCase())
    );

    return (
        <div className="space-y-6 text-left">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-white light:text-black tracking-tight">Kanban Task Board</h1>
                    <p className="text-sm text-white/50 light:text-black/50 mt-1">Organize team sprint tasks, assign milestones, and coordinate development velocity.</p>
                </div>
                {canManage && (
                    <Button onClick={openAddModal} className="flex items-center gap-2">
                        <PlusCircle size={14} />
                        Add Sprint Task
                    </Button>
                )}
            </div>

            {/* Kanban Columns Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-start">
                {columns.map((col) => {
                    const colTasks = tasks.filter(t => t.status === col.id);
                    return (
                        <div 
                            key={col.id} 
                            className="bg-[#030307]/50 border border-white/5 rounded-[28px] p-4 flex flex-col min-h-[500px] light:bg-black/[0.01] light:border-black/5"
                        >
                            {/* Column Header */}
                            <div className="flex items-center justify-between mb-4 px-2">
                                <h3 className="text-xs font-black uppercase tracking-wider text-white light:text-black">{col.title}</h3>
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${col.badgeColor}`}>
                                    {colTasks.length}
                                </span>
                            </div>

                            {/* Column Tasks List */}
                            <div className="space-y-3 flex-grow overflow-y-auto max-h-[75vh] scrollbar-thin">
                                <AnimatePresence initial={false}>
                                    {colTasks.map((task) => (
                                        <motion.div
                                            key={task.id}
                                            layoutId={task.id}
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            transition={{ type: "spring", stiffness: 350, damping: 25 }}
                                        >
                                            <Card 
                                                className={`p-4 border text-left flex flex-col justify-between gap-3 ${col.borderColor}`}
                                                glowVariant="none"
                                            >
                                                <div className="space-y-1.5">
                                                    <div className="flex justify-between items-start gap-2">
                                                        <span className={`inline-flex px-2 py-0.5 rounded-md text-[8px] font-black uppercase tracking-wider ${getPriorityColor(task.priority)}`}>
                                                            {task.priority}
                                                        </span>
                                                        {canManage && (
                                                            <button 
                                                                onClick={() => openDeleteConfirm(task.id)}
                                                                className="text-white/20 hover:text-red-400 transition-colors p-0.5 rounded light:text-black/20"
                                                                title="Delete task"
                                                            >
                                                                <Trash2 size={12} />
                                                            </button>
                                                        )}
                                                    </div>
                                                    {/* Clickable card body for detail view */}
                                                    <button
                                                        className="w-full text-left group/body"
                                                        onClick={() => openDetailModal(task)}
                                                        title="View task details"
                                                    >
                                                        <h4 className="text-xs font-bold text-white light:text-black leading-snug group-hover/body:text-brand-purple transition-colors">{task.title}</h4>
                                                        <p className="text-[11px] text-white/45 light:text-black/40 line-clamp-2 leading-normal mt-1">{task.description}</p>
                                                    </button>
                                                </div>

                                                <div className="border-t border-white/5 light:border-black/5 pt-3 flex items-center justify-between gap-2">
                                                    {/* Assignee Avatar indicator */}
                                                    <div className="flex items-center gap-1.5 min-w-0">
                                                        <div className="w-5.5 h-5.5 rounded-md bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-[9px] font-black text-brand-purple shrink-0">
                                                            {task.assigneeName.split(' ').map(n => n[0]).join('')}
                                                        </div>
                                                        <p className="text-[9px] font-bold text-white/40 light:text-black/40 truncate" title={task.assigneeName}>
                                                            {task.assigneeName.split(' ')[0]}
                                                        </p>
                                                    </div>

                                                    {/* Navigation Arrow triggers */}
                                                    <div className="flex items-center gap-1 shrink-0">
                                                        {canManage && col.id !== 'todo' && (
                                                            <button 
                                                                onClick={() => moveTask(task.id, 'left')}
                                                                className="w-5.5 h-5.5 rounded-md bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:bg-white/10 hover:text-white transition-all light:bg-black/5 light:border-black/5 light:text-black/45"
                                                                title="Move back"
                                                            >
                                                                <ArrowLeft size={10} />
                                                            </button>
                                                        )}
                                                        {canManage && col.id !== 'done' && (
                                                            <button 
                                                                onClick={() => moveTask(task.id, 'right')}
                                                                className="w-5.5 h-5.5 rounded-md bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:bg-white/10 hover:text-white transition-all light:bg-black/5 light:border-black/5 light:text-black/45"
                                                                title="Move forward"
                                                            >
                                                                <ArrowRight size={10} />
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            </Card>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                                
                                {colTasks.length === 0 && (
                                    <div className="py-8 text-center text-[10px] text-white/20 light:text-black/20 font-bold uppercase tracking-widest border border-dashed border-white/5 rounded-[20px]">
                                        Empty Column
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Task Detail Modal */}
            <Modal
                isOpen={isDetailOpen}
                onClose={() => setIsDetailOpen(false)}
                title="Task Details"
            >
                {selectedTask && (
                    <div className="space-y-5 text-left">
                        <div className="flex items-center gap-3 flex-wrap">
                            <span className={`inline-flex px-2 py-0.5 rounded-md text-[8px] font-black uppercase tracking-wider ${getPriorityColor(selectedTask.priority)}`}>
                                {selectedTask.priority} Priority
                            </span>
                            <span className="inline-flex px-2 py-0.5 rounded-md text-[8px] font-black uppercase tracking-wider bg-white/5 border border-white/10 text-white/60 light:bg-black/5 light:border-black/10 light:text-black/60">
                                {selectedTask.status.replace('_', ' ')}
                            </span>
                        </div>

                        <div>
                            <h3 className="text-xl font-black text-white light:text-black leading-snug">{selectedTask.title}</h3>
                            <p className="text-xs text-white/40 light:text-black/40 mt-1 font-mono">{selectedTask.id}</p>
                        </div>

                        <p className="text-sm text-white/70 light:text-black/70 leading-relaxed bg-white/[0.02] light:bg-black/[0.01] border border-white/5 light:border-black/5 p-4 rounded-xl">
                            {selectedTask.description}
                        </p>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white/[0.02] light:bg-black/[0.01] border border-white/5 light:border-black/5 p-3 rounded-xl">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 light:text-black/40 mb-1">Assignee</p>
                                <div className="flex items-center gap-2">
                                    <div className="w-6 h-6 rounded-md bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-[9px] font-black text-brand-purple">
                                        {selectedTask.assigneeName.split(' ').map(n => n[0]).join('')}
                                    </div>
                                    <p className="text-sm font-bold text-white light:text-black">{selectedTask.assigneeName}</p>
                                </div>
                            </div>
                            <div className="bg-white/[0.02] light:bg-black/[0.01] border border-white/5 light:border-black/5 p-3 rounded-xl">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 light:text-black/40 mb-1">Project</p>
                                <p className="text-sm font-bold text-white light:text-black">{selectedTask.projectName}</p>
                            </div>
                            <div className="bg-white/[0.02] light:bg-black/[0.01] border border-white/5 light:border-black/5 p-3 rounded-xl">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 light:text-black/40 mb-1">Due Date</p>
                                <p className="text-sm font-bold text-white light:text-black flex items-center gap-1.5"><Calendar size={12} className="text-brand-orange" />{selectedTask.dueDate}</p>
                            </div>
                            <div className="bg-white/[0.02] light:bg-black/[0.01] border border-white/5 light:border-black/5 p-3 rounded-xl">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 light:text-black/40 mb-1">Created On</p>
                                <p className="text-sm font-bold text-white light:text-black">{selectedTask.createdAt}</p>
                            </div>
                        </div>

                        {canManage && (
                            <div className="flex justify-end gap-3 pt-4 border-t border-white/5 light:border-black/5">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => openDeleteConfirm(selectedTask.id)}
                                    className="flex items-center gap-1.5 !text-red-400 !border-red-500/30 hover:!bg-red-500/10"
                                >
                                    <Trash2 size={13} /> Delete Task
                                </Button>
                                <Button type="button" onClick={() => openEditModal(selectedTask)} className="flex items-center gap-1.5">
                                    <Edit2 size={13} /> Edit Task
                                </Button>
                            </div>
                        )}
                    </div>
                )}
            </Modal>

            {/* Add / Edit Task Form Modal */}
            <Modal
                isOpen={isFormOpen}
                onClose={() => { setIsFormOpen(false); resetForm(); }}
                title={editingTaskId ? "Edit Sprint Task" : "Create Sprint Task"}
            >
                <form onSubmit={handleFormSubmit} className="space-y-5 text-left">
                    <Input
                        label="Task Title / Objective"
                        placeholder="e.g. Implement MFA validation layouts"
                        value={taskTitle}
                        onChange={(e) => setTaskTitle(e.target.value)}
                        required
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="relative">
                            <label className="block text-xs font-bold uppercase tracking-widest text-white/40 light:text-black/40 mb-2">Project Engagement *</label>
                            {selectedProject ? (
                                <div className="flex items-center justify-between bg-white/[0.02] border border-white/10 rounded-xl p-3 light:bg-black/[0.02] light:border-black/10">
                                    <div className="flex items-center gap-3">
                                        <span className="text-[10px] font-black tracking-widest bg-brand-purple/20 text-brand-purple px-2 py-1 rounded-md">{selectedProject.id}</span>
                                        <span className="font-bold text-white text-sm light:text-black line-clamp-1">{selectedProject.name}</span>
                                    </div>
                                    <button type="button" onClick={() => setSelectedProject(null)} className="text-white/40 hover:text-red-400 p-1 rounded-md"><X size={14}/></button>
                                </div>
                            ) : (
                                <div>
                                    <div className="relative flex items-center">
                                        <Search size={14} className="absolute left-3 text-white/40" />
                                        <input
                                            type="text"
                                            className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-3 pl-9 pr-4 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/50 light:bg-black/[0.02] light:border-black/10 light:text-black light:placeholder:text-black/30"
                                            placeholder="Search by Project ID or Name..."
                                            value={projectSearch}
                                            onChange={(e) => { setProjectSearch(e.target.value); setShowProjectSuggest(true); }}
                                            onFocus={() => setShowProjectSuggest(true)}
                                            onBlur={() => setTimeout(() => setShowProjectSuggest(false), 200)}
                                            required
                                        />
                                    </div>
                                    <AnimatePresence>
                                        {showProjectSuggest && projectSearch.length > 0 && (
                                            <motion.div 
                                                initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                                                className="absolute z-10 w-full mt-2 bg-[#0a0a0f] border border-white/10 rounded-xl overflow-hidden shadow-2xl light:bg-white light:border-black/10"
                                            >
                                                {filteredProjects.map(p => (
                                                    <div 
                                                        key={p.id} 
                                                        className="px-4 py-3 hover:bg-white/5 cursor-pointer flex items-center gap-3 light:hover:bg-black/5"
                                                        onClick={() => { setSelectedProject(p); setProjectSearch(''); setShowProjectSuggest(false); }}
                                                    >
                                                        <span className="text-[10px] font-black tracking-widest bg-brand-purple/20 text-brand-purple px-2 py-1 rounded-md">{p.id}</span>
                                                        <span className="font-bold text-white text-sm light:text-black">{p.name}</span>
                                                    </div>
                                                ))}
                                                {filteredProjects.length === 0 && (
                                                    <div className="px-4 py-3 text-sm text-white/40 light:text-black/40 italic">No projects found.</div>
                                                )}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            )}
                        </div>

                        <CustomSelect
                            label="Priority"
                            value={taskPriority}
                            onChange={(val) => setTaskPriority(val as 'high' | 'medium' | 'low')}
                            options={[
                                { value: "low", label: "Low Priority" },
                                { value: "medium", label: "Medium Priority" },
                                { value: "high", label: "High Priority" }
                            ]}
                        />
                    </div>

                    <CustomSelect
                        label="Assignee Specialist"
                        value={taskAssigneeId}
                        onChange={(val) => setTaskAssigneeId(val)}
                        options={staff.map(s => ({
                            value: s.id,
                            label: `${s.name} (${s.title})`
                        }))}
                    />

                    <Input
                        label="Task Description"
                        placeholder="Detail the technical specifications, acceptance criteria, or design notes..."
                        isTextArea={true}
                        value={taskDesc}
                        onChange={(e) => setTaskDesc(e.target.value)}
                        required
                    />

                    <div className="flex justify-end gap-3 pt-4 border-t border-white/5 light:border-black/5">
                        <Button type="button" variant="outline" onClick={() => { setIsFormOpen(false); resetForm(); }}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={!selectedProject}>
                            {editingTaskId ? "Review Changes" : "Review Task"}
                        </Button>
                    </div>
                </form>
            </Modal>

            {/* Confirm Create Modal */}
            <Modal
                isOpen={isConfirmCreateOpen}
                onClose={() => setIsConfirmCreateOpen(false)}
                title="Confirm Task Creation"
            >
                <div className="space-y-6 text-left">
                    <p className="text-sm text-white/70 light:text-black/70 leading-relaxed">
                        Are you sure you want to create this task?
                        {stagedTaskData && (
                            <span className="block mt-2 font-bold text-white light:text-black">"{stagedTaskData.title}"</span>
                        )}
                    </p>
                    <div className="flex justify-end gap-3 pt-4 border-t border-white/5 light:border-black/5">
                        <Button type="button" variant="outline" onClick={() => setIsConfirmCreateOpen(false)} disabled={isSubmitting}>Cancel</Button>
                        <Button type="button" isLoading={isSubmitting} onClick={handleConfirmCreate}>Create Task</Button>
                    </div>
                </div>
            </Modal>

            {/* Confirm Save Modal */}
            <Modal
                isOpen={isConfirmSaveOpen}
                onClose={() => setIsConfirmSaveOpen(false)}
                title="Confirm Changes"
            >
                <div className="space-y-6 text-left">
                    <p className="text-sm text-white/70 light:text-black/70 leading-relaxed">
                        Are you sure you want to save these changes to the task?
                    </p>
                    <div className="flex justify-end gap-3 pt-4 border-t border-white/5 light:border-black/5">
                        <Button type="button" variant="outline" onClick={() => setIsConfirmSaveOpen(false)} disabled={isSubmitting}>Cancel</Button>
                        <Button type="button" isLoading={isSubmitting} onClick={handleConfirmSave}>Save Changes</Button>
                    </div>
                </div>
            </Modal>

            {/* Confirm Delete Modal */}
            <Modal
                isOpen={isConfirmDeleteOpen}
                onClose={() => setIsConfirmDeleteOpen(false)}
                title="Delete Task"
            >
                <div className="space-y-6 text-left">
                    <div className="flex items-start gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
                        <AlertTriangle size={18} className="text-red-400 shrink-0 mt-0.5" />
                        <p className="text-sm text-white/80 light:text-black/80 leading-relaxed">
                            Are you sure you want to permanently delete this task? This action cannot be undone.
                        </p>
                    </div>
                    <div className="flex justify-end gap-3 pt-4 border-t border-white/5 light:border-black/5">
                        <Button type="button" variant="outline" onClick={() => setIsConfirmDeleteOpen(false)} disabled={isSubmitting}>Cancel</Button>
                        <Button type="button" isLoading={isSubmitting} onClick={handleConfirmDelete} className="!bg-red-500/20 !border-red-500/30 !text-red-400 hover:!bg-red-500/30">
                            Delete Task
                        </Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};
