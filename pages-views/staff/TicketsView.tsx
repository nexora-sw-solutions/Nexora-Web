"use client";

import React, { useState, useEffect } from 'react';
import { ticketService } from '@/services/ticketService';
import { notificationService } from '@/services/notificationService';
import { Card } from '@/components/shared/Card';
import { Table } from '@/components/shared/Table';
import { Button } from '@/components/shared/Button';
import { Modal } from '@/components/shared/Modal';
import { CustomSelect } from '@/components/shared/CustomSelect';
import { Ticket } from '@/types';
import { useAuth } from '@/context/AuthContext';
import { 
    Ticket as TicketIcon, Search, Eye, 
    CheckCircle, Clock, Sparkles, ChevronLeft, ChevronRight,
    Calendar, User, AlertTriangle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const TicketsView: React.FC = () => {
    const { user } = useAuth();
    const [tickets, setTickets] = useState<Ticket[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [selectedStatus, setSelectedStatus] = useState<string>('all');
    const [selectedPriority, setSelectedPriority] = useState<string>('all');
    
    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const ITEMS_PER_PAGE = 10;

    // Ticket Details Modal
    const [activeTicket, setActiveTicket] = useState<Ticket | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Status Confirmation Modal
    const [isStatusConfirmOpen, setIsStatusConfirmOpen] = useState(false);
    const [pendingStatus, setPendingStatus] = useState<'open' | 'in_progress' | 'resolved' | null>(null);

    useEffect(() => {
        if (!user) return;
        const fetchTickets = async () => {
            setLoading(true);
            const data = await ticketService.getTickets(user);
            setTickets(data);
            setLoading(false);
        };
        fetchTickets();
    }, [user]);

    const categories = [
        { value: 'all', label: 'All Cases' },
        { value: 'bug', label: 'Bugs' },
        { value: 'feature', label: 'Features' },
        { value: 'support', label: 'Support' }
    ];

    const handleOpenDetails = (ticket: Ticket) => {
        setActiveTicket(ticket);
    };

    const handleStatusChangeRequest = (newStatus: string) => {
        if (!activeTicket || newStatus === activeTicket.status) return;
        setPendingStatus(newStatus as 'open' | 'in_progress' | 'resolved');
        setIsStatusConfirmOpen(true);
    };

    const confirmStatusChange = async () => {
        if (!activeTicket || !pendingStatus) return;
        setIsSubmitting(true);

        const updatedTicket = await ticketService.updateTicket(activeTicket.id, {
            status: pendingStatus
        });

        if (updatedTicket) {
            setTickets(prev => prev.map(t => t.id === activeTicket.id ? updatedTicket : t));
            setActiveTicket(updatedTicket);

            // Send notification to client
            let statusText = pendingStatus === 'in_progress' ? 'In Progress' : pendingStatus === 'resolved' ? 'Resolved' : 'Open';
            await notificationService.addNotification({
                id: `notif-${Date.now()}`,
                userId: activeTicket.clientId,
                title: `Ticket Status Updated`,
                desc: `Your support ticket #${activeTicket.id} is now ${statusText}.`,
                time: new Date().toISOString(),
                unread: true,
                type: 'ticket'
            });
        }

        setIsSubmitting(false);
        setIsStatusConfirmOpen(false);
        setPendingStatus(null);
    };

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
            open: 'bg-white/5 text-white/50 border border-white/10 light:bg-black/5 light:text-black/45 light:border-black/5',
            in_progress: 'bg-brand-magenta/10 text-brand-magenta border border-brand-magenta/20 animate-pulse',
            resolved: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
        };
        return (
            <span className={`inline-flex px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider ${colors[status]}`}>
                {status.replace('_', ' ')}
            </span>
        );
    };

    const filteredTickets = tickets.filter(t => {
        const matchesCategory = selectedCategory === 'all' || t.category === selectedCategory;
        const matchesStatus = selectedStatus === 'all' || t.status === selectedStatus;
        const matchesPriority = selectedPriority === 'all' || t.priority === selectedPriority;
        const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              t.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              t.id.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesStatus && matchesPriority && matchesSearch;
    });

    const totalPages = Math.max(1, Math.ceil(filteredTickets.length / ITEMS_PER_PAGE));
    const paginatedTickets = filteredTickets.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    const handleSearchChange = (value: string) => {
        setSearchQuery(value);
        setCurrentPage(1);
    };

    const handleCategoryChange = (value: string) => {
        setSelectedCategory(value);
        setCurrentPage(1);
    };

    const handleStatusChange = (value: string) => {
        setSelectedStatus(value);
        setCurrentPage(1);
    };

    const handlePriorityChange = (value: string) => {
        setSelectedPriority(value);
        setCurrentPage(1);
    };

    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= totalPages) setCurrentPage(page);
    };

    const columns = [
        {
            header: 'ID',
            key: 'id',
            render: (t: Ticket) => <span className="font-bold text-xs text-white/40 light:text-black/40">#{t.id}</span>
        },
        {
            header: 'Client Company',
            key: 'clientName',
            render: (t: Ticket) => <span className="font-bold text-white light:text-black text-sm">{t.clientName}</span>
        },
        {
            header: 'Subject & Ticket Description',
            key: 'title',
            render: (t: Ticket) => (
                <div className="text-left min-w-[200px]">
                    <p className="font-bold text-sm text-white light:text-black hover:text-brand-purple transition-colors cursor-pointer" onClick={() => handleOpenDetails(t)}>{t.title}</p>
                    <p className="text-xs text-white/40 light:text-black/40 mt-1 line-clamp-1">{t.description}</p>
                </div>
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
            header: 'Submitted Date',
            key: 'createdAt',
            render: (t: Ticket) => (
                <span className="text-xs font-bold text-white/50 light:text-black/50">
                    {new Date(t.createdAt).toLocaleString([], { 
                        year: 'numeric', month: '2-digit', day: '2-digit', 
                        hour: '2-digit', minute: '2-digit' 
                    })}
                </span>
            )
        }
    ];

    return (
        <div className="space-y-6 text-left">
            <div>
                <h1 className="text-3xl font-black text-white light:text-black tracking-tight">Support Operations</h1>
                <p className="text-sm text-white/50 light:text-black/50 mt-1">Review bug reports, resolve customer issues, and respond to feature requests.</p>
            </div>

            {/* Filters and search bar */}
            <div className="flex flex-col xl:flex-row gap-4 items-start xl:items-center justify-between">
                <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                        <button
                            key={cat.value}
                            onClick={() => handleCategoryChange(cat.value)}
                            className={`px-4 py-2 text-xs font-bold uppercase tracking-widest border rounded-xl transition-all ${
                                selectedCategory === cat.value
                                    ? "bg-brand-purple border-brand-purple text-white shadow-lg"
                                    : "border-white/10 text-white/60 hover:text-white hover:bg-white/5 light:border-black/10 light:text-black/60 light:hover:bg-black/5"
                            }`}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4 w-full xl:w-auto">
                    <div className="w-full sm:w-40 shrink-0">
                        <CustomSelect
                            value={selectedStatus}
                            onChange={handleStatusChange}
                            options={[
                                { value: 'all', label: 'All Statuses' },
                                { value: 'open', label: 'Open' },
                                { value: 'in_progress', label: 'In Progress' },
                                { value: 'resolved', label: 'Resolved' }
                            ]}
                        />
                    </div>
                    
                    <div className="w-full sm:w-40 shrink-0">
                        <CustomSelect
                            value={selectedPriority}
                            onChange={handlePriorityChange}
                            options={[
                                { value: 'all', label: 'All Priorities' },
                                { value: 'low', label: 'Low' },
                                { value: 'medium', label: 'Medium' },
                                { value: 'high', label: 'High' },
                                { value: 'critical', label: 'Critical' }
                            ]}
                        />
                    </div>

                    <div className="relative w-full sm:w-72 shrink-0">
                        <div className="flex items-center gap-2 px-4 py-[11px] bg-white/5 border border-white/10 rounded-2xl light:bg-black/5 light:border-black/5 focus-within:border-brand-purple/50 transition-all h-[46px]">
                            <Search size={14} className="text-white/40 light:text-black/40" />
                            <input
                                type="text"
                                placeholder="Filter tickets..."
                                value={searchQuery}
                                onChange={(e) => handleSearchChange(e.target.value)}
                                className="bg-transparent text-sm font-bold text-white light:text-black placeholder-white/30 light:placeholder-black/30 focus:outline-none w-full"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Tickets Table + Pagination */}
            <div className="space-y-4">
                <Card className="p-4" glowVariant="purple">
                    <Table
                        columns={columns}
                        data={paginatedTickets}
                        onRowClick={handleOpenDetails}
                        emptyMessage="No tickets found matching your filters."
                    />
                </Card>

                {/* Pagination Controls */}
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

            {/* Ticket Details Modal */}
            <Modal
                isOpen={!!activeTicket}
                onClose={() => setActiveTicket(null)}
                title={`Ticket Details: #${activeTicket?.id}`}
                size="lg"
            >
                {activeTicket && (
                    <div className="space-y-6 text-left">
                        {/* Status Management Header */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/[0.02] border border-white/10 rounded-2xl p-4 light:bg-black/[0.02] light:border-black/10">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 light:text-black/40 mb-1">Ticket Status Management</p>
                                <p className="text-xs text-white/60 light:text-black/60">Select a status to update the ticket lifecycle.</p>
                            </div>
                            <div className="w-full sm:w-48">
                                <CustomSelect
                                    label=""
                                    value={activeTicket.status}
                                    onChange={handleStatusChangeRequest}
                                    options={[
                                        { value: 'open', label: 'Open' },
                                        { value: 'in_progress', label: 'In Progress' },
                                        { value: 'resolved', label: 'Resolved' }
                                    ]}
                                />
                            </div>
                        </div>

                        {/* Badges */}
                        <div className="flex items-center gap-3 flex-wrap">
                            {getPriorityBadge(activeTicket.priority)}
                            <span className="inline-flex px-2 py-0.5 rounded-md text-[8px] font-black uppercase tracking-wider bg-white/5 border border-white/10 text-white/60 light:bg-black/5 light:border-black/10 light:text-black/60">
                                {activeTicket.category} Category
                            </span>
                        </div>

                        {/* Title and ID */}
                        <div>
                            <h3 className="text-xl font-black text-white light:text-black leading-snug">{activeTicket.title}</h3>
                            <p className="text-xs text-white/40 light:text-black/40 mt-1 font-mono">{activeTicket.id}</p>
                        </div>

                        {/* Description Box */}
                        <div className="bg-white/[0.02] light:bg-black/[0.01] border border-white/5 light:border-black/5 p-4 rounded-xl">
                            <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 light:text-black/40 mb-3">Description</p>
                            <p className="text-sm text-white/80 light:text-black/80 leading-relaxed whitespace-pre-wrap">
                                {activeTicket.description}
                            </p>
                        </div>

                        {/* Details Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white/[0.02] light:bg-black/[0.01] border border-white/5 light:border-black/5 p-3 rounded-xl">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 light:text-black/40 mb-1">Client Company</p>
                                <div className="flex items-center gap-2">
                                    <div className="w-6 h-6 rounded-md bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-[9px] font-black text-brand-purple shrink-0">
                                        {activeTicket.clientName.substring(0,2).toUpperCase()}
                                    </div>
                                    <p className="text-sm font-bold text-white light:text-black truncate">{activeTicket.clientName}</p>
                                </div>
                            </div>
                            <div className="bg-white/[0.02] light:bg-black/[0.01] border border-white/5 light:border-black/5 p-3 rounded-xl">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 light:text-black/40 mb-1">Client ID</p>
                                <p className="text-sm font-bold text-white light:text-black font-mono">{activeTicket.clientId}</p>
                            </div>
                            <div className="bg-white/[0.02] light:bg-black/[0.01] border border-white/5 light:border-black/5 p-3 rounded-xl">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 light:text-black/40 mb-1">Submitted Date</p>
                                <p className="text-sm font-bold text-white light:text-black flex items-center gap-1.5">
                                    <Calendar size={12} className="text-brand-orange" />
                                    {new Date(activeTicket.createdAt).toLocaleString([], { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                </p>
                            </div>
                            <div className="bg-white/[0.02] light:bg-black/[0.01] border border-white/5 light:border-black/5 p-3 rounded-xl">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 light:text-black/40 mb-1">Last Updated</p>
                                <p className="text-sm font-bold text-white light:text-black flex items-center gap-1.5">
                                    <Clock size={12} className="text-emerald-400" />
                                    {new Date(activeTicket.updatedAt).toLocaleString([], { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                </p>
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 pt-4 border-t border-white/5 light:border-black/5">
                            <Button type="button" variant="outline" onClick={() => setActiveTicket(null)}>
                                Close Details
                            </Button>
                        </div>
                    </div>
                )}
            </Modal>

            {/* Status Change Confirmation Modal */}
            <Modal
                isOpen={isStatusConfirmOpen}
                onClose={() => setIsStatusConfirmOpen(false)}
                title="Confirm Status Change"
            >
                <div className="space-y-6 text-left">
                    <p className="text-sm text-white/80 light:text-black/80 leading-relaxed">
                        Are you sure you want to change this ticket's status to <strong>{pendingStatus?.replace('_', ' ')}</strong>?
                    </p>
                    <div className="flex justify-end gap-3 pt-4 border-t border-white/5 light:border-black/5">
                        <Button type="button" variant="outline" onClick={() => setIsStatusConfirmOpen(false)} disabled={isSubmitting}>
                            Cancel
                        </Button>
                        <Button type="button" isLoading={isSubmitting} onClick={confirmStatusChange}>
                            Confirm Change
                        </Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};
