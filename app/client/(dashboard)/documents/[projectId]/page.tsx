"use client";

import React, { Suspense, use } from 'react';
import { ProjectDocumentsView } from '@/pages-views/client/documents/ProjectDocumentsView';

export default function ProjectDocumentsPage({ params }: { params: Promise<{ projectId: string }> }) {
    const { projectId } = use(params);

    return (
        <Suspense fallback={
            <div className="min-h-[400px] flex items-center justify-center text-white/50">
                <div className="animate-pulse">Loading Project Documents...</div>
            </div>
        }>
            <ProjectDocumentsView projectId={projectId} />
        </Suspense>
    );
}
