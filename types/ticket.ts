export interface TicketMessage {
    id: string;
    senderId: string;
    senderName: string;
    senderRole: 'client' | 'staff';
    content: string;
    timestamp: string;
}

export interface Ticket {
    id: string;
    clientId: string;
    clientName: string;
    projectId?: string;   // links ticket to a specific project for RBAC scoping
    projectName?: string;
    title: string;
    description: string;
    category: 'bug' | 'feature' | 'support';
    priority: 'high' | 'medium' | 'low';
    status: 'open' | 'in_progress' | 'resolved';
    createdAt: string;
    updatedAt: string;
    messages: TicketMessage[];
}
