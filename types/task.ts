export interface Task {
    id: string;
    projectId: string;
    projectName: string;
    title: string;
    description: string;
    status: 'todo' | 'in_progress' | 'review' | 'done';
    priority: 'high' | 'medium' | 'low';
    assigneeId: string;
    assigneeName: string;
    dueDate: string;
    createdAt: string;
}
