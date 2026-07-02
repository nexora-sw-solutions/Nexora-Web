"use client";

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { useDashboardData } from './hooks/useDashboardData';
import { Card } from '@/components/shared/Card';
import { Button } from '@/components/shared/Button';
import { calculateProjectProgress, calculateMilestoneHealth } from '../shared/projects/utils';
import { 
    Briefcase, Ticket, Clock, CheckCircle2,
    ArrowRight, Star, TrendingUp, BellRing, FileText
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export const DashboardView: React.FC = () => {
    const { user } = useAuth();
    const {
        activeProjectsCount,
        openTicketsCount,
        pendingApprovalsCount,
        topActiveProjects,
        activities
    } = useDashboardData();

    const formatRelativeTime = (timestamp: string) => {
        const date = new Date(timestamp);
        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMins / 60);
        const diffDays = Math.floor(diffHours / 24);

        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
        if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
        if (diffDays === 1) return 'Yesterday';
        if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
        
        return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    };

    const getStatusColor = (status: string) => {
        const colors = {
            active: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
            completed: 'bg-brand-cyan/10 border-brand-cyan/20 text-brand-cyan',
            delayed: 'bg-brand-orange/10 border-brand-orange/20 text-brand-orange'
        };
        return colors[status as keyof typeof colors] || 'bg-white/10 border-white/20 text-white/50';
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.08 }
        }
    } as const;

    const itemVariants = {
        hidden: { opacity: 0, y: 15 },
        show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
    } as const;

    return (
        <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="space-y-6 text-left"
        >
            {/* Header Greeting Banner */}
            <motion.div variants={itemVariants}>
                <div className="p-8 rounded-[36px] bg-gradient-to-br from-[#120826] via-[#05030d] to-[#020205] border border-white/10 relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6 light:from-white light:to-[#f0f2f8] light:border-black/5">
                    {/* Ambient light pillar inside banner */}
                    <div className="absolute -top-48 -right-48 w-96 h-96 bg-brand-purple/10 blur-[100px] rounded-full pointer-events-none" />
                    
                    <div className="relative z-10 space-y-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-purple/10 border border-brand-purple/20 text-brand-purple text-[10px] font-black uppercase tracking-widest">
                            <Star size={10} />
                            Executive Workspace
                        </div>
                        <h1 className="text-3xl md:text-4xl font-black text-white light:text-black tracking-tight">
                            Welcome back, {user?.name.split(' ')[0]}
                        </h1>
                        <p className="text-sm text-white/50 light:text-black/50 max-w-lg leading-relaxed">
                            Here is the high-level overview of your active software projects and support metrics for <strong className="text-white light:text-black">{user?.company}</strong>.
                        </p>
                    </div>

                    <div className="relative z-10 shrink-0">
                        <Link href="/client/approvals">
                            <Button className="py-3 px-6 flex items-center gap-2 group">
                                Action Approvals
                                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </motion.div>

            {/* Metric Overview Grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {[
                    { title: 'Active Projects', val: activeProjectsCount, desc: 'Engagements in flight', icon: <Briefcase size={20} className="text-brand-purple" />, glow: 'purple' },
                    { title: 'Avg Milestone Health', val: topActiveProjects[0] ? `${calculateMilestoneHealth(topActiveProjects[0])}%` : 'N/A', desc: 'Schedule performance', icon: <TrendingUp size={20} className="text-brand-magenta" />, glow: 'none' },
                    { title: 'Pending Actions', val: pendingApprovalsCount, desc: 'Awaiting signature', icon: <Clock size={20} className="text-brand-orange" />, glow: 'orange' },
                    { title: 'Open Tickets', val: openTicketsCount, desc: 'Support cases logged', icon: <Ticket size={20} className="text-brand-cyan" />, glow: 'none' }
                ].map((card, idx) => (
                    <Card key={idx} glowVariant={card.glow as 'purple' | 'orange' | 'magenta' | 'none'} className="p-6">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-white/5 border border-white/10 rounded-2xl light:bg-black/5 light:border-black/5">
                                {card.icon}
                            </div>
                            {card.val === pendingApprovalsCount && pendingApprovalsCount > 0 && (
                                <span className="animate-ping absolute top-6 right-6 w-2.5 h-2.5 rounded-full bg-brand-orange" />
                            )}
                        </div>
                        <h3 className="text-4xl font-black text-white light:text-black mb-1">{card.val}</h3>
                        <p className="text-sm font-bold text-white/70 light:text-black/70 mb-1">{card.title}</p>
                        <p className="text-xs text-white/40 light:text-black/40">{card.desc}</p>
                    </Card>
                ))}
            </motion.div>

            {/* Split layout: Project Progress & Timeline */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Active Project Highlight */}
                <motion.div variants={itemVariants} className="lg:col-span-2">
                    <Card className="h-full flex flex-col justify-between" glowVariant="purple">
                        <div className="space-y-6">
                            <div className="flex justify-between items-center">
                                <h3 className="text-lg font-bold text-white light:text-black">Active Project Showcase</h3>
                                <span className="px-2.5 py-1 rounded-full bg-brand-purple/10 border border-brand-purple/20 text-brand-purple text-[10px] font-black uppercase tracking-wider">
                                    Recently Updated
                                </span>
                            </div>
                            
                            <div className="space-y-6 divide-y divide-white/10 light:divide-black/5">
                                {topActiveProjects.map((proj, idx) => (
                                    <Link key={proj.id} href={`/client/projects/${proj.id}`} className="block group">
                                        <div className={`space-y-4 ${idx > 0 ? "pt-6" : ""} group-hover:bg-white/[0.02] light:group-hover:bg-black/[0.02] p-2 -mx-2 rounded-xl transition-colors`}>
                                            <div className="flex justify-between items-start gap-4">
                                                <div>
                                                    <h4 className="text-lg font-black text-white light:text-black group-hover:text-brand-purple transition-colors">{proj.name}</h4>
                                                    <p className="text-[10px] text-white/30 light:text-black/30 mt-0.5">Last Updated: {proj.lastUpdated || proj.startDate}</p>
                                                </div>
                                                <span className={`px-2 py-0.5 rounded-full border text-[9px] font-black uppercase tracking-wider shrink-0 ${getStatusColor(proj.status)}`}>
                                                    {proj.status.replace('_', ' ')}
                                                </span>
                                            </div>
                                            
                                            <p className="text-sm text-white/50 light:text-black/50 leading-relaxed line-clamp-2">{proj.description}</p>
                                            
                                            {/* Visual Progress bar */}
                                            <div className="space-y-2">
                                                <div className="flex justify-between items-center mb-2">
                                                    <span className="text-xs font-bold text-white/50 light:text-black/50 uppercase tracking-wider">Progress</span>
                                                    <span className="text-brand-purple">{calculateProjectProgress(proj)}%</span>
                                                </div>
                                                <div className="w-full h-2 bg-white/5 border border-white/10 rounded-full overflow-hidden light:bg-black/5 light:border-black/5">
                                                    <motion.div 
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${calculateProjectProgress(proj)}%` }}
                                                        transition={{ duration: 1, ease: "easeOut" }}
                                                        className="h-full bg-gradient-to-r from-brand-purple to-brand-magenta transition-all duration-300 group-hover:brightness-110"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                                {topActiveProjects.length === 0 && (
                                    <div className="p-8 text-center text-white/50">No active projects found.</div>
                                )}
                            </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-white/10 light:border-black/5 flex items-center justify-between">
                            <div className="text-left">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-white/30 light:text-black/30">Active Engagements</p>
                                <p className="text-xs font-bold text-white light:text-black mt-1">{activeProjectsCount} Projects In Flight</p>
                            </div>
                            <Link href="/client/projects">
                                <Button size="sm" variant="outline" className="flex items-center gap-2">
                                    View All Projects
                                    <ArrowRight size={12} />
                                </Button>
                            </Link>
                        </div>
                    </Card>
                </motion.div>

                {/* Timeline / Activities */}
                <motion.div variants={itemVariants}>
                    <Card className="h-full flex flex-col justify-between">
                        <div>
                            <div className="flex items-center gap-2.5 mb-6">
                                <BellRing size={16} className="text-brand-orange" />
                                <h3 className="text-lg font-bold text-white light:text-black">Recent Activity</h3>
                            </div>

                            <div className="space-y-6 relative pl-4 border-l border-white/10 light:border-black/5 ml-2">
                                {activities.length > 0 ? activities.slice(0, 6).map((act) => (
                                    <div key={act.id} className="relative space-y-1">
                                        {/* Dot connector */}
                                        <div className="absolute -left-[25px] top-1.5 w-2 h-2 rounded-full bg-[#020205] border border-brand-purple light:bg-white" />
                                        
                                        <p className="text-xs font-medium text-white light:text-black leading-snug">{act.projectName}: {act.text}</p>
                                        <p className="text-[10px] text-white/30 light:text-black/30 uppercase font-bold">{formatRelativeTime(act.timestamp)}</p>
                                    </div>
                                )) : (
                                    <div className="text-xs text-white/50 light:text-black/50 text-center py-4">No recent activity found.</div>
                                )}
                            </div>
                        </div>
                        
                        <Link href="/client/projects" className="block w-full pt-6">
                            <Button className="w-full" variant="glass">
                                Track Milestones
                            </Button>
                        </Link>
                    </Card>
                </motion.div>
            </div>
        </motion.div>
    );
};
