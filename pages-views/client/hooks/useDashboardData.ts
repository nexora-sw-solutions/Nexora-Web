import { useState, useEffect } from 'react';
import { Project, ProjectActivity } from '@/types';
import { dashboardService } from '@/services/dashboardService';
import { activityService } from '@/services/activityService';
import { useAuth } from '@/context/AuthContext';

interface DashboardData {
    activeProjectsCount: number;
    openTicketsCount: number;
    pendingApprovalsCount: number;
    topActiveProjects: Project[];
    activities: ProjectActivity[];
    loading: boolean;
}

export const useDashboardData = (): DashboardData => {
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);
    const [activeProjectsCount, setActiveProjectsCount] = useState(0);
    const [openTicketsCount, setOpenTicketsCount] = useState(0);
    const [pendingApprovalsCount, setPendingApprovalsCount] = useState(0);
    const [topActiveProjects, setTopActiveProjects] = useState<Project[]>([]);
    const [activities, setActivities] = useState<ProjectActivity[]>([]);

    useEffect(() => {
        const fetchDashboardData = async () => {
            if (!user) return;
            setLoading(true);
            try {
                const data = await dashboardService.getClientDashboardSummary(user);
                setActiveProjectsCount(data.activeProjectsCount);
                setOpenTicketsCount(data.openTicketsCount);
                setPendingApprovalsCount(data.pendingApprovalsCount);
                setTopActiveProjects(data.topActiveProjects);
                
                const clientActivities = await activityService.getActivities(user);
                setActivities(clientActivities);
            } catch (error) {
                console.error('Failed to fetch dashboard data', error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, [user]);

    return {
        activeProjectsCount,
        openTicketsCount,
        pendingApprovalsCount,
        topActiveProjects,
        activities,
        loading
    };
};
