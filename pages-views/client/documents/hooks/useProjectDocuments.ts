import { useState, useEffect, useMemo } from 'react';
import { Document } from '@/types';
import { documentService } from '@/services/documentService';
import { userService } from '@/services/userService';
import { useAuth } from '@/context/AuthContext';

export const useProjectDocuments = (projectId: string | null) => {
    const { user } = useAuth();
    const [documents, setDocuments] = useState<Document[]>([]);
    const [staffNamesSet, setStaffNamesSet] = useState<Set<string>>(new Set());
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStaffNames = async () => {
            const staff = await userService.getStaff();
            setStaffNamesSet(new Set(staff.map(s => s.name)));
        };
        fetchStaffNames();
    }, []);

    useEffect(() => {
        if (!projectId || !user) {
            setDocuments([]);
            setLoading(false);
            return;
        }

        const fetchDocuments = async () => {
            setLoading(true);
            try {
                const data = await documentService.getDocumentsByProject(projectId, user);
                setDocuments(data);
            } catch (error) {
                console.error('Failed to fetch project documents', error);
            } finally {
                setLoading(false);
            }
        };

        fetchDocuments();
    }, [projectId, user]);

    const addDocument = async (doc: Document) => {
        const newDoc = await documentService.addDocument(doc);
        setDocuments(prev => [newDoc, ...prev]);
    };

    const updateDocument = (id: string, updatedFields: Partial<Document>) => {
        // Mock optimization: ideally this would go to service layer too
        setDocuments(prev => prev.map(doc => doc.id === id ? { ...doc, ...updatedFields } : doc));
    };

    const deleteDocument = async (id: string) => {
        await documentService.deleteDocument(id);
        setDocuments(prev => prev.filter(doc => doc.id !== id));
    };

    const { clientDocuments, staffDocuments } = useMemo(() => {
        const clientDocs: Document[] = [];
        const staffDocs: Document[] = [];

        documents.forEach(doc => {
            if (staffNamesSet.has(doc.uploadedBy)) {
                staffDocs.push(doc);
            } else {
                clientDocs.push(doc);
            }
        });

        return { clientDocuments: clientDocs, staffDocuments: staffDocs };
    }, [documents, staffNamesSet]);

    return { 
        documents, 
        clientDocuments, 
        staffDocuments, 
        loading, 
        addDocument, 
        updateDocument, 
        deleteDocument 
    };
};
