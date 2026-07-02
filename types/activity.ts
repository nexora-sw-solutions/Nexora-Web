export interface ProjectActivity {
    id: string;
    text: string;
    timestamp: string; // ISO format string
    projectId: string;
    projectName: string;
    clientId: string;
    type: 'milestone' | 'deliverable' | 'ticket' | 'task' | 'general';
    iconType: 'milestone_added' | 'milestone_updated' | 'milestone_completed' | 'milestone_removed' | 'milestone_progressed' | 'milestone_reverted' | 'deliverable_uploaded' | 'deliverable_updated' | 'deliverable_deleted' | 'default';
}
