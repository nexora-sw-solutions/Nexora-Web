"use client";

import React, { Suspense } from 'react';
import { ProjectsListView } from '@/pages-views/shared/projects/ProjectsListView';

export default function ClientProjectsPage() {
    return (
        <Suspense fallback={
            <div className="min-h-[400px] flex items-center justify-center text-white/50">
                <div className="animate-pulse">Loading Projects...</div>
            </div>
        }>
            <ProjectsListView />
        </Suspense>
    );
}
