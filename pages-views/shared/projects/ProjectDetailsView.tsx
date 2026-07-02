"use client";

import React, { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useProjectDetails } from './hooks/useProjectDetails';
import { ProjectProgressCard } from './components/ProjectProgressCard';
import { MilestoneRoadmap } from './components/MilestoneRoadmap';
import { DeliverablesTable } from './components/DeliverablesTable';
import { ArrowLeft, PlusCircle, UploadCloud, Link as LinkIcon } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { projectService } from '@/services/projectService';
import { userService } from '@/services/userService';
import { Project, Milestone, Deliverable, User } from '@/types';
import { Modal } from '@/components/shared/Modal';
import { Input } from '@/components/shared/Input';
import { CustomSelect } from '@/components/shared/CustomSelect';
import { Button } from '@/components/shared/Button';
import { DatePicker } from '@/components/shared/DatePicker';

interface ProjectDetailsViewProps {
    projectId: string;
}

export const ProjectDetailsView: React.FC<ProjectDetailsViewProps> = ({ projectId }) => {
    const router = useRouter();
    const pathname = usePathname();
    const { user } = useAuth();
    const { project, loading, setProject } = useProjectDetails(projectId);

    // Manager state
    const isSuperAdmin = user?.role === 'admin';
    const isManager = isSuperAdmin || user?.role === 'pm';
    
    // Super Admin State
    const [staffList, setStaffList] = useState<User[]>([]);
    
    // PM Modal State
    const [isPmModalOpen, setIsPmModalOpen] = useState(false);
    const [selectedPmId, setSelectedPmId] = useState('');
    const [isSubmittingPm, setIsSubmittingPm] = useState(false);

    // Timeline Modal State
    const [isTimelineModalOpen, setIsTimelineModalOpen] = useState(false);
    const [editStartDate, setEditStartDate] = useState('');
    const [editEndDate, setEditEndDate] = useState('');
    const [isSubmittingTimeline, setIsSubmittingTimeline] = useState(false);

    // Status Modal State
    const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
    const [selectedStatus, setSelectedStatus] = useState<Project['status']>('active');
    const [isSubmittingStatus, setIsSubmittingStatus] = useState(false);

    useEffect(() => {
        if (isSuperAdmin) {
            userService.getStaff().then(setStaffList);
        }
    }, [isSuperAdmin]);
    
    // Milestone Modal State
    const [isMilestoneModalOpen, setIsMilestoneModalOpen] = useState(false);
    const [editingMilestoneId, setEditingMilestoneId] = useState<string | null>(null);
    const [milestoneName, setMilestoneName] = useState('');
    const [milestoneDueDate, setMilestoneDueDate] = useState('');
    
    // Confirmation modals for progressing/reverting milestone
    const [isConfirmNextModalOpen, setIsConfirmNextModalOpen] = useState(false);
    const [isConfirmPrevModalOpen, setIsConfirmPrevModalOpen] = useState(false);

    // Deliverable Modal State
    const [isDeliverableModalOpen, setIsDeliverableModalOpen] = useState(false);
    const [editingDeliverableId, setEditingDeliverableId] = useState<string | null>(null);
    const [deliverableName, setDeliverableName] = useState('');
    const [deliverableType, setDeliverableType] = useState('PDF Document');
    const [deliverableVersion, setDeliverableVersion] = useState('');
    const [deliverableUrl, setDeliverableUrl] = useState('');
    
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleBack = () => {
        if (pathname.includes('/staff')) {
            router.push('/staff/projects');
        } else {
            router.push('/client/projects');
        }
    };

    // --- SUPER ADMIN HANDLERS ---
    const openPmModal = () => {
        setSelectedPmId(project?.pmId || '');
        setIsPmModalOpen(true);
    };

    const handleSavePm = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedPmId || !project) return;
        const newPm = staffList.find(s => s.id === selectedPmId);
        if (!newPm) return;
        
        setIsSubmittingPm(true);
        const updatedProject = await projectService.updateProjectManager(
            project.id, 
            newPm.id, 
            newPm.name, 
            user?.name || 'Admin'
        );
        if (updatedProject) {
            setProject(updatedProject);
        }
        setIsSubmittingPm(false);
        setIsPmModalOpen(false);
    };

    const openTimelineModal = () => {
        setEditStartDate(project?.startDate || '');
        setEditEndDate(project?.endDate || '');
        setIsTimelineModalOpen(true);
    };

    const handleSaveTimeline = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editStartDate || !editEndDate || !project) return;
        
        if (new Date(editEndDate) < new Date(editStartDate)) {
            alert('End date cannot be earlier than start date.');
            return;
        }

        setIsSubmittingTimeline(true);
        const updatedProject = await projectService.updateTimeline(
            project.id,
            editStartDate,
            editEndDate,
            user?.name || 'Admin'
        );
        if (updatedProject) {
            setProject(updatedProject);
        }
        setIsSubmittingTimeline(false);
        setIsTimelineModalOpen(false);
    };

    const openStatusModal = () => {
        setSelectedStatus(project?.status || 'active');
        setIsStatusModalOpen(true);
    };

    const handleSaveStatus = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!project || !selectedStatus) return;

        setIsSubmittingStatus(true);
        const updatedProject = await projectService.updateProjectStatus(
            project.id,
            selectedStatus,
            user?.name || 'Staff Member'
        );
        if (updatedProject) {
            setProject(updatedProject);
        }
        setIsSubmittingStatus(false);
        setIsStatusModalOpen(false);
    };

    // --- MILESTONE HANDLERS ---
    const openAddMilestoneModal = () => {
        setEditingMilestoneId(null);
        setMilestoneName('');
        setMilestoneDueDate('');
        setIsMilestoneModalOpen(true);
    };

    const openEditMilestoneModal = (milestone: Milestone) => {
        setEditingMilestoneId(milestone.id);
        setMilestoneName(milestone.name);
        setMilestoneDueDate(milestone.dueDate);
        setIsMilestoneModalOpen(true);
    };

    const handleSaveMilestone = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!milestoneName.trim() || !milestoneDueDate) return;
        setIsSubmitting(true);

        let updatedProject;
        if (editingMilestoneId) {
            // Update existing milestone
            updatedProject = await projectService.updateMilestone(projectId, editingMilestoneId, {
                name: milestoneName,
                dueDate: milestoneDueDate
            }, user?.name || 'Staff Member');
        } else {
            // Add new milestone
            const newMilestone: Milestone = {
                id: `m-${Date.now()}`,
                name: milestoneName,
                dueDate: milestoneDueDate,
                status: 'pending',
                approvedByClient: false
            };
            updatedProject = await projectService.addMilestone(projectId, newMilestone, user?.name || 'Staff Member');
        }

        if (updatedProject) {
            setProject(updatedProject);
        }

        setIsSubmitting(false);
        setIsMilestoneModalOpen(false);
        setMilestoneName('');
        setMilestoneDueDate('');
        setEditingMilestoneId(null);
    };

    const handleDeleteMilestone = async (milestoneId: string) => {
        if (!confirm('Are you sure you want to delete this milestone?')) return;
        const updatedProject = await projectService.deleteMilestone(projectId, milestoneId, user?.name || 'Staff Member');
        if (updatedProject) {
            setProject(updatedProject);
        }
    };

    const handleOpenConfirmNextModal = () => {
        setIsConfirmNextModalOpen(true);
    };

    const handleOpenConfirmPrevModal = () => {
        setIsConfirmPrevModalOpen(true);
    };

    const handleConfirmNextStage = async () => {
        setIsSubmitting(true);
        const updatedProject = await projectService.progressMilestone(projectId, user?.name || 'Staff Member');
        if (updatedProject) {
            setProject(updatedProject);
        }
        setIsSubmitting(false);
        setIsConfirmNextModalOpen(false);
    };

    const handleConfirmPrevStage = async () => {
        setIsSubmitting(true);
        const updatedProject = await projectService.revertMilestone(projectId, user?.name || 'Staff Member');
        if (updatedProject) {
            setProject(updatedProject);
        }
        setIsSubmitting(false);
        setIsConfirmPrevModalOpen(false);
    };

    // --- DELIVERABLE HANDLERS ---
    const openAddDeliverableModal = () => {
        setEditingDeliverableId(null);
        setDeliverableName('');
        setDeliverableType('PDF Document');
        setDeliverableVersion('');
        setDeliverableUrl('');
        setIsDeliverableModalOpen(true);
    };

    const openEditDeliverableModal = (deliverable: Deliverable) => {
        setEditingDeliverableId(deliverable.id);
        setDeliverableName(deliverable.name);
        setDeliverableType(deliverable.fileType);
        setDeliverableVersion(deliverable.version || 'v1.0');
        setDeliverableUrl(deliverable.fileUrl || '');
        setIsDeliverableModalOpen(true);
    };

    const handleSaveDeliverable = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!deliverableName.trim() || !deliverableVersion.trim()) return;
        setIsSubmitting(true);

        const isLink = deliverableType === 'URL Link' || deliverableType === 'Design Link';
        let updatedProject;

        if (editingDeliverableId) {
            updatedProject = await projectService.updateDeliverable(projectId, editingDeliverableId, {
                name: deliverableName,
                fileType: deliverableType,
                version: deliverableVersion,
                fileSize: isLink ? 'Link' : '1.8 MB',
                fileUrl: isLink ? deliverableUrl : undefined
            }, user?.name || 'Staff Member');
        } else {
            const newDeliverable: Deliverable = {
                id: `d-${Date.now()}`,
                name: deliverableName,
                fileType: deliverableType,
                version: deliverableVersion,
                fileSize: isLink ? 'Link' : '1.8 MB',
                fileUrl: isLink ? deliverableUrl : undefined,
                uploadedAt: new Date().toISOString().split('T')[0],
                status: 'pending'
            };
            updatedProject = await projectService.addDeliverable(projectId, newDeliverable, user?.name || 'Staff Member');
        }

        if (updatedProject) {
            setProject(updatedProject);
        }

        setIsSubmitting(false);
        setIsDeliverableModalOpen(false);
        setDeliverableName('');
        setDeliverableVersion('');
        setDeliverableUrl('');
        setEditingDeliverableId(null);
    };

    const handleDeleteDeliverable = async (deliverableId: string) => {
        if (!confirm('Are you sure you want to delete this project deliverable?')) return;
        const updatedProject = await projectService.deleteDeliverable(projectId, deliverableId, user?.name || 'Staff Member');
        if (updatedProject) {
            setProject(updatedProject);
        }
    };

    if (loading) {
        return (
            <div className="space-y-6 text-left">
                <div className="min-h-[400px] flex items-center justify-center text-white/50">
                    <div className="animate-pulse">Loading Project Details...</div>
                </div>
            </div>
        );
    }

    if (!project) {
        return (
            <div className="space-y-6 text-left">
                <div className="min-h-[400px] flex flex-col items-center justify-center text-white/50 gap-4">
                    <p>Project not found.</p>
                    <button 
                        onClick={handleBack}
                        className="text-brand-purple hover:underline"
                    >
                        Return to Projects
                    </button>
                </div>
            </div>
        );
    }

    const isLinkResource = deliverableType === 'URL Link' || deliverableType === 'Design Link';

    return (
        <div className="space-y-6 text-left">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-white light:text-black tracking-tight">Projects & Deliverables</h1>
                    <p className="text-sm text-white/50 light:text-black/50 mt-1">Monitor project health, review deliverables, and approve milestones.</p>
                </div>
            </div>

            <div className="space-y-6">
                <button 
                    onClick={handleBack}
                    className="group flex items-center gap-2 text-sm text-white/50 hover:text-white light:text-black/50 light:hover:text-black transition-colors"
                >
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    Back to Projects List
                </button>

                <ProjectProgressCard 
                    project={project} 
                    onEditManager={isSuperAdmin ? openPmModal : undefined}
                    onEditTimeline={isSuperAdmin ? openTimelineModal : undefined}
                    onEditStatus={isManager ? openStatusModal : undefined}
                />

                <div className="space-y-6">
                    <MilestoneRoadmap 
                        project={project} 
                        actionContent={isManager && (
                            <Button size="sm" onClick={openAddMilestoneModal} className="py-2 px-3 text-[10px] flex items-center gap-1">
                                <PlusCircle size={12} />
                                Add Stage
                            </Button>
                        )}
                        onEditMilestone={isManager ? openEditMilestoneModal : undefined}
                        onDeleteMilestone={isManager ? handleDeleteMilestone : undefined}
                        onNextStage={isManager ? handleOpenConfirmNextModal : undefined}
                        onPreviousStage={isManager ? handleOpenConfirmPrevModal : undefined}
                    />
                    <DeliverablesTable 
                        deliverables={project.deliverables} 
                        actionContent={isManager && (
                            <Button size="sm" variant="outline" onClick={openAddDeliverableModal} className="py-2 px-3 text-[10px] flex items-center gap-1">
                                <PlusCircle size={12} />
                                Upload
                            </Button>
                        )}
                        onEditDeliverable={isManager ? openEditDeliverableModal : undefined}
                        onDeleteDeliverable={isManager ? handleDeleteDeliverable : undefined}
                    />
                </div>
            </div>

            {/* Change Project Manager Modal */}
            <Modal
                isOpen={isPmModalOpen}
                onClose={() => setIsPmModalOpen(false)}
                title="Change Project Manager"
            >
                <form onSubmit={handleSavePm} className="space-y-6 text-left">
                    <div className="space-y-4">
                        <p className="text-sm text-white/70 light:text-black/70">
                            Select a new Project Manager from the list below.
                        </p>
                        <CustomSelect
                            label="New Project Manager"
                            value={selectedPmId}
                            onChange={(val) => setSelectedPmId(val)}
                            options={staffList.map(staff => ({
                                value: staff.id,
                                label: `${staff.name} (${staff.title || staff.role})`
                            }))}
                        />
                        <div className="mt-6 p-4 bg-white/5 border border-white/10 rounded-xl light:bg-black/5 light:border-black/5">
                            <p className="text-sm text-white light:text-black font-medium">Are you sure you want to change the Project Manager for this project?</p>
                        </div>
                    </div>
                    <div className="flex justify-end gap-3 pt-4 border-t border-white/5 light:border-black/5 mt-auto">
                        <Button type="button" variant="outline" onClick={() => setIsPmModalOpen(false)} disabled={isSubmittingPm}>
                            Cancel
                        </Button>
                        <Button type="submit" isLoading={isSubmittingPm}>
                            Confirm Change
                        </Button>
                    </div>
                </form>
            </Modal>

            {/* Update Timeline Modal */}
            <Modal
                isOpen={isTimelineModalOpen}
                onClose={() => setIsTimelineModalOpen(false)}
                title="Update Project Timeline"
            >
                <form onSubmit={handleSaveTimeline} className="space-y-6 text-left flex flex-col min-h-[400px]">
                    <div className="flex-1 space-y-6">
                        <DatePicker
                            label="Project Start Date"
                            value={editStartDate}
                            onChange={(val) => setEditStartDate(val)}
                            required
                        />
                        <DatePicker
                            label="Project End Date"
                            value={editEndDate}
                            onChange={(val) => setEditEndDate(val)}
                            required
                        />
                        <div className="mt-6 p-4 bg-white/5 border border-white/10 rounded-xl light:bg-black/5 light:border-black/5">
                            <p className="text-sm text-white light:text-black font-medium">Are you sure you want to update the project timeline?</p>
                        </div>
                    </div>
                    <div className="flex justify-end gap-3 pt-4 border-t border-white/5 light:border-black/5 mt-auto">
                        <Button type="button" variant="outline" onClick={() => setIsTimelineModalOpen(false)} disabled={isSubmittingTimeline}>
                            Cancel
                        </Button>
                        <Button type="submit" isLoading={isSubmittingTimeline}>
                            Save Changes
                        </Button>
                    </div>
                </form>
            </Modal>

            {/* Add/Edit Milestone Modal */}
            <Modal
                isOpen={isMilestoneModalOpen}
                onClose={() => setIsMilestoneModalOpen(false)}
                title={editingMilestoneId ? "Edit Project Phase" : "Add Project Phase"}
            >
                <form onSubmit={handleSaveMilestone} className="space-y-6 text-left min-h-[450px] flex flex-col">
                    <div className="flex-1 space-y-6">
                        <Input
                            label="Milestone Name / Description"
                            placeholder="e.g. Core API Integration & Testing"
                            value={milestoneName}
                            onChange={(e) => setMilestoneName(e.target.value)}
                            required
                        />

                        <DatePicker
                            label="Due Date Target"
                            value={milestoneDueDate}
                            onChange={(val) => setMilestoneDueDate(val)}
                            required
                        />
                    </div>

                    <div className="flex justify-end gap-3 pt-4 border-t border-white/5 light:border-black/5 mt-auto">
                        <Button type="button" variant="outline" onClick={() => setIsMilestoneModalOpen(false)} disabled={isSubmitting}>
                            Cancel
                        </Button>
                        <Button type="submit" isLoading={isSubmitting}>
                            {editingMilestoneId ? "Save Changes" : "Create Milestone"}
                        </Button>
                    </div>
                </form>
            </Modal>

            {/* Confirm Next Stage Modal */}
            <Modal
                isOpen={isConfirmNextModalOpen}
                onClose={() => setIsConfirmNextModalOpen(false)}
                title="Advance Stage"
            >
                <div className="space-y-6 text-left">
                    <p className="text-sm text-white/70 light:text-black/70 leading-relaxed">
                        Are you sure you want to move the project to the next stage? 
                        <br/><br/>
                        <span className="text-brand-orange text-xs font-bold">Note: Due dates for upcoming milestones may be shifted forward to preserve chronological order if the next milestone's date has passed.</span>
                    </p>
                    <div className="flex justify-end gap-3 pt-4 border-t border-white/5 light:border-black/5">
                        <Button type="button" variant="outline" onClick={() => setIsConfirmNextModalOpen(false)} disabled={isSubmitting}>
                            Cancel
                        </Button>
                        <Button type="button" onClick={handleConfirmNextStage} isLoading={isSubmitting}>
                            Confirm Advance
                        </Button>
                    </div>
                </div>
            </Modal>

            {/* Confirm Previous Stage Modal */}
            <Modal
                isOpen={isConfirmPrevModalOpen}
                onClose={() => setIsConfirmPrevModalOpen(false)}
                title="Revert Stage"
            >
                <div className="space-y-6 text-left">
                    <p className="text-sm text-white/70 light:text-black/70 leading-relaxed">
                        Are you sure you want to move this project back to the previous stage?
                    </p>
                    <div className="flex justify-end gap-3 pt-4 border-t border-white/5 light:border-black/5">
                        <Button type="button" variant="outline" onClick={() => setIsConfirmPrevModalOpen(false)} disabled={isSubmitting}>
                            Cancel
                        </Button>
                        <Button type="button" onClick={handleConfirmPrevStage} isLoading={isSubmitting}>
                            Confirm Revert
                        </Button>
                    </div>
                </div>
            </Modal>

            {/* Submit/Edit Deliverable Modal */}
            <Modal
                isOpen={isDeliverableModalOpen}
                onClose={() => setIsDeliverableModalOpen(false)}
                title={editingDeliverableId ? "Edit Project Deliverable" : "Submit Project Deliverable"}
            >
                <form onSubmit={handleSaveDeliverable} className="space-y-6 text-left min-h-[480px] flex flex-col">
                    <Input
                        label="Deliverable Resource Name"
                        placeholder="e.g. Production Release Guide v1.0.pdf"
                        value={deliverableName}
                        onChange={(e) => setDeliverableName(e.target.value)}
                        required
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <CustomSelect
                            label="Resource Type"
                            value={deliverableType}
                            onChange={(val) => setDeliverableType(val)}
                            options={[
                                { value: "PDF Document", label: "PDF Document" },
                                { value: "ZIP Archive", label: "ZIP Archive" },
                                { value: "URL Link", label: "Staging URL Link" },
                                { value: "Design Link", label: "Figma Design Link" }
                            ]}
                        />

                        <Input
                            label="Version"
                            placeholder="e.g. v1.0, Final, Draft 1"
                            value={deliverableVersion}
                            onChange={(e) => setDeliverableVersion(e.target.value)}
                            required
                        />
                    </div>

                    {/* Dynamic Upload Fields */}
                    <div className="flex-1">
                        {isLinkResource ? (
                            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <Input
                                    label="Resource URL"
                                    placeholder="https://..."
                                    value={deliverableUrl}
                                    onChange={(e) => setDeliverableUrl(e.target.value)}
                                    type="url"
                                    required
                                />
                                <p className="text-xs text-white/40 light:text-black/40 mt-2 flex items-center gap-1">
                                    <LinkIcon size={12} />
                                    Ensure the link is accessible by the client.
                                </p>
                            </div>
                        ) : (
                            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <label className="block text-xs font-bold text-white/50 light:text-black/50 uppercase tracking-wider mb-2">
                                    Upload File
                                </label>
                                <div className="border-2 border-dashed border-white/20 light:border-black/20 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:border-brand-purple hover:bg-brand-purple/5 transition-all cursor-pointer group">
                                    <div className="w-12 h-12 rounded-full bg-white/5 light:bg-black/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                        <UploadCloud size={24} className="text-white/70 light:text-black/70 group-hover:text-brand-purple transition-colors" />
                                    </div>
                                    <h4 className="text-sm font-bold text-white light:text-black mb-1">
                                        {editingDeliverableId ? "Replace uploaded file" : "Drag & Drop your file here"}
                                    </h4>
                                    <p className="text-xs text-white/50 light:text-black/50 mb-4">or click to browse from your computer</p>
                                    <Button type="button" variant="outline" size="sm" className="pointer-events-none">
                                        Browse Files
                                    </Button>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="flex justify-end gap-3 pt-4 border-t border-white/5 light:border-black/5 mt-auto">
                        <Button type="button" variant="outline" onClick={() => setIsDeliverableModalOpen(false)} disabled={isSubmitting}>
                            Cancel
                        </Button>
                        <Button type="submit" isLoading={isSubmitting}>
                            {editingDeliverableId ? "Save Changes" : "Upload Deliverable"}
                        </Button>
                    </div>
                </form>
            </Modal>

            {/* Change Project Status Modal */}
            <Modal
                isOpen={isStatusModalOpen}
                onClose={() => setIsStatusModalOpen(false)}
                title="Change Project Status"
            >
                <form onSubmit={handleSaveStatus} className="space-y-6 text-left">
                    <div className="space-y-4">
                        <p className="text-sm text-white/70 light:text-black/70">
                            Select the new status for this project.
                        </p>
                        <CustomSelect
                            label="Project Status"
                            value={selectedStatus}
                            onChange={(val) => setSelectedStatus(val as Project['status'])}
                            options={[
                                { value: 'active', label: 'Active' },
                                { value: 'delayed', label: 'Delayed' },
                                { value: 'completed', label: 'Completed' }
                            ]}
                        />
                        <div className="mt-6 p-4 bg-brand-orange/5 border border-brand-orange/20 rounded-xl light:bg-brand-orange/10 light:border-brand-orange/30">
                            <p className="text-sm text-brand-orange font-bold">Are you sure you want to change this project's status?</p>
                            <p className="text-xs text-white/60 light:text-black/60 mt-2">This change will immediately propagate globally across all portals.</p>
                        </div>
                    </div>
                    <div className="flex justify-end gap-3 pt-4 border-t border-white/5 light:border-black/5 mt-auto">
                        <Button type="button" variant="outline" onClick={() => setIsStatusModalOpen(false)} disabled={isSubmittingStatus}>
                            Cancel
                        </Button>
                        <Button type="submit" isLoading={isSubmittingStatus}>
                            Confirm
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};
