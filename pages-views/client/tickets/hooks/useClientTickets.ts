import { useState, useEffect, useCallback } from 'react';
import { Ticket } from '@/types';
import { ticketService } from '@/services/ticketService';
import { useAuth } from '@/context/AuthContext';

let messageIdCounter = 1000;

export const useClientTickets = () => {
    const { user } = useAuth();
    const [tickets, setTickets] = useState<Ticket[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchTickets = useCallback(async () => {
        if (!user) return;
        setLoading(true);
        const data = await ticketService.getTickets(user);
        setTickets(data);
        setLoading(false);
    }, [user]);

    useEffect(() => {
        fetchTickets();
    }, [fetchTickets]);

    const getTicket = useCallback(async (id: string) => {
        return await ticketService.getTicketById(id, user);
    }, [user]);

    const createTicket = useCallback(async (ticketData: {
        title: string;
        category: 'bug' | 'feature' | 'support';
        priority: 'high' | 'medium' | 'low';
        description: string;
    }) => {
        if (!user) return null;
        
        const newTicket: Ticket = {
            id: `tkt-${100 + tickets.length + 1}`,
            clientId: user.company ? 'cli-acme' : 'cli-acme', // simplifcation for mock data
            clientName: user.company || 'Acme Corporation',
            title: ticketData.title,
            description: ticketData.description,
            category: ticketData.category,
            priority: ticketData.priority,
            status: 'open',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            messages: [
                {
                    id: `msg-${messageIdCounter++}`,
                    senderId: user.id,
                    senderName: user.name,
                    senderRole: user.role === 'client' ? 'client' : 'staff',
                    content: ticketData.description,
                    timestamp: new Date().toISOString()
                }
            ]
        };

        const added = await ticketService.addTicket(newTicket);
        setTickets(prev => [added, ...prev]);
        return added;
    }, [tickets.length, user]);

    const editTicket = useCallback(async (id: string, ticketData: {
        title: string;
        category: 'bug' | 'feature' | 'support';
        priority: 'high' | 'medium' | 'low';
        description: string;
    }) => {
        await ticketService.updateTicket(id, ticketData);
        await fetchTickets();
    }, [fetchTickets]);

    const removeTicket = useCallback(async (id: string) => {
        await ticketService.deleteTicket(id);
        await fetchTickets();
    }, [fetchTickets]);

    return { tickets, loading, getTicket, createTicket, editTicket, removeTicket };
};
