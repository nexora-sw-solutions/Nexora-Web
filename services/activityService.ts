import { ProjectActivity, User } from '@/types';
import { INITIAL_ACTIVITIES } from './mockData';
import { simulateDelay, getClientIdForUser } from './apiHelper';

export const activityService = {
    getActivities: async (user?: User | null): Promise<ProjectActivity[]> => {
        await simulateDelay(200);
        if (!user) return [];

        let activities = [...INITIAL_ACTIVITIES];

        // Filter based on role
        if (user.role === 'client') {
            const clientId = getClientIdForUser(user);
            activities = activities.filter(a => a.clientId === clientId);
        }
        
        // Sort newest first
        return activities.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    },

    logActivity: async (activity: Omit<ProjectActivity, 'id' | 'timestamp'>): Promise<ProjectActivity> => {
        const newActivity: ProjectActivity = {
            ...activity,
            id: `act-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
            timestamp: new Date().toISOString()
        };
        
        // Add to the front of the list for mock data purposes
        INITIAL_ACTIVITIES.unshift(newActivity);
        
        return newActivity;
    }
};
