import { Project, User, ReviewNotification } from '@/types';
import { INITIAL_PROJECTS } from './mockData';
import { simulateDelay, getClientIdForUser } from './apiHelper';
import { notificationService } from './notificationService';
import { activityService } from './activityService';

export const projectService = {
    getProjects: async (user?: User | null): Promise<Project[]> => {
        await simulateDelay();
        if (!user) return [];

        if (user.role === 'admin') {
            return [...INITIAL_PROJECTS];
        }
        if (user.role === 'pm') {
            return INITIAL_PROJECTS.filter(p => p.pmId === user.id);
        }
        if (user.role === 'developer') {
            return INITIAL_PROJECTS.filter(p => p.developerIds.includes(user.id));
        }
        if (user.role === 'client') {
            const clientId = getClientIdForUser(user);
            return INITIAL_PROJECTS.filter(p => p.clientId === clientId);
        }
        
        return [];
    },

    addProject: async (project: Project): Promise<Project> => {
        await simulateDelay();

        // Auto-generate PRJ-XXX format if not already correctly formatted
        if (!project.id.startsWith('PRJ-')) {
            const nextIndex = INITIAL_PROJECTS.length + 1;
            project.id = `PRJ-${String(nextIndex).padStart(3, '0')}`;
        }

        INITIAL_PROJECTS.push(project);
        
        await notificationService.addNotification({
            id: `n-${Date.now()}`,
            title: "Project Created",
            desc: `A new project "${project.name}" has been registered.`,
            time: "Just now",
            unread: true,
            userId: project.clientId,
            type: "update",
            link: `/client/projects/${project.id}`
        });

        // Notify PM
        await notificationService.addNotification({
            id: `n-${Date.now()}-pm`,
            title: "Project Assigned",
            desc: `You have been assigned as the Project Manager for ${project.name}.`,
            time: "Just now",
            unread: true,
            userId: project.pmId,
            type: "update",
            link: `/staff/projects/${project.id}`
        });

        return project;
    },

    getProjectById: async (id: string, user?: User | null): Promise<Project | undefined> => {
        await simulateDelay(300);
        const projects = await projectService.getProjects(user);
        return projects.find(p => p.id === id);
    },

    addMilestone: async (projectId: string, milestone: any, authorName: string): Promise<Project | null> => {
        await simulateDelay();
        const index = INITIAL_PROJECTS.findIndex(p => p.id === projectId);
        if (index === -1) return null;
        
        const project = INITIAL_PROJECTS[index];
        const updatedProject = {
            ...project,
            milestones: [...project.milestones, milestone].sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
        };
        const reviewNotif: ReviewNotification = {
            id: `rev-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
            projectId: project.id,
            projectName: project.name,
            type: 'milestone',
            action: 'New milestone created',
            itemName: milestone.name,
            itemVersion: undefined,
            updatedBy: authorName,
            timestamp: new Date().toISOString(),
            status: 'Pending Review'
        };
        updatedProject.reviewNotifications = [...(updatedProject.reviewNotifications || []), reviewNotif];

        INITIAL_PROJECTS[index] = updatedProject;
        
        await activityService.logActivity({
            text: `Milestone ${milestone.name} was added.`,
            projectId: project.id,
            projectName: project.name,
            clientId: project.clientId,
            type: 'milestone',
            iconType: 'milestone_added'
        });
        
        await notificationService.addNotification({
            id: `n-${Date.now()}`,
            title: "New Project Phase",
            desc: `A new milestone "${milestone.name}" has been added to your project.`,
            time: "Just now",
            unread: true,
            userId: project.clientId,
            type: "update",
            link: `/client/projects/${project.id}`
        });
        
        return updatedProject;
    },

    updateMilestone: async (projectId: string, milestoneId: string, updates: any, authorName: string): Promise<Project | null> => {
        await simulateDelay();
        const index = INITIAL_PROJECTS.findIndex(p => p.id === projectId);
        if (index === -1) return null;
        
        const project = INITIAL_PROJECTS[index];
        const updatedMilestones = project.milestones.map((m: any) => 
            m.id === milestoneId ? { ...m, ...updates } : m
        );
        
        const updatedProject = {
            ...project,
            milestones: updatedMilestones.sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
        };
        const reviewNotif: ReviewNotification = {
            id: `rev-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
            projectId: project.id,
            projectName: project.name,
            type: 'milestone',
            action: 'Milestone updated',
            itemName: updates.name || project.milestones.find((m: any) => m.id === milestoneId)?.name || "Unknown",
            itemVersion: undefined,
            updatedBy: authorName,
            timestamp: new Date().toISOString(),
            status: 'Pending Review'
        };
        updatedProject.reviewNotifications = [...(updatedProject.reviewNotifications || []), reviewNotif];

        INITIAL_PROJECTS[index] = updatedProject;
        
        const updatedMilestone = updatedMilestones.find((m: any) => m.id === milestoneId);
        await activityService.logActivity({
            text: `Milestone ${updatedMilestone?.name || 'Unknown'} was updated.`,
            projectId: project.id,
            projectName: project.name,
            clientId: project.clientId,
            type: 'milestone',
            iconType: 'milestone_updated'
        });
        
        await notificationService.addNotification({
            id: `n-${Date.now()}`,
            title: "Phase Updated",
            desc: `A project milestone has been updated.`,
            time: "Just now",
            unread: true,
            userId: project.clientId,
            type: "update",
            link: `/client/projects/${project.id}`
        });
        
        return updatedProject;
    },

    deleteMilestone: async (projectId: string, milestoneId: string, authorName: string): Promise<Project | null> => {
        await simulateDelay();
        const index = INITIAL_PROJECTS.findIndex(p => p.id === projectId);
        if (index === -1) return null;
        
        const project = INITIAL_PROJECTS[index];
        const updatedMilestones = project.milestones.filter((m: any) => m.id !== milestoneId);
        
        const updatedProject = {
            ...project,
            milestones: updatedMilestones
        };
        const deletedM = project.milestones.find((m: any) => m.id === milestoneId);
        
        const reviewNotif: ReviewNotification = {
            id: `rev-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
            projectId: project.id,
            projectName: project.name,
            type: 'milestone',
            action: 'Milestone deleted',
            itemName: deletedM?.name || "Unknown",
            itemVersion: undefined,
            updatedBy: authorName,
            timestamp: new Date().toISOString(),
            status: 'Pending Review'
        };
        updatedProject.reviewNotifications = [...(updatedProject.reviewNotifications || []), reviewNotif];

        INITIAL_PROJECTS[index] = updatedProject;
        
        const deletedMilestone = project.milestones.find((m: any) => m.id === milestoneId);
        await activityService.logActivity({
            text: `Milestone ${deletedMilestone?.name || 'Unknown'} was removed.`,
            projectId: project.id,
            projectName: project.name,
            clientId: project.clientId,
            type: 'milestone',
            iconType: 'milestone_removed'
        });
        
        await notificationService.addNotification({
            id: `n-${Date.now()}`,
            title: "Phase Removed",
            desc: `A project milestone has been removed.`,
            time: "Just now",
            unread: true,
            userId: project.clientId,
            type: "update",
            link: `/client/projects/${project.id}`
        });
        
        return updatedProject;
    },

    progressMilestone: async (projectId: string, authorName: string): Promise<Project | null> => {
        await simulateDelay();
        const index = INITIAL_PROJECTS.findIndex(p => p.id === projectId);
        if (index === -1) return null;
        
        const project = INITIAL_PROJECTS[index];
        const sortedMilestones = [...project.milestones].sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
        
        const firstPendingIdx = sortedMilestones.findIndex(m => m.status === 'pending');
        const firstInProgressIdx = sortedMilestones.findIndex(m => m.status === 'in_progress');
        
        let targetIdx = -1;
        if (firstInProgressIdx !== -1) {
            targetIdx = firstInProgressIdx;
            sortedMilestones[targetIdx].status = 'completed';
            sortedMilestones[targetIdx].completedAt = new Date().toISOString();
            if (targetIdx + 1 < sortedMilestones.length) {
                sortedMilestones[targetIdx + 1].status = 'in_progress';
                
                const todayStr = new Date().toISOString().split('T')[0];
                const nextDueDate = sortedMilestones[targetIdx + 1].dueDate;
                
                if (new Date(nextDueDate) < new Date(todayStr)) {
                    const diffTime = new Date(todayStr).getTime() - new Date(nextDueDate).getTime();
                    for (let i = targetIdx + 1; i < sortedMilestones.length; i++) {
                        const oldDate = new Date(sortedMilestones[i].dueDate);
                        const newDate = new Date(oldDate.getTime() + diffTime);
                        sortedMilestones[i].dueDate = newDate.toISOString().split('T')[0];
                    }
                }
            }
        } else if (firstPendingIdx !== -1) {
            targetIdx = firstPendingIdx;
            sortedMilestones[targetIdx].status = 'in_progress';
            
            const todayStr = new Date().toISOString().split('T')[0];
            const nextDueDate = sortedMilestones[targetIdx].dueDate;
            if (new Date(nextDueDate) < new Date(todayStr)) {
                const diffTime = new Date(todayStr).getTime() - new Date(nextDueDate).getTime();
                for (let i = targetIdx; i < sortedMilestones.length; i++) {
                    const oldDate = new Date(sortedMilestones[i].dueDate);
                    const newDate = new Date(oldDate.getTime() + diffTime);
                    sortedMilestones[i].dueDate = newDate.toISOString().split('T')[0];
                }
            }
        } else {
            return project;
        }
        
        const updatedProject = { ...project, milestones: sortedMilestones };
        const stageName = (firstInProgressIdx !== -1 && targetIdx + 1 < sortedMilestones.length) ? sortedMilestones[targetIdx + 1].name : (firstPendingIdx !== -1 ? sortedMilestones[targetIdx].name : 'next stage');
        
        const reviewNotif: ReviewNotification = {
            id: `rev-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
            projectId: project.id,
            projectName: project.name,
            type: 'milestone',
            action: 'Project moved to the next milestone',
            itemName: stageName,
            itemVersion: undefined,
            updatedBy: authorName,
            timestamp: new Date().toISOString(),
            status: 'Pending Review'
        };
        updatedProject.reviewNotifications = [...(updatedProject.reviewNotifications || []), reviewNotif];

        INITIAL_PROJECTS[index] = updatedProject;
        
        await activityService.logActivity({
            text: `Project advanced to ${stageName}.`,
            projectId: project.id,
            projectName: project.name,
            clientId: project.clientId,
            type: 'milestone',
            iconType: 'milestone_progressed'
        });
        
        await notificationService.addNotification({
            id: `n-${Date.now()}`,
            title: "Project Progressed",
            desc: `Your project has progressed to the next stage.`,
            time: "Just now",
            unread: true,
            userId: project.clientId,
            type: "update",
            link: `/client/projects/${project.id}`
        });
        
        return updatedProject;
    },

    revertMilestone: async (projectId: string, authorName: string): Promise<Project | null> => {
        await simulateDelay();
        const index = INITIAL_PROJECTS.findIndex(p => p.id === projectId);
        if (index === -1) return null;
        
        const project = INITIAL_PROJECTS[index];
        const sortedMilestones = [...project.milestones].sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
        
        const firstInProgressIdx = sortedMilestones.findIndex(m => m.status === 'in_progress');
        const firstPendingIdx = sortedMilestones.findIndex(m => m.status === 'pending');
        
        if (firstInProgressIdx !== -1) {
            sortedMilestones[firstInProgressIdx].status = 'pending';
            if (firstInProgressIdx > 0) {
                sortedMilestones[firstInProgressIdx - 1].status = 'in_progress';
                delete sortedMilestones[firstInProgressIdx - 1].completedAt;
            }
        } else if (firstPendingIdx === -1) {
            if (sortedMilestones.length > 0) {
                sortedMilestones[sortedMilestones.length - 1].status = 'in_progress';
                delete sortedMilestones[sortedMilestones.length - 1].completedAt;
            }
        } else {
            return project;
        }

        const updatedProject = { ...project, milestones: sortedMilestones };
        
        const revertedStage = (firstInProgressIdx !== -1) ? sortedMilestones[firstInProgressIdx].name : (firstPendingIdx === -1 && sortedMilestones.length > 0 ? sortedMilestones[sortedMilestones.length - 1].name : 'previous stage');
        const reviewNotif: ReviewNotification = {
            id: `rev-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
            projectId: project.id,
            projectName: project.name,
            type: 'milestone',
            action: 'Project moved back to the previous milestone',
            itemName: revertedStage,
            itemVersion: undefined,
            updatedBy: authorName,
            timestamp: new Date().toISOString(),
            status: 'Pending Review'
        };
        updatedProject.reviewNotifications = [...(updatedProject.reviewNotifications || []), reviewNotif];

        INITIAL_PROJECTS[index] = updatedProject;
        
        await activityService.logActivity({
            text: `Project moved back to ${revertedStage}.`,
            projectId: project.id,
            projectName: project.name,
            clientId: project.clientId,
            type: 'milestone',
            iconType: 'milestone_reverted'
        });
        
        await notificationService.addNotification({
            id: `n-${Date.now()}`,
            title: "Project Status Reverted",
            desc: `Your project has been moved back one stage.`,
            time: "Just now",
            unread: true,
            userId: project.clientId,
            type: "update",
            link: `/client/projects/${project.id}`
        });
        
        return updatedProject;
    },

    addDeliverable: async (projectId: string, deliverable: any, authorName: string): Promise<Project | null> => {
        await simulateDelay();
        const index = INITIAL_PROJECTS.findIndex(p => p.id === projectId);
        if (index === -1) return null;

        const project = INITIAL_PROJECTS[index];
        const updatedProject = {
            ...project,
            deliverables: [...project.deliverables, deliverable]
        };
        const reviewNotif: ReviewNotification = {
            id: `rev-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
            projectId: project.id,
            projectName: project.name,
            type: 'deliverable',
            action: 'New deliverable uploaded',
            itemName: deliverable.name,
            itemVersion: deliverable.version,
            updatedBy: authorName,
            timestamp: new Date().toISOString(),
            status: 'Pending Review'
        };
        updatedProject.reviewNotifications = [...(updatedProject.reviewNotifications || []), reviewNotif];

        INITIAL_PROJECTS[index] = updatedProject;
        
        await activityService.logActivity({
            text: `${deliverable.version ? `Version ${deliverable.version} ` : ''}${deliverable.name} uploaded.`,
            projectId: project.id,
            projectName: project.name,
            clientId: project.clientId,
            type: 'deliverable',
            iconType: 'deliverable_uploaded'
        });
        
        return updatedProject;
    },

    updateDeliverable: async (projectId: string, deliverableId: string, updates: any, authorName: string): Promise<Project | null> => {
        await simulateDelay();
        const index = INITIAL_PROJECTS.findIndex(p => p.id === projectId);
        if (index === -1) return null;

        const project = INITIAL_PROJECTS[index];
        const updatedDeliverables = project.deliverables.map((d: any) => 
            d.id === deliverableId ? { ...d, ...updates } : d
        );

        const updatedProject = {
            ...project,
            deliverables: updatedDeliverables
        };
        const oldDeliv = project.deliverables.find((d: any) => d.id === deliverableId);
        
        const reviewNotif: ReviewNotification = {
            id: `rev-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
            projectId: project.id,
            projectName: project.name,
            type: 'deliverable',
            action: 'Deliverable updated',
            itemName: updates.name || oldDeliv?.name || "Unknown",
            itemVersion: updates.version || oldDeliv?.version,
            updatedBy: authorName,
            timestamp: new Date().toISOString(),
            status: 'Pending Review'
        };
        updatedProject.reviewNotifications = [...(updatedProject.reviewNotifications || []), reviewNotif];

        INITIAL_PROJECTS[index] = updatedProject;
        
        const updatedDeliverable = updatedDeliverables.find((d: any) => d.id === deliverableId);
        await activityService.logActivity({
            text: `${updatedDeliverable?.name || 'Deliverable'} was updated.`,
            projectId: project.id,
            projectName: project.name,
            clientId: project.clientId,
            type: 'deliverable',
            iconType: 'deliverable_updated'
        });
        return updatedProject;
    },

    deleteDeliverable: async (projectId: string, deliverableId: string, authorName: string): Promise<Project | null> => {
        await simulateDelay();
        const index = INITIAL_PROJECTS.findIndex(p => p.id === projectId);
        if (index === -1) return null;

        const project = INITIAL_PROJECTS[index];
        const updatedDeliverables = project.deliverables.filter((d: any) => d.id !== deliverableId);

        const updatedProject = {
            ...project,
            deliverables: updatedDeliverables
        };
        INITIAL_PROJECTS[index] = updatedProject;
        
        const deletedDeliverable = project.deliverables.find((d: any) => d.id === deliverableId);
        await activityService.logActivity({
            text: `${deletedDeliverable?.name || 'Deliverable'} was deleted.`,
            projectId: project.id,
            projectName: project.name,
            clientId: project.clientId,
            type: 'deliverable',
            iconType: 'deliverable_deleted'
        });
        return updatedProject;
    },

    updateProjectManager: async (projectId: string, newPmId: string, newPmName: string, adminName: string): Promise<Project | null> => {
        await simulateDelay();
        const index = INITIAL_PROJECTS.findIndex(p => p.id === projectId);
        if (index === -1) return null;

        const project = INITIAL_PROJECTS[index];
        const updatedProject = {
            ...project,
            pmId: newPmId,
            pmName: newPmName
        };
        INITIAL_PROJECTS[index] = updatedProject;

        // Notify Client
        await notificationService.addNotification({
            id: `n-${Date.now()}-client`,
            title: "Project Manager Updated",
            desc: `Your project is now managed by ${newPmName}. Updated by ${adminName}.`,
            time: "Just now",
            unread: true,
            userId: project.clientId,
            type: "update",
            link: `/client/projects/${project.id}`
        });

        // Notify new PM
        await notificationService.addNotification({
            id: `n-${Date.now()}-pm`,
            title: "Project Assigned",
            desc: `You have been assigned as the Project Manager for ${project.name} by ${adminName}.`,
            time: "Just now",
            unread: true,
            userId: newPmId,
            type: "update",
            link: `/staff/projects/${project.id}`
        });

        return updatedProject;
    },

    updateTimeline: async (projectId: string, startDate: string, endDate: string, adminName: string): Promise<Project | null> => {
        await simulateDelay();
        const index = INITIAL_PROJECTS.findIndex(p => p.id === projectId);
        if (index === -1) return null;

        const project = INITIAL_PROJECTS[index];
        const updatedProject = {
            ...project,
            startDate,
            endDate
        };
        INITIAL_PROJECTS[index] = updatedProject;

        // Notify Client
        await notificationService.addNotification({
            id: `n-${Date.now()}-client-time`,
            title: "Project Timeline Updated",
            desc: `The timeline for ${project.name} has been updated to ${startDate} - ${endDate} by ${adminName}.`,
            time: "Just now",
            unread: true,
            userId: project.clientId,
            type: "update",
            link: `/client/projects/${project.id}`
        });

        // Notify PM
        await notificationService.addNotification({
            id: `n-${Date.now()}-pm-time`,
            title: "Project Timeline Updated",
            desc: `The timeline for ${project.name} has been updated to ${startDate} - ${endDate} by ${adminName}.`,
            time: "Just now",
            unread: true,
            userId: project.pmId,
            type: "update",
            link: `/staff/projects/${project.id}`
        });

        return updatedProject;
    },

    getPendingReviews: async (clientId: string): Promise<ReviewNotification[]> => {
        await simulateDelay();
        const pending: ReviewNotification[] = [];
        INITIAL_PROJECTS.filter(p => p.clientId === clientId).forEach(p => {
            if (p.reviewNotifications) {
                pending.push(...p.reviewNotifications.filter(r => r.status === 'Pending Review'));
            }
        });
        return pending.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    },

    getReviewedHistory: async (clientId: string): Promise<ReviewNotification[]> => {
        await simulateDelay();
        const history: ReviewNotification[] = [];
        INITIAL_PROJECTS.filter(p => p.clientId === clientId).forEach(p => {
            if (p.reviewNotifications) {
                history.push(...p.reviewNotifications.filter(r => r.status === 'Reviewed'));
            }
        });
        return history.sort((a, b) => (b.reviewedAt ? new Date(b.reviewedAt).getTime() : 0) - (a.reviewedAt ? new Date(a.reviewedAt).getTime() : 0));
    },

    markAsReviewed: async (projectId: string, notificationId: string): Promise<void> => {
        await simulateDelay();
        const pIndex = INITIAL_PROJECTS.findIndex(p => p.id === projectId);
        if (pIndex !== -1) {
            const project = INITIAL_PROJECTS[pIndex];
            if (project.reviewNotifications) {
                const nIndex = project.reviewNotifications.findIndex(n => n.id === notificationId);
                if (nIndex !== -1) {
                    project.reviewNotifications[nIndex].status = 'Reviewed';
                    project.reviewNotifications[nIndex].reviewedAt = new Date().toISOString();
                }
            }
        }
    },

    // Group Management Methods
    getAllProjectGroups: async (user?: User): Promise<Project[]> => {
        await simulateDelay();
        if (user?.role === 'developer') {
            return INITIAL_PROJECTS.filter(p => p.developerIds.includes(user.id));
        }
        return [...INITIAL_PROJECTS];
    },

    getProjectGroupDetails: async (projectId: string, user?: User): Promise<Project | null> => {
        await simulateDelay();
        const project = INITIAL_PROJECTS.find(p => p.id === projectId);
        if (!project) return null;
        if (user?.role === 'developer' && !project.developerIds.includes(user.id)) {
            return null;
        }
        return project;
    },

    assignProjectManager: async (projectId: string, pmId: string, pmName: string): Promise<Project | null> => {
        await simulateDelay();
        const index = INITIAL_PROJECTS.findIndex(p => p.id === projectId);
        if (index !== -1) {
            INITIAL_PROJECTS[index] = { ...INITIAL_PROJECTS[index], pmId, pmName };
            return INITIAL_PROJECTS[index];
        }
        return null;
    },

    addTeamMember: async (projectId: string, memberId: string): Promise<Project | null> => {
        await simulateDelay();
        const index = INITIAL_PROJECTS.findIndex(p => p.id === projectId);
        if (index !== -1) {
            const project = INITIAL_PROJECTS[index];
            if (!project.developerIds.includes(memberId)) {
                INITIAL_PROJECTS[index] = { ...project, developerIds: [...project.developerIds, memberId] };
            }
            return INITIAL_PROJECTS[index];
        }
        return null;
    },

    removeTeamMember: async (projectId: string, memberId: string): Promise<Project | null> => {
        await simulateDelay();
        const index = INITIAL_PROJECTS.findIndex(p => p.id === projectId);
        if (index !== -1) {
            const project = INITIAL_PROJECTS[index];
            INITIAL_PROJECTS[index] = { 
                ...project, 
                developerIds: project.developerIds.filter(id => id !== memberId) 
            };
            return INITIAL_PROJECTS[index];
        }
        return null;
    },

    terminateProjectGroup: async (projectId: string): Promise<Project | null> => {
        await simulateDelay();
        const index = INITIAL_PROJECTS.findIndex(p => p.id === projectId);
        if (index !== -1) {
            INITIAL_PROJECTS[index] = { ...INITIAL_PROJECTS[index], teamStatus: 'Terminated' };
            return INITIAL_PROJECTS[index];
        }
        return null;
    },

    updateProjectStatus: async (projectId: string, newStatus: Project['status'], updatedBy: string): Promise<Project | null> => {
        await simulateDelay();
        const index = INITIAL_PROJECTS.findIndex(p => p.id === projectId);
        if (index !== -1) {
            const project = INITIAL_PROJECTS[index];
            INITIAL_PROJECTS[index] = { ...project, status: newStatus };
            
            await activityService.logActivity({
                text: `Project status updated to ${newStatus.replace('_', ' ')}.`,
                projectId: project.id,
                projectName: project.name,
                clientId: project.clientId,
                type: 'general',
                iconType: 'default'
            });
            
            return INITIAL_PROJECTS[index];
        }
        return null;
    }
};
