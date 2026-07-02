"use client";

import React, { Suspense } from 'react';
import { DocumentsListView } from '@/pages-views/client/documents/DocumentsListView';

export default function ClientDocumentsPage() {
    return (
        <Suspense fallback={
            <div className="min-h-[400px] flex items-center justify-center text-white/50">
                <div className="animate-pulse">Loading Document Vault...</div>
            </div>
        }>
            <DocumentsListView />
        </Suspense>
    );
}
