import { INITIAL_TICKETS } from './mockData';
import { Ticket, User } from '@/types';
import { simulateDelay, getClientIdForUser } from './apiHelper';
import { projectService } from './projectService';

export const ticketService = {
    getTickets: async (user?: User | null): Promise<Ticket[]> => {
        await simulateDelay();
        if (!user) return [];

        if (user.role === 'admin') {
            return [...INITIAL_TICKETS];
        }
        if (user.role === 'client') {
            const clientId = getClientIdForUser(user);
            return INITIAL_TICKETS.filter(t => t.clientId === clientId);
        }
        if (user.role === 'pm') {
            // PMs see tickets for all projects they manage, matched by clientId of those projects
            const myProjects = await projectService.getProjects(user);
            const myProjectIds = new Set(myProjects.map(p => p.id));
            return INITIAL_TICKETS.filter(t => 
                // Match by explicit projectId if available, otherwise fall back to clientId
                t.projectId ? myProjectIds.has(t.projectId) : myProjects.some(p => p.clientId === t.clientId)
            );
        }
        if (user.role === 'developer') {
            // Developers are strictly scoped to tickets belonging to their assigned projects only
            const devProjects = await projectService.getProjects(user);
            const devProjectIds = new Set(devProjects.map(p => p.id));
            return INITIAL_TICKETS.filter(t => t.projectId ? devProjectIds.has(t.projectId) : false);
        }

        return [];
    },

    getTicketById: async (id: string, user?: User | null): Promise<Ticket | undefined> => {
        await simulateDelay(300);
        const tickets = await ticketService.getTickets(user);
        return tickets.find(t => t.id === id);
    },

    addTicket: async (ticket: Ticket): Promise<Ticket> => {
        await simulateDelay();
        INITIAL_TICKETS.unshift(ticket);
        return ticket;
    },

    updateTicket: async (id: string, updatedFields: Partial<Ticket>): Promise<Ticket | null> => {
        await simulateDelay(300);
        const index = INITIAL_TICKETS.findIndex(t => t.id === id);
        if (index === -1) return null;

        INITIAL_TICKETS[index] = {
            ...INITIAL_TICKETS[index],
            ...updatedFields,
            updatedAt: new Date().toISOString()
        };
        return INITIAL_TICKETS[index];
    },

    deleteTicket: async (id: string): Promise<boolean> => {
        await simulateDelay();
        const index = INITIAL_TICKETS.findIndex(t => t.id === id);
        if (index !== -1) {
            INITIAL_TICKETS.splice(index, 1);
            return true;
        }
        return false;
    }
};
