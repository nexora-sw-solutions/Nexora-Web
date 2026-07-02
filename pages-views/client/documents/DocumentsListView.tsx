"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDocumentsProjects } from './hooks/useDocumentsProjects';
import { DocumentsProjectTable } from './components/DocumentsProjectTable';

export const DocumentsListView: React.FC = () => {
    const router = useRouter();
    const { projects, loading } = useDocumentsProjects();
    const [currentPage, setCurrentPage] = useState(1);
    const ITEMS_PER_PAGE = 10;

    const totalPages = Math.ceil(projects.length / ITEMS_PER_PAGE);
    const paginatedProjects = projects.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    const handlePageChange = (newPage: number) => {
        if (newPage >= 1 && newPage <= totalPages) setCurrentPage(newPage);
    };

    const handleProjectClick = (projectId: string) => {
        router.push(`/client/documents/${projectId}`);
    };

    return (
        <div className="space-y-6 text-left">
            <div>
                <h1 className="text-3xl font-black text-white light:text-black tracking-tight">Document Vault</h1>
                <p className="text-sm text-white/50 light:text-black/50 mt-1">
                    Select a project to access its signed contracts, specifications, and uploaded documents.
                </p>
            </div>

            {loading ? (
                <div className="min-h-[400px] flex items-center justify-center text-white/50">
                    <div className="animate-pulse">Loading projects...</div>
                </div>
            ) : (
                <DocumentsProjectTable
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
