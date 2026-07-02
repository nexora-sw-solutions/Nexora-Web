"use client";

import React, { Suspense } from 'react';
import { CreateTicketView } from '@/pages-views/client/tickets/CreateTicketView';

export default function ClientCreateTicketPage() {
    return (
        <Suspense fallback={
            <div className="min-h-[300px] flex items-center justify-center text-white/50">
                <div className="animate-pulse">Loading Create Case Form...</div>
            </div>
        }>
            <CreateTicketView />
        </Suspense>
    );
}
