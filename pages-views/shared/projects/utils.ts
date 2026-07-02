import { Project, Milestone } from '@/types';
import React from 'react';
import { Sparkles, CheckCircle2, Clock } from 'lucide-react';

export const getStatusColor = (status: Project['status']) => {
    const colors = {
        active: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
        completed: 'bg-brand-cyan/10 border-brand-cyan/20 text-brand-cyan',
        delayed: 'bg-brand-orange/10 border-brand-orange/20 text-brand-orange'
    };
    return colors[status] || 'bg-white/10 border-white/20 text-white/50';
};

export const getStructuredRoadmap = (project: Project): Milestone[] => {
    // 1. Sort user milestones chronologically
    const sortedUser = [...(project.milestones || [])].sort((a, b) => 
        new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
    );

    // 2. Determine active stage logic
    const firstPendingIdx = sortedUser.findIndex(m => m.status === 'pending');
    const firstInProgressIdx = sortedUser.findIndex(m => m.status === 'in_progress');
    
    // Determine the active user milestone index (if any)
    let activeUserIdx = -1;
    if (firstInProgressIdx !== -1) {
        activeUserIdx = firstInProgressIdx;
    } else if (firstPendingIdx !== -1) {
        // If there are pending but none in_progress, it means we haven't started them.
        activeUserIdx = firstPendingIdx;
    }

    // Determine the status of STARTED
    let startedStatus: Milestone['status'] = 'completed';
    if (sortedUser.length === 0 || (firstInProgressIdx === -1 && firstPendingIdx === 0)) {
        startedStatus = 'in_progress';
    }

    const startedStage: Milestone = {
        id: 'sys-started',
        name: 'Project Started',
        dueDate: project.startDate || new Date().toISOString().split('T')[0],
        status: startedStatus,
        approvedByClient: true,
        notes: 'Project initiation'
    };

    // Determine the status of DONE
    let doneStatus: Milestone['status'] = 'pending';
    if (sortedUser.length > 0 && firstInProgressIdx === -1 && firstPendingIdx === -1) {
        doneStatus = 'completed';
    }

    const doneStage: Milestone = {
        id: 'sys-done',
        name: 'Project Completed',
        dueDate: project.endDate || new Date(new Date().setMonth(new Date().getMonth() + 3)).toISOString().split('T')[0],
        status: doneStatus,
        approvedByClient: true,
        notes: 'Final delivery and sign-off'
    };

    // Correct user milestone statuses to strictly follow sequential flow
    const processedUser = sortedUser.map((m, idx) => {
        let status: Milestone['status'] = 'completed';
        if (activeUserIdx !== -1) {
            if (idx < activeUserIdx) status = 'completed';
            else if (idx === activeUserIdx) {
                // if started is in progress, the active user milestone is pending.
                status = startedStatus === 'in_progress' ? 'pending' : 'in_progress';
            }
            else status = 'pending';
        }
        return { ...m, status };
    });

    return [startedStage, ...processedUser, doneStage];
};

export const calculateProjectProgress = (project: Project): number => {
    const roadmap = getStructuredRoadmap(project);
    const totalStages = roadmap.length;
    if (totalStages <= 1) return 0;
    
    // Find the current active stage (either in_progress or the first pending if DONE is not reached)
    let activeIdx = roadmap.findIndex(m => m.status === 'in_progress');
    
    if (activeIdx === -1) {
        const isDone = roadmap[roadmap.length - 1].status === 'completed';
        if (isDone) return 100;
        
        // Failsafe
        const firstPending = roadmap.findIndex(m => m.status === 'pending');
        activeIdx = firstPending > 0 ? firstPending - 1 : 0;
    }

    return Math.round((activeIdx / (totalStages - 1)) * 100);
};

export const calculateMilestoneHealth = (project: Project): number => {
    let totalPenalty = 0;
    const today = new Date().toISOString().split('T')[0];
    
    const milestones = project.milestones || [];
    
    milestones.forEach(m => {
        if (m.status === 'completed' && m.completedAt) {
            const completedDate = new Date(m.completedAt.split('T')[0]);
            const dueDate = new Date(m.dueDate);
            if (completedDate > dueDate) {
                const diffTime = completedDate.getTime() - dueDate.getTime();
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                totalPenalty += diffDays * 5;
            }
        } else if (m.status === 'pending' || m.status === 'in_progress') {
            const dueDate = new Date(m.dueDate);
            const currentDate = new Date(today);
            if (currentDate > dueDate) {
                const diffTime = currentDate.getTime() - dueDate.getTime();
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                totalPenalty += diffDays * 5;
            }
        }
    });

    const health = 100 - totalPenalty;
    return Math.max(0, Math.min(100, health));
};
