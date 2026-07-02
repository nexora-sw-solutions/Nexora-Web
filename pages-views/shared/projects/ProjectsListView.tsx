"use client";

import React, { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useProjects } from './hooks/useProjects';
import { ProjectTable } from './components/ProjectTable';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/shared/Button';
import { PlusCircle } from 'lucide-react';

export const ProjectsListView: React.FC = () => {
    const router = useRouter();
    const pathname = usePathname();
    const { user } = useAuth();
    const { projects, loading } = useProjects();
    
    const [activeTab, setActiveTab] = useState<'Active' | 'Delayed' | 'Completed'>('Active');
    const [currentPage, setCurrentPage] = useState(1);
    const ITEMS_PER_PAGE = 10;
    
    const filteredProjects = projects.filter(p => {
        if (activeTab === 'Active') return p.status === 'active';
        if (activeTab === 'Delayed') return p.status === 'delayed';
        if (activeTab === 'Completed') return p.status === 'completed';
        return true;
    });
    
    const totalPages = Math.ceil(filteredProjects.length / ITEMS_PER_PAGE);
    const paginatedProjects = filteredProjects.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

    const handlePageChange = (newPage: number) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage);
        }
    };

    const handleProjectClick = (projectId: string) => {
        if (pathname.includes('/staff')) {
            router.push(`/staff/projects/${projectId}`);
        } else {
            router.push(`/client/projects/${projectId}`);
        }
    };

    return (
        <div className="space-y-6 text-left">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-white light:text-black tracking-tight">Projects & Deliverables</h1>
                    <p className="text-sm text-white/50 light:text-black/50 mt-1">Monitor project health, review deliverables, and approve milestones.</p>
                </div>
                {user?.role === 'admin' && pathname.includes('/staff') && (
                    <Button onClick={() => router.push('/staff/projects/new')} className="flex items-center gap-2">
                        <PlusCircle size={14} />
                        Add Project
                    </Button>
                )}
            </div>

            <div className="flex items-center gap-6 border-b border-white/10 light:border-black/10">
                {(['Active', 'Delayed', 'Completed'] as const).map(tab => (
                    <button
                        key={tab}
                        onClick={() => { setActiveTab(tab); setCurrentPage(1); }}
                        className={`pb-3 text-sm font-bold border-b-2 transition-colors ${
                            activeTab === tab 
                                ? 'border-brand-purple text-brand-purple' 
                                : 'border-transparent text-white/50 hover:text-white light:text-black/50 light:hover:text-black'
                        }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {loading ? (
                <div className="min-h-[400px] flex items-center justify-center text-white/50">
                    <div className="animate-pulse">Loading Projects...</div>
                </div>
            ) : (
                <ProjectTable 
                    projects={paginatedProjects}
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                    onProjectClick={handleProjectClick}
                />
            )}
        </div>
    );
};
