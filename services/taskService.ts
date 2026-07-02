import { Task, User } from '@/types';
import { INITIAL_TASKS } from './mockData';
import { simulateDelay } from './apiHelper';
import { projectService } from './projectService';

export const taskService = {
    getTasks: async (user?: User | null): Promise<Task[]> => {
        await simulateDelay();
        if (!user) return [];

        if (user.role === 'admin') {
            return [...INITIAL_TASKS];
        }
        if (user.role === 'pm') {
            // A PM sees tasks for projects they manage
            const pmProjects = await projectService.getProjects(user);
            const pmProjectIds = new Set(pmProjects.map(p => p.id));
            return INITIAL_TASKS.filter(t => pmProjectIds.has(t.projectId));
        }
        if (user.role === 'developer') {
            // A developer sees all tasks for projects they are assigned to
            const devProjects = await projectService.getProjects(user);
            const devProjectIds = new Set(devProjects.map(p => p.id));
            return INITIAL_TASKS.filter(t => devProjectIds.has(t.projectId));
        }
        if (user.role === 'client') {
            return []; // Clients typically don't see raw tasks in this app based on mock data logic
        }
        
        return [];
    },

    addTask: async (task: Task): Promise<Task> => {
        await simulateDelay();
        INITIAL_TASKS.push(task);
        return task;
    },

    updateTask: async (id: string, updatedFields: Partial<Task>): Promise<Task | null> => {
        await simulateDelay(300);
        const index = INITIAL_TASKS.findIndex(t => t.id === id);
        if (index === -1) return null;
        
        INITIAL_TASKS[index] = { ...INITIAL_TASKS[index], ...updatedFields };
        return INITIAL_TASKS[index];
    },

    deleteTask: async (id: string): Promise<boolean> => {
        await simulateDelay(300);
        const index = INITIAL_TASKS.findIndex(t => t.id === id);
        if (index !== -1) {
            INITIAL_TASKS.splice(index, 1);
            return true;
        }
        return false;
    }
};
