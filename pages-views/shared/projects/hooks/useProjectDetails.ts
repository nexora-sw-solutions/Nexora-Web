import { useState, useEffect } from 'react';
import { Project } from '@/types';
import { projectService } from '@/services/projectService';
import { useAuth } from '@/context/AuthContext';

export const useProjectDetails = (projectId: string | null) => {
    const { user } = useAuth();
    const [project, setProject] = useState<Project | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!projectId || !user) {
            setProject(null);
            setLoading(false);
            return;
        }

        const fetchProjectDetails = async () => {
            setLoading(true);
            try {
                const data = await projectService.getProjectById(projectId, user);
                setProject(data || null);
            } catch (error) {
                console.error("Failed to fetch project details", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProjectDetails();
    }, [projectId, user]);

    return { project, loading, setProject };
};
