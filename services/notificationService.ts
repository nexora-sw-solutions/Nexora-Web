import { Notification, User } from '@/types';
import { INITIAL_NOTIFICATIONS } from './mockData';
import { simulateDelay } from './apiHelper';

export const notificationService = {
    getNotifications: async (user?: User | null): Promise<Notification[]> => {
        await simulateDelay(200);
        if (!user) return [];
        return INITIAL_NOTIFICATIONS.filter(n => !n.userId || n.userId === user.id);
    },

    markAsRead: async (notificationId: string): Promise<void> => {
        await simulateDelay(200);
        const index = INITIAL_NOTIFICATIONS.findIndex(n => n.id === notificationId);
        if (index !== -1) {
            INITIAL_NOTIFICATIONS[index].unread = false;
        }
    },

    markAllAsRead: async (userId: string): Promise<void> => {
        await simulateDelay(200);
        INITIAL_NOTIFICATIONS.forEach(n => {
            if (!n.userId || n.userId === userId) {
                n.unread = false;
            }
        });
    },

    addNotification: async (notification: Notification): Promise<void> => {
        await simulateDelay(200);
        INITIAL_NOTIFICATIONS.unshift(notification);
    }
};
