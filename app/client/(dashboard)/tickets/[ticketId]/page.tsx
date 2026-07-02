"use client";

import React, { Suspense, use } from 'react';
import { CreateTicketView } from '@/pages-views/client/tickets/CreateTicketView';

export default function ClientEditTicketPage({ params }: { params: Promise<{ ticketId: string }> }) {
    const { ticketId } = use(params);

    return (
        <Suspense fallback={
            <div className="min-h-[300px] flex items-center justify-center text-white/50">
                <div className="animate-pulse">Loading Support Case Details...</div>
            </div>
        }>
            <CreateTicketView ticketId={ticketId} />
        </Suspense>
    );
}
