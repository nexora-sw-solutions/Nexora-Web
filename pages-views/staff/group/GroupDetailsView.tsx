"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Project, User } from '@/types';
import { projectService } from '@/services/projectService';
import { userService } from '@/services/userService';
import { useAuth } from '@/context/AuthContext';
import { Card } from '@/components/shared/Card';
import { Button } from '@/components/shared/Button';
import { Modal } from '@/components/shared/Modal';
import { CustomSelect } from '@/components/shared/CustomSelect';
import { ChevronLeft, ChevronRight, UserPlus, ShieldAlert, ArrowLeft, Trash2, Edit2 } from 'lucide-react';
import { motion } from 'framer-motion';

export const GroupDetailsView: React.FC<{ projectId: string }> = ({ projectId }) => {
    const router = useRouter();
    const { user } = useAuth();
    const [project, setProject] = useState<Project | null>(null);
    const [allStaff, setAllStaff] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const [isChangePmModalOpen, setIsChangePmModalOpen] = useState(false);
    const [isAddMemberModalOpen, setIsAddMemberModalOpen] = useState(false);
    const [isRemoveMemberModalOpen, setIsRemoveMemberModalOpen] = useState(false);
    const [isTerminateModalOpen, setIsTerminateModalOpen] = useState(false);

    const [selectedUserId, setSelectedUserId] = useState('');
    const [userToRemove, setUserToRemove] = useState<User | null>(null);

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const isAdmin = user?.role === 'admin';
    const isTerminated = project?.teamStatus === 'Terminated';

    useEffect(() => {
        const fetchData = async () => {
            if (!user) return;
            const [proj, staff] = await Promise.all([
                projectService.getProjectGroupDetails(projectId, user),
                userService.getStaff()
            ]);
            setProject(proj);
            setAllStaff(staff);
            setIsLoading(false);
        };
        fetchData();
    }, [projectId, user]);

    if (isLoading) {
        return (
            <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-purple"></div>
            </div>
        );
    }

    if (!project) {
        return (
            <div className="text-center py-12 text-white/50">
                Project not found.
            </div>
        );
    }

    const pm = allStaff.find(s => s.id === project.pmId);
    const teamMembers = allStaff.filter(s => project.developerIds.includes(s.id));

    const totalPages = Math.ceil(teamMembers.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedMembers = teamMembers.slice(startIndex, startIndex + itemsPerPage);

    const availableStaffForPm = allStaff.filter(s => ['admin', 'pm'].includes(s.role) && s.id !== project.pmId);
    const availableStaffForTeam = allStaff.filter(s => !project.developerIds.includes(s.id) && s.id !== project.pmId);

    const handleAssignPm = async () => {
        if (!selectedUserId) return;
        const newPm = allStaff.find(s => s.id === selectedUserId);
        if (newPm) {
            const updated = await projectService.assignProjectManager(project.id, newPm.id, newPm.name);
            setProject(updated);
        }
        setIsChangePmModalOpen(false);
        setSelectedUserId('');
    };

    const handleAddMember = async () => {
        if (!selectedUserId) return;
        const updated = await projectService.addTeamMember(project.id, selectedUserId);
        setProject(updated);
        setIsAddMemberModalOpen(false);
        setSelectedUserId('');
    };

    const handleRemoveMember = async () => {
        if (!userToRemove) return;
        const updated = await projectService.removeTeamMember(project.id, userToRemove.id);
        setProject(updated);
        setIsRemoveMemberModalOpen(false);
        setUserToRemove(null);
    };

    const handleTerminate = async () => {
        const updated = await projectService.terminateProjectGroup(project.id);
        setProject(updated);
        setIsTerminateModalOpen(false);
    };

    const getStatusColor = (status: string) => {
        const colors: Record<string, string> = {
            active: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
            inactive: 'bg-white/10 border-white/20 text-white/50'
        };
        return colors[status] || 'bg-white/10 border-white/20 text-white/50';
    };

    return (
        <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
        >
            <div className="flex items-center justify-between">
                <Button variant="outline" className="pl-0 gap-2 hover:bg-transparent border-transparent" onClick={() => router.push('/staff/group')}>
                    <ArrowLeft size={16} /> Back to Groups
                </Button>
                {isAdmin && !isTerminated && (
                    <Button variant="danger" className="gap-2" onClick={() => setIsTerminateModalOpen(true)}>
                        <ShieldAlert size={16} /> Terminate Project Group
                    </Button>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="p-6 col-span-1 lg:col-span-2 space-y-6">
                    <div className="flex justify-between items-start">
                        <div>
                            <h2 className="text-2xl font-black text-white light:text-black">{project.name}</h2>
                            <p className="text-white/50 light:text-black/50 text-sm mt-1">{project.description}</p>
                        </div>
                        <span className={`inline-flex px-2 py-0.5 rounded-full border text-[9px] font-black uppercase tracking-wider ${isTerminated ? 'bg-red-500/10 border-red-500/20 text-red-400' : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'}`}>
                            {project.teamStatus || 'Active'}
                        </span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 light:border-black/5">
                        <div>
                            <p className="text-xs text-white/40 light:text-black/40 mb-1">Project ID</p>
                            <p className="font-mono text-white/90 light:text-black/90">{project.id}</p>
                        </div>
                        <div>
                            <p className="text-xs text-white/40 light:text-black/40 mb-1">Client</p>
                            <p className="font-bold text-white/90 light:text-black/90">{project.clientName}</p>
                        </div>
                        <div>
                            <p className="text-xs text-white/40 light:text-black/40 mb-1">Project Status</p>
                            <p className="text-white/90 light:text-black/90 capitalize">{project.status.replace('_', ' ')}</p>
                        </div>
                        <div>
                            <p className="text-xs text-white/40 light:text-black/40 mb-1">Total Team Size</p>
                            <p className="font-bold text-white/90 light:text-black/90">{teamMembers.length + (pm ? 1 : 0)}</p>
                        </div>
                    </div>
                </Card>

                <Card className="p-6 col-span-1 relative">
                    <h3 className="text-lg font-black text-white light:text-black mb-4">Project Manager</h3>
                    {pm ? (
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-xl bg-brand-purple/10 flex items-center justify-center font-black text-brand-purple">
                                {pm.avatar}
                            </div>
                            <div className="flex-1">
                                <p className="font-bold text-white light:text-black">{pm.name}</p>
                                <p className="text-xs text-white/50 light:text-black/50 mb-1">{pm.title}</p>
                                <p className="text-xs font-mono text-white/40 light:text-black/40">{pm.id}</p>
                                <div className="mt-2 space-y-1">
                                    <p className="text-xs text-white/60 light:text-black/60 truncate">{pm.email}</p>
                                    <p className="text-xs text-white/60 light:text-black/60">{pm.phone}</p>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <p className="text-sm text-white/50 light:text-black/50">No Project Manager assigned.</p>
                    )}
                    
                    {isAdmin && !isTerminated && (
                        <Button 
                            variant="outline" 
                            size="sm" 
                            className="w-full mt-6 gap-2"
                            onClick={() => setIsChangePmModalOpen(true)}
                        >
                            <Edit2 size={14} /> {pm ? 'Change PM' : 'Assign PM'}
                        </Button>
                    )}
                </Card>
            </div>

            <Card className="p-0 overflow-hidden">
                <div className="p-6 border-b border-white/10 light:border-black/5 flex justify-between items-center">
                    <h3 className="text-xl font-black text-white light:text-black">Team Members</h3>
                    {isAdmin && !isTerminated && (
                        <Button variant="primary" size="sm" className="gap-2" onClick={() => setIsAddMemberModalOpen(true)}>
                            <UserPlus size={14} /> Add Member
                        </Button>
                    )}
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead>
                            <tr className="border-b border-white/10 light:border-black/5 text-xs text-white/50 light:text-black/50 uppercase tracking-wider bg-black/20 light:bg-black/[0.02]">
                                <th className="p-4 font-black">Employee ID</th>
                                <th className="p-4 font-black">Full Name</th>
                                <th className="p-4 font-black">Role / Title</th>
                                <th className="p-4 font-black">Email</th>
                                <th className="p-4 font-black">Current Status</th>
                                {isAdmin && !isTerminated && <th className="p-4 font-black text-right">Actions</th>}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 light:divide-black/5">
                            {paginatedMembers.map(member => (
                                <tr key={member.id} className="hover:bg-white/[0.02] light:hover:bg-black/[0.02] transition-colors">
                                    <td className="p-4 font-mono text-sm text-white/70 light:text-black/70">{member.id}</td>
                                    <td className="p-4 font-bold text-white light:text-black">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-brand-orange/10 flex items-center justify-center font-bold text-brand-orange text-xs shrink-0">
                                                {member.avatar}
                                            </div>
                                            {member.name}
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <p className="text-white/90 light:text-black/90 capitalize">{member.role}</p>
                                        <p className="text-xs text-white/50 light:text-black/50">{member.title}</p>
                                    </td>
                                    <td className="p-4 text-sm text-white/70 light:text-black/70">{member.email}</td>
                                    <td className="p-4">
                                        <span className={`inline-flex px-2 py-0.5 rounded-full border text-[9px] font-black uppercase tracking-wider ${getStatusColor(member.status || 'active')}`}>
                                            {member.status || 'active'}
                                        </span>
                                    </td>
                                    {isAdmin && !isTerminated && (
                                        <td className="p-4 text-right">
                                            <Button 
                                                variant="outline" 
                                                size="sm" 
                                                className="text-red-400 hover:text-red-300 hover:bg-red-500/10 px-2 border-transparent"
                                                onClick={() => {
                                                    setUserToRemove(member);
                                                    setIsRemoveMemberModalOpen(true);
                                                }}
                                            >
                                                <Trash2 size={16} />
                                            </Button>
                                        </td>
                                    )}
                                </tr>
                            ))}
                            {paginatedMembers.length === 0 && (
                                <tr>
                                    <td colSpan={isAdmin && !isTerminated ? 6 : 5} className="p-12 text-center text-white/50 light:text-black/50">
                                        No team members assigned yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                
                {totalPages > 1 && (
                    <div className="p-4 border-t border-white/10 light:border-black/5 flex justify-end items-center gap-4">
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

            {/* Modals */}
            <Modal 
                isOpen={isChangePmModalOpen} 
                onClose={() => setIsChangePmModalOpen(false)} 
                title={pm ? "Change Project Manager" : "Assign Project Manager"}
            >
                <div className="space-y-4 pt-4">
                    <p className="text-sm text-white/70 light:text-black/70">
                        Select a new Project Manager for <strong>{project.name}</strong>. This action will be logged.
                    </p>
                    <CustomSelect
                        label=""
                        value={selectedUserId}
                        onChange={(val) => setSelectedUserId(val)}
                        options={[
                            { value: "", label: "-- Select Project Manager --" },
                            ...availableStaffForPm.map(s => ({
                                value: s.id,
                                label: `${s.name} (${s.id})`
                            }))
                        ]}
                    />
                    <div className="flex justify-end gap-3 pt-4">
                        <Button variant="outline" onClick={() => setIsChangePmModalOpen(false)}>Cancel</Button>
                        <Button variant="primary" onClick={handleAssignPm} disabled={!selectedUserId}>Confirm</Button>
                    </div>
                </div>
            </Modal>

            <Modal 
                isOpen={isAddMemberModalOpen} 
                onClose={() => setIsAddMemberModalOpen(false)} 
                title="Add Team Member"
            >
                <div className="space-y-4 pt-4">
                    <p className="text-sm text-white/70 light:text-black/70">
                        Select an employee to add to the <strong>{project.name}</strong> team.
                    </p>
                    <CustomSelect
                        label=""
                        value={selectedUserId}
                        onChange={(val) => setSelectedUserId(val)}
                        options={[
                            { value: "", label: "-- Select Team Member --" },
                            ...availableStaffForTeam.map(s => ({
                                value: s.id,
                                label: `${s.name} - ${s.title} (${s.id})`
                            }))
                        ]}
                    />
                    <div className="flex justify-end gap-3 pt-4">
                        <Button variant="outline" onClick={() => setIsAddMemberModalOpen(false)}>Cancel</Button>
                        <Button variant="primary" onClick={handleAddMember} disabled={!selectedUserId}>Confirm</Button>
                    </div>
                </div>
            </Modal>

            <Modal 
                isOpen={isRemoveMemberModalOpen} 
                onClose={() => {
                    setIsRemoveMemberModalOpen(false);
                    setUserToRemove(null);
                }} 
                title="Remove Team Member"
            >
                <div className="space-y-4 pt-4">
                    <p className="text-sm text-white/70 light:text-black/70">
                        Are you sure you want to remove <strong>{userToRemove?.name}</strong> from this project team?
                    </p>
                    <div className="flex justify-end gap-3 pt-4">
                        <Button variant="outline" onClick={() => {
                            setIsRemoveMemberModalOpen(false);
                            setUserToRemove(null);
                        }}>Cancel</Button>
                        <Button variant="danger" onClick={handleRemoveMember}>Confirm</Button>
                    </div>
                </div>
            </Modal>

            <Modal 
                isOpen={isTerminateModalOpen} 
                onClose={() => setIsTerminateModalOpen(false)} 
                title="Terminate Project Group"
            >
                <div className="space-y-4 pt-4">
                    <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
                        <ShieldAlert className="inline-block mb-1 mr-2" size={16} />
                        <strong>Warning:</strong> Are you sure you want to terminate this project group?
                    </div>
                    <p className="text-sm text-white/70 light:text-black/70 leading-relaxed">
                        The system will mark the team status as <strong>Terminated</strong> and prevent any further team modifications. 
                        All historical project data, deliverables, and team associations will be preserved for reference.
                    </p>
                    <div className="flex justify-end gap-3 pt-6">
                        <Button variant="outline" onClick={() => setIsTerminateModalOpen(false)}>Cancel</Button>
                        <Button variant="danger" onClick={handleTerminate}>Confirm Termination</Button>
                    </div>
                </div>
            </Modal>
        </motion.div>
    );
};
