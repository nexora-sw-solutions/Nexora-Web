import React from 'react';
import { Project } from '@/types';
import { Card } from '@/components/shared/Card';
import { Button } from '@/components/shared/Button';
import { ChevronLeft, ChevronRight, Folder } from 'lucide-react';
import { DocumentsProjectRow } from '../hooks/useDocumentsProjects';

const getStatusColor = (status: Project['status']) => {
    const colors = {
        active: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
        completed: 'bg-brand-cyan/10 border-brand-cyan/20 text-brand-cyan',
        delayed: 'bg-brand-orange/10 border-brand-orange/20 text-brand-orange'
    };
    return colors[status] || 'bg-white/10 border-white/20 text-white/50';
};

interface DocumentsProjectTableProps {
    projects: DocumentsProjectRow[];
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    onProjectClick: (projectId: string) => void;
}

export const DocumentsProjectTable: React.FC<DocumentsProjectTableProps> = ({
    projects,
    currentPage,
    totalPages,
    onPageChange,
    onProjectClick
}) => {
    return (
        <div className="space-y-6">
            <Card className="overflow-x-auto p-0">
                <table className="w-full text-left border-collapse min-w-[800px]">
                    <thead>
                        <tr className="border-b border-white/10 light:border-black/5 text-xs text-white/50 light:text-black/50 uppercase tracking-wider">
                            <th className="p-4 font-black">Project Name</th>
                            <th className="p-4 font-black">Status</th>
                            <th className="p-4 font-black">Last Updated</th>
                            <th className="p-4 font-black text-center">Documents</th>
                            <th className="p-4 font-black">Last Uploaded</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 light:divide-black/5">
                        {projects.map((proj) => (
                            <tr
                                key={proj.id}
                                onClick={() => onProjectClick(proj.id)}
                                className="group hover:bg-white/[0.02] light:hover:bg-black/[0.02] cursor-pointer transition-colors"
                            >
                                <td className="p-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-xl bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center shrink-0">
                                            <Folder size={14} className="text-brand-purple" />
                                        </div>
                                        <div>
                                            <div className="font-bold text-white light:text-black group-hover:text-brand-purple transition-colors">
                                                {proj.name}
                                            </div>
                                            <div className="text-xs text-white/40 light:text-black/40 mt-0.5 line-clamp-1">
                                                {proj.description}
                                            </div>
                                        </div>
                                    </div>
                                </td>
                                <td className="p-4">
                                    <span className={`inline-flex px-2 py-0.5 rounded-full border text-[9px] font-black uppercase tracking-wider ${getStatusColor(proj.status)}`}>
                                        {proj.status.replace('_', ' ')}
                                    </span>
                                </td>
                                <td className="p-4 text-sm text-white/60 light:text-black/60">
                                    {proj.lastUpdated || proj.startDate}
                                </td>
                                <td className="p-4 text-center">
                                    {proj.documentCount > 0 ? (
                                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-brand-purple/10 border border-brand-purple/20 text-brand-purple text-xs font-black">
                                            {proj.documentCount}
                                        </span>
                                    ) : (
                                        <span className="text-xs text-white/30 light:text-black/30">—</span>
                                    )}
                                </td>
                                <td className="p-4 text-sm text-white/60 light:text-black/60">
                                    {proj.lastDocumentUpload ?? (
                                        <span className="text-white/30 light:text-black/30">No documents</span>
                                    )}
                                </td>
                            </tr>
                        ))}
                        {projects.length === 0 && (
                            <tr>
                                <td colSpan={5} className="p-12 text-center text-white/50">
                                    No projects found.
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
                            onClick={() => onPageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="px-2"
                        >
                            <ChevronLeft size={16} />
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onPageChange(currentPage + 1)}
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
