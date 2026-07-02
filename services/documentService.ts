import { Document, User } from '@/types';
import { INITIAL_DOCUMENTS } from './mockData';
import { simulateDelay, getClientIdForUser } from './apiHelper';
import { projectService } from './projectService';

export const documentService = {
    getDocuments: async (user?: User | null): Promise<Document[]> => {
        await simulateDelay();
        if (!user) return [];

        if (user.role === 'admin') {
            return [...INITIAL_DOCUMENTS];
        }

        const myProjects = await projectService.getProjects(user);
        const myProjectIds = new Set(myProjects.map(p => p.id));
        
        return INITIAL_DOCUMENTS.filter(d => d.projectId && myProjectIds.has(d.projectId));
    },

    getDocumentsByProject: async (projectId: string, user?: User | null): Promise<Document[]> => {
        const allDocs = await documentService.getDocuments(user);
        return allDocs.filter(d => d.projectId === projectId);
    },

    addDocument: async (document: Document): Promise<Document> => {
        await simulateDelay();
        INITIAL_DOCUMENTS.unshift(document);
        return document;
    },
    
    deleteDocument: async (id: string): Promise<boolean> => {
        await simulateDelay(300);
        const index = INITIAL_DOCUMENTS.findIndex(d => d.id === id);
        if (index !== -1) {
            INITIAL_DOCUMENTS.splice(index, 1);
            return true;
        }
        return false;
    }
};
