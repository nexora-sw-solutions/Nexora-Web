"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { projectService } from '@/services/projectService';
import { Card } from '@/components/shared/Card';
import { Table } from '@/components/shared/Table';
import { Button } from '@/components/shared/Button';
import { Project } from '@/types';
import { useAuth } from '@/context/AuthContext';
import { Search, ChevronLeft, ChevronRight, AlertTriangle, ArrowLeft } from 'lucide-react';
import { getStatusColor, calculateProjectProgress } from '../../shared/projects/utils';

export const OverdueProjectsView: React.FC = () => {
    const router = useRouter();
    const { user } = useAuth();
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const ITEMS_PER_PAGE = 10;

    useEffect(() => {
        if (!user) return;
        const fetchProjects = async () => {
            setLoading(true);
            const allProjects = await projectService.getProjects(user);
            const now = new Date();
            const overdue = allProjects.filter(p => p.status !== 'completed' && new Date(p.endDate) < now);
            setProjects(overdue);
            setLoading(false);
        };
        fetchProjects();
    }, [user]);

    const filteredProjects = projects.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.pmName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const totalPages = Math.max(1, Math.ceil(filteredProjects.length / ITEMS_PER_PAGE));
    const paginatedProjects = filteredProjects.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    const handleSearchChange = (value: string) => {
        setSearchQuery(value);
        setCurrentPage(1);
    };

    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= totalPages) setCurrentPage(page);
    };

    const handleRowClick = (project: Project) => {
        router.push(`/staff/projects/${project.id}`);
    };

    const getDaysOverdue = (endDate: string) => {
        const diffTime = Math.abs(new Date().getTime() - new Date(endDate).getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    const columns = [
        {
            header: 'Project Name',
            key: 'name',
            render: (p: Project) => (
                <div className="text-left">
                    <p className="font-bold text-sm text-white light:text-black">{p.name}</p>
                    <p className="text-[10px] text-white/40 light:text-black/40 font-mono mt-0.5">{p.id}</p>
                </div>
            )
        },
        {
            header: 'Client',
            key: 'clientName',
            render: (p: Project) => <span className="text-xs font-bold text-white/80 light:text-black/80">{p.clientName}</span>
        },
        {
            header: 'Project Manager',
            key: 'pmName',
            render: (p: Project) => <span className="text-xs text-white/60 light:text-black/60">{p.pmName}</span>
        },
        {
            header: 'Current Milestone',
            key: 'milestone',
            render: (p: Project) => {
                const currentMilestone = p.milestones.find(m => m.status !== 'completed') || p.milestones[p.milestones.length - 1];
                return <span className="text-xs text-white/80 light:text-black/80 truncate max-w-[150px] inline-block">{currentMilestone?.name || 'N/A'}</span>;
            }
        },
        {
            header: 'Planned Completion',
            key: 'endDate',
            render: (p: Project) => (
                <span className="text-xs text-brand-orange font-bold">
                    {new Date(p.endDate).toLocaleDateString()}
                </span>
            )
        },
        {
            header: 'Days Overdue',
            key: 'daysOverdue',
            render: (p: Project) => (
                <div className="flex items-center gap-1.5 text-red-400">
                    <AlertTriangle size={12} />
                    <span className="text-xs font-black">{getDaysOverdue(p.endDate)} Days</span>
                </div>
            )
        },
        {
            header: 'Progress',
            key: 'progress',
            render: (p: Project) => {
                const progress = calculateProjectProgress(p);
                return (
                    <div className="w-24">
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-[9px] font-bold text-white/50 light:text-black/50">{progress}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden light:bg-black/5">
                            <div 
                                className="h-full bg-gradient-to-r from-brand-orange to-brand-purple rounded-full"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </div>
                );
            }
        },
        {
            header: 'Status',
            key: 'status',
            render: (p: Project) => (
                <span className={`inline-flex px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider ${getStatusColor(p.status)}`}>
                    {p.status.replace('_', ' ')}
                </span>
            )
        }
    ];

    return (
        <div className="space-y-6 text-left">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-white light:text-black tracking-tight">Overdue Projects</h1>
                    <p className="text-sm text-white/50 light:text-black/50 mt-1">Review projects that have passed their planned completion dates.</p>
                </div>
                <Button 
                    variant="outline" 
                    onClick={() => router.push('/staff/dashboard')}
                    className="flex items-center gap-2"
                >
                    <ArrowLeft size={14} />
                    Back to Dashboard
                </Button>
            </div>

            <div className="flex justify-end">
                <div className="relative w-full sm:w-72 shrink-0">
                    <div className="flex items-center gap-2 px-4 py-[11px] bg-white/5 border border-white/10 rounded-2xl light:bg-black/5 light:border-black/5 focus-within:border-brand-purple/50 transition-all h-[46px]">
                        <Search size={14} className="text-white/40 light:text-black/40" />
                        <input
                            type="text"
                            placeholder="Search overdue projects..."
                            value={searchQuery}
                            onChange={(e) => handleSearchChange(e.target.value)}
                            className="bg-transparent text-sm font-bold text-white light:text-black placeholder-white/30 light:placeholder-black/30 focus:outline-none w-full"
                        />
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="min-h-[300px] flex items-center justify-center text-white/50">
                    <div className="animate-pulse">Loading Overdue Projects...</div>
                </div>
            ) : (
                <div className="space-y-4">
                    <Card className="p-4" glowVariant="orange">
                        <Table
                            columns={columns}
                            data={paginatedProjects}
                            onRowClick={handleRowClick}
                            emptyMessage="No overdue projects found."
                        />
                    </Card>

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
