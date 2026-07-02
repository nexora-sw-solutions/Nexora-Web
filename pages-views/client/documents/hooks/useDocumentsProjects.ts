import { useState, useEffect } from 'react';
import { Project } from '@/types';
import { projectService } from '@/services/projectService';
import { documentService } from '@/services/documentService';
import { useAuth } from '@/context/AuthContext';

export interface DocumentsProjectRow extends Project {
    documentCount: number;
    lastDocumentUpload: string | null;
}

export const useDocumentsProjects = () => {
    const { user } = useAuth();
    const [projects, setProjects] = useState<DocumentsProjectRow[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProjects = async () => {
            if (!user) return;
            setLoading(true);
            try {
                const clientProjects = await projectService.getProjects(user);
                
                // For each project, fetch documents to compute counts. 
                // Since this is mock, we fetch all user documents once to optimize.
                const allUserDocs = await documentService.getDocuments(user);

                const enriched: DocumentsProjectRow[] = clientProjects.map(project => {
                    const projectDocs = allUserDocs.filter(d => d.projectId === project.id);
                    const sorted = [...projectDocs].sort(
                        (a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
                    );
                    return {
                        ...project,
                        documentCount: projectDocs.length,
                        lastDocumentUpload: sorted[0]?.uploadedAt ?? null
                    };
                });

                setProjects(enriched);
            } catch (error) {
                console.error('Failed to fetch projects for documents', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, [user]);

    return { projects, loading };
};
