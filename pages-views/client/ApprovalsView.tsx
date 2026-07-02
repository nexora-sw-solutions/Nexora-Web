"use client";

import React, { useState } from 'react';
import { Card } from '@/components/shared/Card';
import { Button } from '@/components/shared/Button';
import { useApprovals } from './hooks/useApprovals';
import { 
    CheckCircle2, CheckSquare, FileText,
    ChevronLeft, ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const ApprovalsView: React.FC = () => {
    const { pendingReviews, reviewedHistory, isProcessing, markAsReviewed } = useApprovals();

    const [activeTab, setActiveTab] = useState<'milestone' | 'deliverable'>('milestone');
    const [toastMessage, setToastMessage] = useState<string | null>(null);

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const ITEMS_PER_PAGE = 10;

    const currentPending = pendingReviews.filter(r => r.type === activeTab);
    const currentHistory = reviewedHistory.filter(r => r.type === activeTab);
    const allCurrentItems = [...currentPending, ...currentHistory];

    const totalPages = Math.ceil(allCurrentItems.length / ITEMS_PER_PAGE);
    const paginatedItems = allCurrentItems.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    const handlePageChange = (newPage: number) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage);
        }
    };

    const handleApprove = async (projectId: string, notificationId: string) => {
        await markAsReviewed(projectId, notificationId);
        setToastMessage('Notification marked as reviewed successfully.');
        setTimeout(() => setToastMessage(null), 3000);
    };

    return (
        <div className="space-y-6 text-left max-w-full relative">
            {/* Page Header */}
            <div>
                <h1 className="text-3xl font-black text-white light:text-black tracking-tight">Project Updates & Approvals</h1>
                <p className="text-sm text-white/50 light:text-black/50 mt-1">Review updates and acknowledge recent changes to your project milestones and deliverables.</p>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-2 border-b border-white/10 light:border-black/10 pb-0">
                <button
                    onClick={() => { setActiveTab('milestone'); setCurrentPage(1); }}
                    className={`flex items-center gap-2 px-4 py-3 text-sm font-bold border-b-2 transition-colors ${
                        activeTab === 'milestone' 
                            ? 'border-brand-purple text-brand-purple' 
                            : 'border-transparent text-white/50 hover:text-white light:text-black/50 light:hover:text-black'
                    }`}
                >
                    <CheckSquare size={16} />
                    Milestone Roadmap
                </button>
                <button
                    onClick={() => { setActiveTab('deliverable'); setCurrentPage(1); }}
                    className={`flex items-center gap-2 px-4 py-3 text-sm font-bold border-b-2 transition-colors ${
                        activeTab === 'deliverable' 
                            ? 'border-brand-purple text-brand-purple' 
                            : 'border-transparent text-white/50 hover:text-white light:text-black/50 light:hover:text-black'
                    }`}
                >
                    <FileText size={16} />
                    Project Deliverables
                </button>
            </div>

            <div className="space-y-6">
                <div className="space-y-4 min-h-[500px] flex flex-col justify-start">
                    {paginatedItems.length > 0 ? (
                        paginatedItems.map((item) => (
                            <Card 
                                key={item.id} 
                                className="p-6 transition-all border border-white/10" 
                                glowVariant={item.status === 'Pending Review' ? 'orange' : 'none'}
                            >
                                <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-4">
                                    <div>
                                        <div className="flex flex-wrap items-center gap-2 mb-2">
                                            <span className="px-2 py-0.5 rounded bg-brand-purple/10 border border-brand-purple/20 text-brand-purple text-[9px] font-black uppercase tracking-wider">
                                                {item.projectName}
                                            </span>
                                            <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider ${
                                                item.status === 'Reviewed'
                                                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                                    : 'bg-brand-orange/10 text-brand-orange border border-brand-orange/20 animate-pulse'
                                            }`}>
                                                {item.status}
                                            </span>
                                        </div>
                                        <h3 className="text-base font-bold text-white light:text-black">{item.itemName}</h3>
                                        {item.itemVersion && (
                                            <p className="text-xs text-white/70 light:text-black/70 font-bold mt-0.5">Version: {item.itemVersion}</p>
                                        )}
                                        <p className="text-[10px] text-white/40 light:text-black/40 mt-1.5 flex items-center gap-1">
                                            <span className="font-bold">{item.action}</span>
                                            <span>•</span>
                                            <span>Updated by {item.updatedBy}</span>
                                        </p>
                                    </div>

                                    {item.status === 'Pending Review' ? (
                                        <div className="flex gap-2 shrink-0">
                                            <Button 
                                                size="sm"
                                                onClick={() => handleApprove(item.projectId, item.id)}
                                                className="text-[11px] py-2 px-3 flex items-center gap-1"
                                                disabled={isProcessing}
                                            >
                                                <CheckCircle2 size={12} />
                                                Approve
                                            </Button>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-end shrink-0 text-right">
                                            <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 flex items-center gap-1">
                                                <CheckCircle2 size={12} />
                                                Reviewed by Client
                                            </p>
                                            <p className="text-[10px] text-white/30 light:text-black/30 mt-1">
                                                {item.reviewedAt ? new Date(item.reviewedAt).toLocaleString() : ''}
                                            </p>
                                        </div>
                                    )}
                                </div>
                                <p className="text-[10px] text-white/30 light:text-black/30 text-right border-t border-white/5 pt-2 mt-2 light:border-black/5">
                                    Notification Time: {new Date(item.timestamp).toLocaleString()}
                                </p>
                            </Card>
                        ))
                    ) : (
                        <Card className="p-12 text-center text-white/40 flex-1 flex flex-col items-center justify-center border border-white/10">
                            <CheckCircle2 size={36} className="text-emerald-400 mb-4" />
                            <h3 className="text-sm font-bold text-white light:text-black">All Clear</h3>
                            <p className="text-xs text-white/50 light:text-black/50 mt-1">
                                You have no pending {activeTab === 'milestone' ? 'milestone' : 'deliverable'} updates to review.
                            </p>
                        </Card>
                    )}
                </div>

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

            <AnimatePresence>
                {toastMessage && (
                    <motion.div 
                        initial={{ opacity: 0, y: 50, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="fixed bottom-6 right-6 bg-emerald-500 text-white px-6 py-3 rounded-xl shadow-lg font-bold flex items-center gap-2 z-50 border border-emerald-400/20"
                    >
                        <CheckCircle2 size={18} />
                        {toastMessage}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
