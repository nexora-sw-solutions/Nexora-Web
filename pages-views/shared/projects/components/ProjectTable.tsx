import React from 'react';
import { Project } from '@/types';
import { Card } from '@/components/shared/Card';
import { Button } from '@/components/shared/Button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getStatusColor, calculateProjectProgress } from '../utils';

interface ProjectTableProps {
    projects: Project[];
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    onProjectClick: (projectId: string) => void;
}

export const ProjectTable: React.FC<ProjectTableProps> = ({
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
                            <th className="p-4 font-black">ID</th>
                            <th className="p-4 font-black">Status</th>
                            <th className="p-4 font-black">Timeline</th>
                            <th className="p-4 font-black w-1/3">Progress</th>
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
                                    <div className="font-bold text-white light:text-black">{proj.name}</div>
                                    <div className="text-xs text-white/40 light:text-black/40 mt-1 line-clamp-1">{proj.description}</div>
                                </td>
                                <td className="p-4 text-sm text-white/70 light:text-black/70 font-mono">
                                    {proj.id}
                                </td>
                                <td className="p-4">
                                    <span className={`inline-flex px-2 py-0.5 rounded-full border text-[9px] font-black uppercase tracking-wider ${getStatusColor(proj.status)}`}>
                                        {proj.status.replace('_', ' ')}
                                    </span>
                                </td>
                                <td className="p-4 text-xs text-white/50 light:text-black/50">
                                    <div>Start: {proj.startDate}</div>
                                    <div>End: {proj.endDate}</div>
                                </td>
                                <td className="p-4">
                                    <div className="flex items-center gap-3">
                                        <div className="flex-1 h-1.5 bg-white/5 border border-white/10 rounded-full overflow-hidden light:bg-black/5 light:border-black/5">
                                            <div 
                                                style={{ width: `${calculateProjectProgress(proj)}%` }}
                                                className="h-full bg-gradient-to-r from-brand-orange to-brand-purple transition-all duration-500"
                                            />
                                        </div>
                                        <span className="text-xs font-bold text-white/50 light:text-black/50 min-w-[32px] text-right">
                                            {calculateProjectProgress(proj)}%
                                        </span>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {projects.length === 0 && (
                            <tr>
                                <td colSpan={5} className="p-12 text-center text-white/50">
                                    No active projects found.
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
