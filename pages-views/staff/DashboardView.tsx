"use client";

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { dashboardService } from '@/services/dashboardService';
import { userService } from '@/services/userService';
import { taskService } from '@/services/taskService';
import { Project, Task, User } from '@/types';
import { Card } from '@/components/shared/Card';
import { Button } from '@/components/shared/Button';
import { Table } from '@/components/shared/Table';
import { 
    Users, Briefcase, Ticket, DollarSign, 
    ArrowRight, Star, BarChart3, Clock, 
    CheckSquare, UserSquare2, TrendingUp, AlertTriangle
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { getStatusColor } from '../shared/projects/utils';
import { calculateProjectProgress } from '../shared/projects/utils';

export const DashboardView: React.FC = () => {
    const { user } = useAuth();
    
    // Global datasets
    const [activeProjects, setActiveProjects] = useState(0);
    const [openTickets, setOpenTickets] = useState(0);
    const [overdueProjectsCount, setOverdueProjectsCount] = useState(0);
    const [devTasks, setDevTasks] = useState<Task[]>([]);
    const [topProjects, setTopProjects] = useState<Project[]>([]);
    const [devProjects, setDevProjects] = useState<Project[]>([]);
    
    const [clients, setClients] = useState<any[]>([]);
    const [staff, setStaff] = useState<User[]>([]);

    useEffect(() => {
        if (!user) return;
        const fetchDashboard = async () => {
            const summary = await dashboardService.getStaffDashboardSummary(user);
            setActiveProjects(summary.activeProjectsCount);
            setOpenTickets(summary.openTicketsCount);
            setOverdueProjectsCount(summary.overdueProjectsCount);
            setDevTasks(summary.devTasks);
            setTopProjects(summary.topProjects);
            setDevProjects(summary.allProjects || []);

            if (user.role === 'admin' || user.role === 'pm') {
                const fetchedClients = await userService.getClients();
                setClients(fetchedClients);
            }
            if (user.role === 'admin') {
                const fetchedStaff = await userService.getStaff();
                setStaff(fetchedStaff);
            }
        };
        fetchDashboard();
    }, [user]);

    const toggleTask = async (taskId: string) => {
        const task = devTasks.find(t => t.id === taskId);
        if (task) {
            const newStatus = task.status === 'done' ? 'in_progress' : 'done';
            await taskService.updateTask(taskId, { status: newStatus });
            setDevTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: newStatus } : t));
        }
    };

    // Role display helpers
    const isAdmin = user?.role === 'admin';
    const isPM = user?.role === 'pm';
    const isDev = user?.role === 'developer';

    const getRoleTitle = (role?: string) => {
        if (!role) return '';
        const labels = {
            admin: 'Platform Administrator',
            pm: 'Senior Project Lead',
            developer: 'Lead Software Engineer',
            client: 'Client Representative'
        };
        return labels[role as keyof typeof labels] || role;
    };

    interface ClientCompany {
        id: string;
        name: string;
        contact: string;
        email: string;
        projectCount: number;
        status: string;
    }

    const columnsClients = [
        { header: 'Client Company', key: 'name', render: (c: ClientCompany) => <span className="font-bold text-white light:text-black">{c.name}</span> },
        { header: 'Primary Contact', key: 'contact' },
        { header: 'Active Projects', key: 'projectCount', className: 'text-center' },
        { header: 'Status', key: 'status', render: () => <span className="text-[10px] uppercase font-black tracking-wider text-emerald-400">Active</span> }
    ];

    const activeDevProjects = devProjects.filter(p => !['completed', 'archived', 'cancelled'].includes(p.status));
    const sortedActiveDevProjects = [...activeDevProjects].sort((a, b) => new Date(b.lastUpdated || b.startDate).getTime() - new Date(a.lastUpdated || a.startDate).getTime());
    const displayProjects = sortedActiveDevProjects.slice(0, 3);

    return (
        <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6 text-left"
        >
            {/* Staff Greeting Header */}
            <div className="p-8 rounded-[36px] bg-gradient-to-br from-[#0b1021] via-[#04060e] to-[#020205] border border-white/10 relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6 light:from-white light:to-[#f0f2f8] light:border-black/5">
                <div className="absolute -top-48 -right-48 w-96 h-96 bg-brand-purple/10 blur-[100px] rounded-full pointer-events-none" />
                
                <div className="relative z-10 space-y-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-purple/10 border border-brand-purple/20 text-brand-purple text-[10px] font-black uppercase tracking-widest">
                        <Star size={10} />
                        Internal Staff Portal
                    </div>
                    <h1 className="text-3xl md:text-4xl font-black text-white light:text-black tracking-tight">
                        Welcome, {user?.name.split(' ')[0]}
                    </h1>
                    <p className="text-sm text-white/50 light:text-black/50 max-w-lg leading-relaxed">
                        Signed in as <strong className="text-white light:text-black">{getRoleTitle(user?.role)}</strong>. Here is your operations overview.
                    </p>
                </div>

                <div className="relative z-10 shrink-0">
                    <Link href="/staff/tasks">
                        <Button className="py-3 px-6 flex items-center gap-2 group">
                            Operational Tasks
                            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </Link>
                </div>
            </div>

            {/* Metrics Overview Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Metric Cards */}
                <Card className="p-6">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-white/5 border border-white/10 rounded-2xl light:bg-black/5 light:border-black/5">
                            <Briefcase size={20} className="text-brand-purple" />
                        </div>
                    </div>
                    <p className="text-xs font-bold uppercase tracking-widest text-white/40 light:text-black/40">Active Projects</p>
                    <p className="text-3xl font-black text-white light:text-black mt-2 leading-none">{activeProjects}</p>
                    <p className="text-[11px] text-white/30 light:text-black/30 mt-2">Engagements in pipeline</p>
                </Card>

                <Card className="p-6">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-white/5 border border-white/10 rounded-2xl light:bg-black/5 light:border-black/5">
                            <Users size={20} className="text-brand-orange" />
                        </div>
                    </div>
                    <p className="text-xs font-bold uppercase tracking-widest text-white/40 light:text-black/40">Total Clients</p>
                    <p className="text-3xl font-black text-white light:text-black mt-2 leading-none">{clients.length}</p>
                    <p className="text-[11px] text-white/30 light:text-black/30 mt-2">Active corporate accounts</p>
                </Card>

                <Card className="p-6">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-white/5 border border-white/10 rounded-2xl light:bg-black/5 light:border-black/5">
                            <Ticket size={20} className="text-brand-cyan" />
                        </div>
                    </div>
                    <p className="text-xs font-bold uppercase tracking-widest text-white/40 light:text-black/40">Open Tickets</p>
                    <p className="text-3xl font-black text-white light:text-black mt-2 leading-none">{openTickets}</p>
                    <p className="text-[11px] text-white/30 light:text-black/30 mt-2">Help desk tickets unresolved</p>
                </Card>

                {/* RBAC Metric: Hidden from Developer */}
                {!isDev ? (
                    <Link href="/staff/projects/overdue" className="block cursor-pointer transition-transform hover:-translate-y-1">
                        <Card className="p-6 h-full" glowVariant="orange">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-3 bg-white/5 border border-white/10 rounded-2xl light:bg-black/5 light:border-black/5">
                                    <AlertTriangle size={20} className="text-red-400" />
                                </div>
                                <span className="px-2 py-0.5 rounded bg-red-500/10 border border-red-500/20 text-red-400 text-[8px] font-black uppercase tracking-widest">Admin PM only</span>
                            </div>
                            <p className="text-xs font-bold uppercase tracking-widest text-white/40 light:text-black/40">Total Overdue Projects</p>
                            <p className="text-3xl font-black text-red-400 mt-2 leading-none">{overdueProjectsCount}</p>
                            <p className="text-[11px] text-red-400/50 mt-2">Projects past planned completion date</p>
                        </Card>
                    </Link>
                ) : (
                    <Card className="p-6">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-white/5 border border-white/10 rounded-2xl light:bg-black/5 light:border-black/5">
                                <CheckSquare size={20} className="text-brand-magenta" />
                            </div>
                        </div>
                        <p className="text-xs font-bold uppercase tracking-widest text-white/40 light:text-black/40">My Open Tasks</p>
                        <p className="text-3xl font-black text-white light:text-black mt-2 leading-none">{devTasks.length}</p>
                        <p className="text-[11px] text-white/30 light:text-black/30 mt-2">Action items assigned to you</p>
                    </Card>
                )}
            </div>

            {/* Split layout widgets */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left area: Admin/PM see client database, Developer sees task list */}
                <div className="lg:col-span-2">
                    {isDev ? (
                        /* Developer Project Summary Widget */
                        <Card className="p-6 h-full flex flex-col" glowVariant="purple">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-2.5 text-brand-purple">
                                    <Briefcase size={18} />
                                    <h3 className="text-lg font-bold text-white light:text-black">Project Summary</h3>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-xs text-white/40 font-bold uppercase tracking-widest bg-white/5 px-2 py-1 rounded-md light:bg-black/5 light:text-black/40">
                                        {activeDevProjects.length} Active Engagements
                                    </span>
                                    {activeDevProjects.length > 3 && (
                                        <Link href="/staff/projects" className="text-xs text-brand-purple hover:text-brand-magenta transition-colors font-bold">
                                            View All
                                        </Link>
                                    )}
                                </div>
                            </div>

                            {displayProjects.length > 0 ? (
                                <div className="space-y-3 overflow-y-auto pr-1 scrollbar-thin">
                                    {displayProjects.map((p) => {
                                        const progress = calculateProjectProgress(p);
                                        const currentMilestone = p.milestones.find(m => m.status === 'in_progress') || 
                                                                 p.milestones.find(m => m.status === 'pending');
                                        return (
                                            <Link href={`/staff/projects/${p.id}`} key={p.id} className="block group">
                                                <div className="p-4 bg-white/[0.01] border border-white/5 group-hover:border-brand-purple/50 group-hover:bg-brand-purple/[0.02] rounded-2xl flex flex-col gap-3 transition-all light:bg-black/[0.01] light:border-black/5 light:group-hover:bg-brand-purple/[0.02] light:group-hover:border-brand-purple/30 text-left">
                                                    
                                                    <div className="flex justify-between items-start gap-4">
                                                        <div className="min-w-0">
                                                            <h4 className="text-sm font-bold text-white light:text-black truncate group-hover:text-brand-purple transition-colors">{p.name}</h4>
                                                            <p className="text-[10px] text-white/40 light:text-black/40 font-bold uppercase mt-1 tracking-wider">{p.clientName}</p>
                                                        </div>
                                                        <span className={`px-2 py-1 rounded text-[9px] font-black uppercase tracking-wider shrink-0 ${getStatusColor(p.status)}`}>
                                                            {p.status.replace('_', ' ')}
                                                        </span>
                                                    </div>

                                                    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/5 light:border-black/5">
                                                        <div>
                                                            <p className="text-[9px] text-white/30 light:text-black/30 uppercase tracking-widest font-bold mb-1">Project Manager</p>
                                                            <div className="flex items-center gap-1.5">
                                                                <UserSquare2 size={12} className="text-brand-purple" />
                                                                <p className="text-xs font-bold text-white/80 light:text-black/80 truncate">{p.pmName}</p>
                                                            </div>
                                                        </div>
                                                        <div>
                                                            <p className="text-[9px] text-white/30 light:text-black/30 uppercase tracking-widest font-bold mb-1">Due Date</p>
                                                            <div className="flex items-center gap-1.5">
                                                                <Clock size={12} className="text-brand-orange" />
                                                                <p className="text-xs font-bold text-white/80 light:text-black/80">{p.endDate}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    
                                                    <div className="pt-2">
                                                        <div className="flex justify-between items-center mb-1.5">
                                                            <p className="text-[10px] text-white/50 light:text-black/50 truncate pr-2">
                                                                {currentMilestone ? `Phase: ${currentMilestone.name}` : 'All phases completed'}
                                                            </p>
                                                            <span className="text-[10px] font-black text-brand-purple">{progress}%</span>
                                                        </div>
                                                        {/* Gradient Progress Bar */}
                                                        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden light:bg-black/5">
                                                            <div 
                                                                className="h-full bg-gradient-to-r from-brand-purple to-brand-magenta transition-all duration-1000 ease-out rounded-full"
                                                                style={{ width: `${progress}%` }}
                                                            />
                                                        </div>
                                                    </div>

                                                </div>
                                            </Link>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="py-12 text-center text-white/40 text-xs font-bold bg-white/[0.02] border border-white/5 rounded-2xl light:text-black/40 light:bg-black/[0.02] light:border-black/5">
                                    You are not assigned to any active projects.
                                </div>
                            )}
                        </Card>
                    ) : (
                        /* Admin/PM Client Overview Table */
                        <Card className="p-4 h-full flex flex-col">
                            <div className="flex justify-between items-center px-4 py-3 border-b border-white/5 light:border-black/5 mb-4 shrink-0">
                                <h3 className="text-lg font-bold text-white light:text-black flex items-center gap-2">
                                    <Users size={18} className="text-brand-purple" />
                                    Corporate Accounts
                                </h3>
                                <Link href="/staff/clients">
                                    <Button size="sm" variant="outline" className="text-xs">Manage Clients</Button>
                                </Link>
                            </div>
                            <div className="flex-1 overflow-hidden">
                                <Table
                                    columns={columnsClients}
                                    data={clients.slice(0, 10)}
                                />
                            </div>
                        </Card>
                    )}
                </div>

                {/* Right Area: Project health tracker */}
                <div>
                    <Card className="h-full flex flex-col justify-between">
                        <div className="space-y-6">
                            <div className="flex items-center gap-2.5 text-brand-orange">
                                <TrendingUp size={18} />
                                <h3 className="text-lg font-bold text-white light:text-black">Project Pipelines</h3>
                            </div>

                            <div className="space-y-5">
                                {topProjects
                                    .slice(0, 10)
                                    .map((proj) => (
                                    <div key={proj.id} className="space-y-2 text-left group">
                                        <div className="flex justify-between items-center">
                                            <p className="text-xs font-bold text-white light:text-black truncate max-w-[150px]">{proj.name}</p>
                                            <span className="text-[10px] font-bold text-white/40 light:text-black/40">{calculateProjectProgress(proj)}%</span>
                                        </div>
                                        <div className="w-full h-1 mt-1 bg-white/5 border border-white/10 rounded-full overflow-hidden light:bg-black/5 light:border-black/5">
                                            <div 
                                                style={{ width: `${calculateProjectProgress(proj)}%` }}
                                                className="h-full bg-gradient-to-r from-brand-orange to-brand-purple transition-all duration-300 group-hover:brightness-110"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <Link href="/staff/projects" className="block w-full pt-8">
                            <Button className="w-full" variant="glass">
                                Operational Roadmap
                            </Button>
                        </Link>
                    </Card>
                </div>
            </div>
        </motion.div>
    );
};
