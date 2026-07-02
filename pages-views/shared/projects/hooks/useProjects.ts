import { useState, useEffect } from 'react';
import { Project } from '@/types';
import { projectService } from '@/services/projectService';
import { useAuth } from '@/context/AuthContext';

export const useProjects = () => {
    const { user } = useAuth();
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProjects = async () => {
            if (!user) return;
            setLoading(true);
            try {
                const data = await projectService.getProjects(user);
                setProjects(data);
            } catch (error) {
                console.error("Failed to fetch projects", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, [user]);

    return { projects, loading };
};
