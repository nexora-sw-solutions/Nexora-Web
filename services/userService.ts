import { User } from '@/types';
import { MOCK_STAFF, MOCK_CLIENT_COMPANIES } from './mockData';
import { simulateDelay } from './apiHelper';

let nextUserId = 1000;
let nextClientId = 2000;

export const userService = {
    getStaff: async (): Promise<User[]> => {
        await simulateDelay(300);
        return [...MOCK_STAFF];
    },
    getClients: async () => {
        await simulateDelay(300);
        return [...MOCK_CLIENT_COMPANIES];
    },
    getClientById: async (id: string) => {
        // Simulates GET /clients/{id}
        await simulateDelay(200);
        return MOCK_CLIENT_COMPANIES.find(c => c.id === id) ?? null;
    },
    addUser: async (user: User): Promise<User> => {
        await simulateDelay(300);
        const newUser = { ...user, id: `usr-${nextUserId++}` };
        MOCK_STAFF.push(newUser);
        return newUser;
    },
    updateUser: async (id: string, data: Partial<User>): Promise<User> => {
        await simulateDelay(400);
        const index = MOCK_STAFF.findIndex(u => u.id === id);
        if (index === -1) throw new Error(`User ${id} not found`);
        MOCK_STAFF[index] = { ...MOCK_STAFF[index], ...data };
        return { ...MOCK_STAFF[index] };
    },
    addClient: async (client: any): Promise<any> => {
        await simulateDelay(300);
        const newClient = { ...client, id: `cli-new-${nextClientId++}` };
        MOCK_CLIENT_COMPANIES.push(newClient);
        return newClient;
    },
    updateClient: async (id: string, data: Partial<{ name: string; contact: string; email: string; phone: string; status: string }>): Promise<any> => {
        // Simulates PUT /clients/{id}
        await simulateDelay(400);
        const index = MOCK_CLIENT_COMPANIES.findIndex(c => c.id === id);
        if (index === -1) throw new Error(`Client ${id} not found`);
        MOCK_CLIENT_COMPANIES[index] = { ...MOCK_CLIENT_COMPANIES[index], ...data };
        return { ...MOCK_CLIENT_COMPANIES[index] };
    },
    deleteClient: async (id: string): Promise<void> => {
        // Simulates DELETE /clients/{id}
        await simulateDelay(400);
        const index = MOCK_CLIENT_COMPANIES.findIndex(c => c.id === id);
        if (index !== -1) MOCK_CLIENT_COMPANIES.splice(index, 1);
    },
    sendClientCredentials: async (clientId: string): Promise<void> => {
        // Simulate API latency for an email delivery service
        await simulateDelay(600);
        // In a real implementation, this would trigger an email dispatch containing:
        // - Company Name
        // - Username (Email Address)
        // - Temporary Password
        // - Login Link
    }
};
