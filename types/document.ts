export interface Document {
    id: string;
    name: string;
    category: 'contract' | 'requirement' | 'design' | 'manual';
    fileUrl: string;
    fileSize: string;
    fileType: string;
    uploadedBy: string;
    uploadedAt: string;
    version: string;
    projectId?: string; // Links document to a specific project
}
