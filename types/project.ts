export interface ReviewNotification {
    id: string;
    projectId: string;
    projectName: string;
    type: 'milestone' | 'deliverable';
    action: string;
    itemName: string;
    itemVersion?: string;
    updatedBy: string;
    timestamp: string;
    status: 'Pending Review' | 'Reviewed';
    reviewedAt?: string;
}

export interface Milestone {
    id: string;
    name: string;
    dueDate: string;
    status: 'pending' | 'in_progress' | 'completed';
    approvedByClient: boolean;
    approvedAt?: string;
    completedAt?: string;
    notes?: string;
}

export interface Deliverable {
    id: string;
    name: string;
    fileUrl?: string;
    fileType: string;
    fileSize: string;
    uploadedAt: string;
    status: 'pending' | 'approved' | 'revision_requested';
    revisionNotes?: string;
    version?: string;
    uploadedBy?: string;
}

export interface Project {
    id: string;
    name: string;
    clientId: string;
    clientName: string;
    description: string;
    status: 'active' | 'completed' | 'delayed';
    completionPercentage?: number;
    teamStatus?: 'Active' | 'Terminated';
    budget?: string;
    startDate: string;
    endDate: string;
    pmId: string;
    pmName: string;
    developerIds: string[];
    milestones: Milestone[];
    deliverables: Deliverable[];
    reviewNotifications?: ReviewNotification[];
    lastUpdated?: string;
}
