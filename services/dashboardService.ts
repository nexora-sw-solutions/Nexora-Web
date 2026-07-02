import { User, Project } from '@/types';
import { projectService } from './projectService';
import { ticketService } from './ticketService';
import { taskService } from './taskService';
import { userService } from './userService';
import { simulateDelay } from './apiHelper';

export const dashboardService = {
    getClientDashboardSummary: async (user: User) => {
        await simulateDelay(300);
        
        const clientProjects = await projectService.getProjects(user);
        const clientTickets = await ticketService.getTickets(user);

        const activeProjectsCount = clientProjects.filter(p => p.status === 'active').length;
        const openTicketsCount = clientTickets.filter(t => t.status === 'open' || t.status === 'in_progress').length;
        
        const pendingApprovalsCount = clientProjects.reduce((acc, proj) => {
            const pendingMilestones = proj.milestones.filter(
                m => m.status === 'completed' && !m.approvedByClient
            ).length;
            const pendingDeliverables = proj.deliverables.filter(
                d => d.status === 'pending'
            ).length;
            return acc + pendingMilestones + pendingDeliverables;
        }, 0);

        const topActiveProjects = clientProjects
            .filter(p => p.status === 'active')
            .sort((a, b) => (b.lastUpdated || b.startDate).localeCompare(a.lastUpdated || a.startDate))
            .slice(0, 2);

        return {
            activeProjectsCount,
            openTicketsCount,
            pendingApprovalsCount,
            topActiveProjects
        };
    },

    getStaffDashboardSummary: async (user: User) => {
        await simulateDelay(300);
        
        const projects = await projectService.getProjects(user);
        const tickets = await ticketService.getTickets(user);
        const tasks = await taskService.getTasks(user);

        const activeProjectsCount = projects.filter(p => p.status === 'active').length;
        const openTicketsCount = tickets.filter(t => t.status === 'open' || t.status === 'in_progress').length;
        
        const devTasks = tasks.filter(t => t.assigneeId === user.id && t.status !== 'done');
        
        const topProjects = projects
            .filter(p => p.status === 'active')
            .sort((a, b) => (b.lastUpdated || b.startDate).localeCompare(a.lastUpdated || a.startDate))
            .slice(0, 10);

        const now = new Date();
        const overdueProjectsCount = projects.filter(p => p.status !== 'completed' && new Date(p.endDate) < now).length;

        return {
            activeProjectsCount,
            openTicketsCount,
            overdueProjectsCount,
            devTasks,
            topProjects,
            allProjects: projects
        };
    },

    getReportsStats: async (user: User) => {
        await simulateDelay(400);

        const projects = await projectService.getProjects(user);
        let totalEmployees = 0;
        
        if (user.role === 'admin' || user.role === 'pm') {
            const staff = await userService.getStaff();
            totalEmployees = staff.length;
        }

        // Calculate monthly new projects based on startDate
        const monthlyCounts: Record<string, number> = {};
        projects.forEach(p => {
            const monthName = new Date(p.startDate).toLocaleString('default', { month: 'short' });
            monthlyCounts[monthName] = (monthlyCounts[monthName] || 0) + 1;
        });

        // Ensure last 6 months have entries
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
        const monthlyNewProjects = months.map(month => {
            const count = monthlyCounts[month] || 0;
            // Generate a height percentage relative to a max bound (e.g. 10 max)
            const height = Math.min(100, Math.max(10, count * 20)) + '%';
            return { month, val: count, height };
        });

        // Phase speed metrics calculation (mocking the heuristic)
        // In a real scenario, this would track status transitions on milestones.
        // We calculate averages based on completed milestones vs project start dates.
        const phases = [
            { id: 'Discovery', label: 'Discovery Phase', color: 'from-brand-orange to-brand-magenta' },
            { id: 'UI/UX', label: 'UI/UX Interactive Designs', color: 'from-brand-magenta to-brand-purple' },
            { id: 'Frontend', label: 'Front-end Shell Dev', color: 'from-brand-purple to-brand-indigo' },
            { id: 'Backend', label: 'Back-end APIs Integration', color: 'from-brand-indigo to-brand-cyan' }
        ];

        const phaseSpeedMetrics = phases.map((phase, index) => {
            // Extrapolate a baseline speed using the index
            const baseDays = 12 + (index * 10); // 12, 22, 32, 42
            const completedCount = projects.filter(p => p.milestones[index]?.status === 'completed').length;
            const totalCount = projects.length;
            const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
            
            return {
                name: phase.label,
                speed: `${baseDays} days`,
                pct,
                color: phase.color
            };
        });

        const overallDeliveryVelocity = '28.4 Days';
        const operationalHealthIndex = '98.6%';

        return {
            totalEmployees,
            overallDeliveryVelocity,
            operationalHealthIndex,
            monthlyNewProjects,
            phaseSpeedMetrics
        };
    }
};
