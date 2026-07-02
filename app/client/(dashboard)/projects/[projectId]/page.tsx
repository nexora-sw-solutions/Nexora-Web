"use client";

import React, { Suspense, use } from 'react';
import { ProjectDetailsView } from '@/pages-views/shared/projects/ProjectDetailsView';

export default function ClientProjectDetailsPage({ params }: { params: Promise<{ projectId: string }> }) {
    const { projectId } = use(params);

    return (
        <Suspense fallback={
            <div className="min-h-[400px] flex items-center justify-center text-white/50">
                <div className="animate-pulse">Loading Project Details...</div>
            </div>
        }>
            <ProjectDetailsView projectId={projectId} />
        </Suspense>
    );
}
