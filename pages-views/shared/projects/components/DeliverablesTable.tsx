import React, { useState, useMemo } from 'react';
import { Deliverable } from '@/types';
import { Card } from '@/components/shared/Card';
import { Button } from '@/components/shared/Button';
import { ChevronLeft, ChevronRight, ExternalLink, Download, Edit2, Trash2 } from 'lucide-react';

interface DeliverablesTableProps {
    deliverables: Deliverable[];
    actionContent?: React.ReactNode;
    onEditDeliverable?: (deliverable: Deliverable) => void;
    onDeleteDeliverable?: (deliverableId: string) => void;
}

export const DeliverablesTable: React.FC<DeliverablesTableProps> = ({ 
    deliverables, 
    actionContent,
    onEditDeliverable,
    onDeleteDeliverable
}) => {
    const [currentPage, setCurrentPage] = useState(1);
    const ITEMS_PER_PAGE = 10;

    // 1. Sort records: Newest first, Oldest last
    const sortedDeliverables = useMemo(() => {
        return [...deliverables].sort((a, b) => {
            return new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime();
        });
    }, [deliverables]);

    const totalPages = Math.ceil(sortedDeliverables.length / ITEMS_PER_PAGE);
    const paginatedDeliverables = useMemo(() => {
        return sortedDeliverables.slice(
            (currentPage - 1) * ITEMS_PER_PAGE,
            currentPage * ITEMS_PER_PAGE
        );
    }, [sortedDeliverables, currentPage]);

    const handlePageChange = (newPage: number) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage);
        }
    };

    const getStatusColor = (status: Deliverable['status']) => {
        const colors = {
            approved: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
            pending: 'bg-brand-orange/10 border-brand-orange/20 text-brand-orange animate-pulse',
            revision_requested: 'bg-red-500/10 border-red-500/20 text-red-400'
        };
        return colors[status] || 'bg-white/10 border-white/20 text-white/50';
    };

    const formatStatus = (status: Deliverable['status']) => {
        if (status === 'revision_requested') return 'Revision Requested';
        return status.charAt(0).toUpperCase() + status.slice(1);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h3 className="text-lg font-bold text-white light:text-black">Project Deliverables</h3>
                    <span className="text-xs text-white/50 light:text-black/50 mt-1 block">
                        Showing {sortedDeliverables.length} item{sortedDeliverables.length !== 1 ? 's' : ''}
                    </span>
                </div>
                {actionContent}
            </div>

            <Card className="overflow-x-auto p-0">
                <table className="w-full text-left border-collapse min-w-[900px]">
                    <thead>
                        <tr className="border-b border-white/10 light:border-black/5 text-xs text-white/50 light:text-black/50 uppercase tracking-wider">
                            <th className="p-4 font-black">Deliverable Name</th>
                            <th className="p-4 font-black">Version</th>
                            <th className="p-4 font-black">Status</th>
                            <th className="p-4 font-black">Uploaded By</th>
                            <th className="p-4 font-black">Upload Date</th>
                            <th className="p-4 font-black">File Type</th>
                            <th className="p-4 font-black text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 light:divide-black/5">
                        {paginatedDeliverables.map((del) => (
                            <tr 
                                key={del.id}
                                className="hover:bg-white/[0.02] light:hover:bg-black/[0.02] transition-colors"
                            >
                                <td className="p-4">
                                    <div className="font-bold text-white light:text-black">{del.name}</div>
                                    <div className="text-xs text-white/40 light:text-black/40 mt-0.5">Size: {del.fileSize}</div>
                                </td>
                                <td className="p-4 text-sm text-white/70 light:text-black/70 font-mono">
                                    {del.version || 'v1.0'}
                                </td>
                                <td className="p-4">
                                    <span className={`inline-flex px-2 py-0.5 rounded-full border text-[9px] font-black uppercase tracking-wider ${getStatusColor(del.status)}`}>
                                        {formatStatus(del.status)}
                                    </span>
                                </td>
                                <td className="p-4 text-sm text-white/70 light:text-black/70">
                                    {del.uploadedBy || 'Nexora Staff'}
                                </td>
                                <td className="p-4 text-sm text-white/70 light:text-black/70">
                                    {del.uploadedAt}
                                </td>
                                <td className="p-4 text-xs text-white/50 light:text-black/50">
                                    <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] font-medium light:bg-black/5 light:border-black/5">
                                        {del.fileType}
                                    </span>
                                </td>
                                <td className="p-4 text-right">
                                    <div className="inline-flex items-center justify-end gap-2">
                                        {del.fileType.includes('Link') || del.fileType.includes('URL') || del.fileType.includes('Form') ? (
                                            <Button 
                                                size="sm" 
                                                variant="outline" 
                                                className="text-[11px] py-1.5 px-3 inline-flex items-center gap-1"
                                                onClick={() => del.fileUrl && window.open(del.fileUrl, '_blank')}
                                            >
                                                <ExternalLink size={10} />
                                                Open Link
                                            </Button>
                                        ) : (
                                            <Button 
                                                size="sm" 
                                                variant="glass" 
                                                className="text-[11px] py-1.5 px-3 inline-flex items-center gap-1.5"
                                                onClick={() => alert(`Downloading: ${del.name}`)}
                                            >
                                                <Download size={10} />
                                                Download
                                            </Button>
                                        )}

                                        {onEditDeliverable && (
                                            <button 
                                                onClick={() => onEditDeliverable(del)}
                                                className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white transition-all light:bg-black/5 light:border-black/5 light:text-black/50 light:hover:text-black"
                                                title="Edit Deliverable"
                                            >
                                                <Edit2 size={12} />
                                            </button>
                                        )}
                                        {onDeleteDeliverable && (
                                            <button 
                                                onClick={() => onDeleteDeliverable(del.id)}
                                                className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-500/50 hover:bg-red-500/20 hover:text-red-500 transition-all"
                                                title="Delete Deliverable"
                                            >
                                                <Trash2 size={12} />
                                            </button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {paginatedDeliverables.length === 0 && (
                            <tr>
                                <td colSpan={7} className="p-12 text-center text-white/50">
                                    No deliverables found for this project.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </Card>

            {totalPages > 1 && (
                <div className="flex justify-end items-center gap-4">
                    <span className="text-sm text-white/50 light:text-black/50">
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
    );
};
