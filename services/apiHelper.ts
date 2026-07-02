import { User } from '@/types';
import { MOCK_CLIENT_COMPANIES } from './mockData';

export const simulateDelay = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms));

export const getClientIdForUser = (user?: User | null): string | undefined => {
    if (!user) return undefined;
    if (user.role === 'client') {
        if (user.company) {
            const client = MOCK_CLIENT_COMPANIES.find(c => c.name === user.company);
            if (client) return client.id;
        }
        return 'cli-acme';
    }
    return undefined;
};
