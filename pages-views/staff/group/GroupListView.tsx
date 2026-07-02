"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Project } from '@/types';
import { projectService } from '@/services/projectService';
import { useAuth } from '@/context/AuthContext';
import { Card } from '@/components/shared/Card';
import { Button } from '@/components/shared/Button';
import { Input } from '@/components/shared/Input';
import { Search, ChevronLeft, ChevronRight, Users } from 'lucide-react';
import { motion } from 'framer-motion';

export const GroupListView: React.FC = () => {
    const router = useRouter();
    const { user } = useAuth();
    const [projects, setProjects] = useState<Project[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'Active' | 'Terminated'>('Active');
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    useEffect(() => {
        const fetchProjects = async () => {
            if (!user) return;
            const data = await projectService.getAllProjectGroups(user);
            setProjects(data);
            setIsLoading(false);
        };
        fetchProjects();
    }, [user]);

    const filteredProjects = projects.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
            p.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.pmName.toLowerCase().includes(searchQuery.toLowerCase());
        
        const isTerminated = p.teamStatus === 'Terminated';
        const matchesTab = activeTab === 'Active' ? !isTerminated : isTerminated;

        return matchesSearch && matchesTab;
    });

    const totalPages = Math.ceil(filteredProjects.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedProjects = filteredProjects.slice(startIndex, startIndex + itemsPerPage);

    const getTeamStatusColor = (status?: string) => {
        if (status === 'Terminated') return 'bg-red-500/10 border-red-500/20 text-red-400';
        return 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400';
    };

    if (isLoading) {
        return (
            <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-purple"></div>
            </div>
        );
    }

    return (
        <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
        >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-white light:text-black">Project Groups</h1>
                    <p className="text-white/50 light:text-black/50 text-sm mt-1">Manage teams and resources across all projects</p>
                </div>
            </div>

            <div className="flex items-center gap-6 border-b border-white/10 light:border-black/10">
                {(['Active', 'Terminated'] as const).map(tab => (
                    <button
                        key={tab}
                        onClick={() => { setActiveTab(tab); setCurrentPage(1); }}
                        className={`pb-3 text-sm font-bold border-b-2 transition-colors ${
                            activeTab === tab 
                                ? 'border-brand-purple text-brand-purple' 
                                : 'border-transparent text-white/50 hover:text-white light:text-black/50 light:hover:text-black'
                        }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <Card className="p-4">
                <div className="relative w-full md:w-96 mb-6">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 light:text-black/30" size={18} />
                    <Input 
                        placeholder="Search groups by project, client, or PM..." 
                        value={searchQuery}
                        onChange={(e) => {
                            setSearchQuery(e.target.value);
                            setCurrentPage(1);
                        }}
                        className="pl-10 w-full"
                    />
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead>
                            <tr className="border-b border-white/10 light:border-black/5 text-xs text-white/50 light:text-black/50 uppercase tracking-wider">
                                <th className="p-4 font-black">Project ID</th>
                                <th className="p-4 font-black">Project Name</th>
                                <th className="p-4 font-black">Client</th>
                                <th className="p-4 font-black">Project Manager</th>
                                <th className="p-4 font-black">Total Team Members</th>
                                <th className="p-4 font-black">Project Status</th>
                                <th className="p-4 font-black">Team Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 light:divide-black/5">
                            {paginatedProjects.map(proj => (
                                <tr 
                                    key={proj.id}
                                    onClick={() => router.push(`/staff/group/${proj.id}`)}
                                    className="group hover:bg-white/[0.02] light:hover:bg-black/[0.02] cursor-pointer transition-colors"
                                >
                                    <td className="p-4 font-mono text-sm text-white/70 light:text-black/70">{proj.id}</td>
                                    <td className="p-4 font-bold text-white light:text-black">{proj.name}</td>
                                    <td className="p-4 text-white/70 light:text-black/70">{proj.clientName}</td>
                                    <td className="p-4 text-white/70 light:text-black/70">{proj.pmName}</td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-2 text-white/70 light:text-black/70">
                                            <Users size={16} className="text-white/30 light:text-black/30" />
                                            {proj.developerIds.length + (proj.pmId ? 1 : 0)} Members
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <span className="inline-flex px-2 py-0.5 rounded-full border text-[9px] font-black uppercase tracking-wider bg-white/5 border-white/10 text-white/70 light:bg-black/5 light:border-black/10 light:text-black/70">
                                            {proj.status.replace('_', ' ')}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <span className={`inline-flex px-2 py-0.5 rounded-full border text-[9px] font-black uppercase tracking-wider ${getTeamStatusColor(proj.teamStatus)}`}>
                                            {proj.teamStatus || 'Active'}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                            {paginatedProjects.length === 0 && (
                                <tr>
                                    <td colSpan={7} className="p-12 text-center text-white/50 light:text-black/50">
                                        No project groups found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {totalPages > 1 && (
                    <div className="flex justify-end items-center gap-4 mt-6">
                        <span className="text-sm text-white/50 light:text-black/50">
                            Page {currentPage} of {totalPages}
                        </span>
                        <div className="flex gap-2">
                            <Button 
                                variant="outline" 
                                size="sm" 
                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                disabled={currentPage === 1}
                                className="px-2"
                            >
                                <ChevronLeft size={16} />
                            </Button>
                            <Button 
                                variant="outline" 
                                size="sm" 
                                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                disabled={currentPage === totalPages}
                                className="px-2"
                            >
                                <ChevronRight size={16} />
                            </Button>
                        </div>
                    </div>
                )}
            </Card>
        </motion.div>
    );
};
