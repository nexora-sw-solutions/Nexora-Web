"use client";

import React, { Suspense } from 'react';
import { TicketsListView } from '@/pages-views/client/tickets/TicketsListView';

export default function ClientTicketsPage() {
    return (
        <Suspense fallback={
            <div className="min-h-[300px] flex items-center justify-center text-white/50">
                <div className="animate-pulse">Loading Support Desk...</div>
            </div>
        }>
            <TicketsListView />
        </Suspense>
    );
}
