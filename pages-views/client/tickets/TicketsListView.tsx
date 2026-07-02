"use client";

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useClientTickets } from './hooks/useClientTickets';
import { Card } from '@/components/shared/Card';
import { Table } from '@/components/shared/Table';
import { Button } from '@/components/shared/Button';
import { Ticket } from '@/types';
import { PlusCircle, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const TicketsListView: React.FC = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { tickets, loading } = useClientTickets();
    const [currentPage, setCurrentPage] = useState(1);
    const ITEMS_PER_PAGE = 10;

    const showSuccessOpened = searchParams.get('success') === 'opened';
    const showSuccessUpdated = searchParams.get('success') === 'updated';
    const showSuccessDeleted = searchParams.get('success') === 'deleted';

    const totalPages = Math.ceil(tickets.length / ITEMS_PER_PAGE);
    const paginatedTickets = tickets.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    const getPriorityBadge = (prio: Ticket['priority']) => {
        const colors = {
            high: 'bg-red-500/10 text-red-400 border border-red-500/20',
            medium: 'bg-brand-orange/10 text-brand-orange border border-brand-orange/20',
            low: 'bg-brand-purple/10 text-brand-purple border border-brand-purple/20'
        };
        return (
            <span className={`inline-flex px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider ${colors[prio]}`}>
                {prio}
            </span>
        );
    };

    const getStatusBadge = (status: Ticket['status']) => {
        const colors = {
            open: 'bg-white/5 text-white/50 border border-white/10 light:bg-black/5 light:text-black/50 light:border-black/5',
            in_progress: 'bg-brand-magenta/10 text-brand-magenta border border-brand-magenta/20 animate-pulse',
            resolved: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
        };
        return (
            <span className={`inline-flex px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider ${colors[status]}`}>
                {status.replace('_', ' ')}
            </span>
        );
    };

    const handleRowClick = (ticket: Ticket) => {
        router.push(`/client/tickets/${ticket.id}`);
    };

    const handlePageChange = (newPage: number) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage);
        }
    };

    const columns = [
        {
            header: 'ID',
            key: 'id',
            render: (t: Ticket) => <span className="font-bold text-xs text-white/40 light:text-black/40">#{t.id}</span>
        },
        {
            header: 'Subject & Description',
            key: 'title',
            render: (t: Ticket) => (
                <div className="text-left min-w-[200px]">
                    <p className="font-bold text-sm text-white light:text-black hover:text-brand-purple transition-colors cursor-pointer">{t.title}</p>
                    <p className="text-xs text-white/40 light:text-black/40 mt-1 line-clamp-1">{t.description}</p>
                </div>
            )
        },
        {
            header: 'Category',
            key: 'category',
            render: (t: Ticket) => (
                <span className="text-xs font-bold text-white/60 light:text-black/60 capitalize">
                    {t.category}
                </span>
            )
        },
        {
            header: 'Priority',
            key: 'priority',
            render: (t: Ticket) => getPriorityBadge(t.priority)
        },
        {
            header: 'Status',
            key: 'status',
            render: (t: Ticket) => getStatusBadge(t.status)
        },
        {
            header: 'Updated',
            key: 'updatedAt',
            render: (t: Ticket) => (
                <span className="text-xs text-white/50 light:text-black/50 font-bold">
                    {new Date(t.updatedAt).toLocaleDateString()}
                </span>
            ),
            className: 'hidden md:table-cell'
        }
    ];

    return (
        <div className="space-y-6 text-left">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-white light:text-black tracking-tight">Support Desk</h1>
                    <p className="text-sm text-white/50 light:text-black/50 mt-1">Submit support cases, report product bugs, or request features.</p>
                </div>
                <Button
                    onClick={() => router.push('/client/tickets/new')}
                    className="flex items-center gap-2"
                >
                    <PlusCircle size={14} />
                    Create Support Ticket
                </Button>
            </div>

            {/* Success alert message */}
            <AnimatePresence>
                {(showSuccessOpened || showSuccessUpdated || showSuccessDeleted) && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-2xl flex items-center gap-3 text-xs font-bold"
                    >
                        <CheckCircle size={16} className="shrink-0" />
                        <span>
                            {showSuccessOpened && "Ticket successfully opened. A support representative will respond shortly."}
                            {showSuccessUpdated && "Support ticket successfully updated."}
                            {showSuccessDeleted && "Support ticket successfully deleted."}
                        </span>
                    </motion.div>
                )}
            </AnimatePresence>

            {loading ? (
                <div className="min-h-[300px] flex items-center justify-center text-white/50">
                    <div className="animate-pulse">Loading Ticket Log...</div>
                </div>
            ) : (
                <div className="space-y-6">
                    <Card className="p-4" glowVariant="purple">
                        <Table
                            columns={columns}
                            data={paginatedTickets}
                            onRowClick={handleRowClick}
                            emptyMessage="You have no opened support tickets."
                        />
                    </Card>

                    {/* Chevron Pagination controls */}
                    {totalPages > 1 && (
                        <div className="flex justify-end items-center gap-4">
                            <span className="text-sm text-white/50 light:text-black/50 font-medium">
                                Page {currentPage} of {totalPages}
                            </span>
                            <div className="flex gap-2">
                                <Button 
                                    variant="outline" 
                                    size="sm" 
                                    onClick={() => handlePageChange(currentPage - 1)}
                                    disabled={currentPage === 1}
                                    className="px-2"
                                >
                                    <ChevronLeft size={16} />
                                </Button>
                                <Button 
                                    variant="outline" 
                                    size="sm" 
                                    onClick={() => handlePageChange(currentPage + 1)}
                                    disabled={currentPage === totalPages}
                                    className="px-2"
                                >
                                    <ChevronRight size={16} />
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};
