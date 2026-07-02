"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { projectService } from '@/services/projectService';
import { userService } from '@/services/userService';
import { User, Project } from '@/types';
import { Input } from '@/components/shared/Input';
import { Button } from '@/components/shared/Button';
import { Modal } from '@/components/shared/Modal';
import { ArrowLeft, Search, X, UploadCloud, Calendar, Building2, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock ID Formatters
const formatClientId = (index: number) => `CLT-${String(index + 1).padStart(3, '0')}`;
const formatEmployeeId = (index: number) => `EMP-${String(index + 1).padStart(3, '0')}`;

interface FormattedClient {
    id: string;
    displayId: string;
    name: string;
    contact: string;
}

interface FormattedStaff extends User {
    displayId: string;
}

export const ProjectRegistrationView: React.FC = () => {
    const router = useRouter();

    const [clients, setClients] = useState<FormattedClient[]>([]);
    const [pms, setPms] = useState<FormattedStaff[]>([]);
    const [devs, setDevs] = useState<FormattedStaff[]>([]);

    const [loading, setLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Form State
    const [projectName, setProjectName] = useState('');
    const [projectDesc, setProjectDesc] = useState('');
    
    // Autosuggest State - Client
    const [clientSearch, setClientSearch] = useState('');
    const [selectedClient, setSelectedClient] = useState<FormattedClient | null>(null);
    const [showClientSuggest, setShowClientSuggest] = useState(false);

    // Autosuggest State - PM
    const [pmSearch, setPmSearch] = useState('');
    const [selectedPm, setSelectedPm] = useState<FormattedStaff | null>(null);
    const [showPmSuggest, setShowPmSuggest] = useState(false);

    // Autosuggest State - Team
    const [teamSearch, setTeamSearch] = useState('');
    const [selectedTeam, setSelectedTeam] = useState<FormattedStaff[]>([]);
    const [showTeamSuggest, setShowTeamSuggest] = useState(false);

    // Timeline
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [timelineError, setTimelineError] = useState('');

    // Confirmation Modals
    const [showCancelConfirm, setShowCancelConfirm] = useState(false);
    const [showSaveConfirm, setShowSaveConfirm] = useState(false);

    useEffect(() => {
        const loadData = async () => {
            const [rawClients, rawStaff] = await Promise.all([
                userService.getClients(),
                userService.getStaff()
            ]);

            const formattedClients = rawClients.map((c, i) => ({
                id: c.id,
                displayId: formatClientId(i),
                name: c.name,
                contact: c.contact
            }));

            const formattedStaff = rawStaff.map((s, i) => ({
                ...s,
                displayId: formatEmployeeId(i)
            }));

            setClients(formattedClients);
            setPms(formattedStaff.filter(s => s.role === 'pm' || s.role === 'admin'));
            setDevs(formattedStaff.filter(s => s.role === 'developer'));
            
            setLoading(false);
        };
        loadData();
    }, []);

    useEffect(() => {
        if (startDate && endDate) {
            if (new Date(endDate) < new Date(startDate)) {
                setTimelineError('End Date cannot be earlier than Start Date.');
            } else {
                setTimelineError('');
            }
        }
    }, [startDate, endDate]);

    const isDirty = projectName || projectDesc || selectedClient || selectedPm || selectedTeam.length > 0 || startDate || endDate;

    const handleCancelClick = () => {
        if (isDirty) {
            setShowCancelConfirm(true);
        } else {
            router.push('/staff/projects');
        }
    };

    const handleSaveClick = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedClient || !selectedPm || timelineError) return;
        setShowSaveConfirm(true);
    };

    const submitProject = async () => {
        if (!selectedClient || !selectedPm) return;
        setIsSubmitting(true);
        
        const newProject: Project = {
            id: '', // Will be assigned by backend / projectService
            name: projectName,
            clientId: selectedClient.id,
            clientName: selectedClient.name,
            description: projectDesc,
            status: 'active',
            budget: 'TBD',
            startDate,
            endDate,
            pmId: selectedPm.id,
            pmName: selectedPm.name,
            developerIds: selectedTeam.map(t => t.id),
            milestones: [
                { id: `m-${Date.now()}-1`, name: 'Project Kickoff', dueDate: startDate, status: 'completed', approvedByClient: true, approvedAt: new Date().toISOString() },
                { id: `m-${Date.now()}-2`, name: 'Initial Delivery', dueDate: endDate, status: 'pending', approvedByClient: false }
            ],
            deliverables: [],
            lastUpdated: new Date().toISOString().split('T')[0]
        };

        await projectService.addProject(newProject);
        setIsSubmitting(false);
        setShowSaveConfirm(false);
        router.push('/staff/projects');
    };

    // Filters
    const filteredClients = clients.filter(c => 
        c.name.toLowerCase().includes(clientSearch.toLowerCase()) || 
        c.displayId.toLowerCase().includes(clientSearch.toLowerCase())
    );

    const filteredPms = pms.filter(p => 
        p.name.toLowerCase().includes(pmSearch.toLowerCase()) || 
        p.displayId.toLowerCase().includes(pmSearch.toLowerCase())
    );

    const filteredDevs = devs.filter(d => 
        (d.name.toLowerCase().includes(teamSearch.toLowerCase()) || 
        d.displayId.toLowerCase().includes(teamSearch.toLowerCase())) &&
        !selectedTeam.find(st => st.id === d.id)
    );

    if (loading) {
        return (
            <div className="min-h-[400px] flex items-center justify-center text-white/50">
                <div className="animate-pulse">Loading Registry...</div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8 text-left pb-10">
            <div className="flex items-center gap-4">
                <button 
                    onClick={handleCancelClick}
                    className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:bg-white/10 hover:text-white transition-all light:bg-black/5 light:border-black/5 light:text-black/50 light:hover:bg-black/10 light:hover:text-black"
                >
                    <ArrowLeft size={16} />
                </button>
                <div>
                    <h1 className="text-3xl font-black text-white light:text-black tracking-tight">Register New Project</h1>
                    <p className="text-sm text-white/50 light:text-black/50 mt-1">Initialize a new client engagement workflow.</p>
                </div>
            </div>

            <form onSubmit={handleSaveClick} className="space-y-6">
                
                {/* Basic Information */}
                <div className="bg-[#030307]/50 border border-white/5 rounded-[28px] p-6 lg:p-8 space-y-6 light:bg-black/[0.01] light:border-black/5">
                    <h2 className="text-xl font-bold text-white light:text-black flex items-center gap-2 mb-2">
                        <span className="w-8 h-8 rounded-lg bg-brand-purple/20 text-brand-purple flex items-center justify-center"><Building2 size={16} /></span>
                        Basic Information
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input 
                            label="Project Name"
                            placeholder="e.g. NextGen Web Portal"
                            value={projectName}
                            onChange={(e) => setProjectName(e.target.value)}
                            required
                        />
                    </div>
                    <Input 
                        label="Project Description (Optional)"
                        placeholder="Detailed project scope or summary..."
                        value={projectDesc}
                        onChange={(e) => setProjectDesc(e.target.value)}
                        isTextArea
                    />
                </div>

                {/* Assignment Setup */}
                <div className="bg-[#030307]/50 border border-white/5 rounded-[28px] p-6 lg:p-8 space-y-6 light:bg-black/[0.01] light:border-black/5">
                    <h2 className="text-xl font-bold text-white light:text-black flex items-center gap-2 mb-2">
                        <span className="w-8 h-8 rounded-lg bg-brand-magenta/20 text-brand-magenta flex items-center justify-center"><Users size={16} /></span>
                        Assignment Setup
                    </h2>
                    
                    <div className="space-y-6">
                        {/* Client Select */}
                        <div className="relative">
                            <label className="block text-xs font-bold uppercase tracking-widest text-white/40 light:text-black/40 mb-2">Client Reference *</label>
                            {selectedClient ? (
                                <div className="flex items-center justify-between bg-white/[0.02] border border-white/10 rounded-xl p-3 light:bg-black/[0.02] light:border-black/10">
                                    <div className="flex items-center gap-3">
                                        <span className="text-[10px] font-black tracking-widest bg-brand-orange/20 text-brand-orange px-2 py-1 rounded-md">{selectedClient.displayId}</span>
                                        <span className="font-bold text-white light:text-black">{selectedClient.name}</span>
                                    </div>
                                    <button type="button" onClick={() => setSelectedClient(null)} className="text-white/40 hover:text-red-400 p-1 rounded-md"><X size={14}/></button>
                                </div>
                            ) : (
                                <div>
                                    <div className="relative flex items-center">
                                        <Search size={14} className="absolute left-3 text-white/40" />
                                        <input
                                            type="text"
                                            className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-3 pl-9 pr-4 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/50 light:bg-black/[0.02] light:border-black/10 light:text-black light:placeholder:text-black/30"
                                            placeholder="Search by Client ID or Name..."
                                            value={clientSearch}
                                            onChange={(e) => { setClientSearch(e.target.value); setShowClientSuggest(true); }}
                                            onFocus={() => setShowClientSuggest(true)}
                                            onBlur={() => setTimeout(() => setShowClientSuggest(false), 200)}
                                            required
                                        />
                                    </div>
                                    <AnimatePresence>
                                        {showClientSuggest && clientSearch.length > 0 && (
                                            <motion.div 
                                                initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                                                className="absolute z-10 w-full mt-2 bg-[#0a0a0f] border border-white/10 rounded-xl overflow-hidden shadow-2xl light:bg-white light:border-black/10"
                                            >
                                                {filteredClients.map(c => (
                                                    <div 
                                                        key={c.id} 
                                                        className="px-4 py-3 hover:bg-white/5 cursor-pointer flex items-center gap-3 light:hover:bg-black/5"
                                                        onClick={() => { setSelectedClient(c); setClientSearch(''); setShowClientSuggest(false); }}
                                                    >
                                                        <span className="text-[10px] font-black tracking-widest bg-brand-orange/20 text-brand-orange px-2 py-1 rounded-md">{c.displayId}</span>
                                                        <span className="font-bold text-white text-sm light:text-black">{c.name}</span>
                                                    </div>
                                                ))}
                                                {filteredClients.length === 0 && (
                                                    <div className="px-4 py-3 text-sm text-white/40 light:text-black/40 italic">No clients found.</div>
                                                )}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            )}
                        </div>

                        {/* PM Select */}
                        <div className="relative">
                            <label className="block text-xs font-bold uppercase tracking-widest text-white/40 light:text-black/40 mb-2">Project Manager *</label>
                            {selectedPm ? (
                                <div className="flex items-center justify-between bg-white/[0.02] border border-white/10 rounded-xl p-3 light:bg-black/[0.02] light:border-black/10">
                                    <div className="flex items-center gap-3">
                                        <span className="text-[10px] font-black tracking-widest bg-brand-purple/20 text-brand-purple px-2 py-1 rounded-md">{selectedPm.displayId}</span>
                                        <span className="font-bold text-white light:text-black">{selectedPm.name}</span>
                                    </div>
                                    <button type="button" onClick={() => setSelectedPm(null)} className="text-white/40 hover:text-red-400 p-1 rounded-md"><X size={14}/></button>
                                </div>
                            ) : (
                                <div>
                                    <div className="relative flex items-center">
                                        <Search size={14} className="absolute left-3 text-white/40" />
                                        <input
                                            type="text"
                                            className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-3 pl-9 pr-4 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/50 light:bg-black/[0.02] light:border-black/10 light:text-black light:placeholder:text-black/30"
                                            placeholder="Search PM by Employee ID or Name..."
                                            value={pmSearch}
                                            onChange={(e) => { setPmSearch(e.target.value); setShowPmSuggest(true); }}
                                            onFocus={() => setShowPmSuggest(true)}
                                            onBlur={() => setTimeout(() => setShowPmSuggest(false), 200)}
                                            required
                                        />
                                    </div>
                                    <AnimatePresence>
                                        {showPmSuggest && pmSearch.length > 0 && (
                                            <motion.div 
                                                initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                                                className="absolute z-10 w-full mt-2 bg-[#0a0a0f] border border-white/10 rounded-xl overflow-hidden shadow-2xl light:bg-white light:border-black/10"
                                            >
                                                {filteredPms.map(p => (
                                                    <div 
                                                        key={p.id} 
                                                        className="px-4 py-3 hover:bg-white/5 cursor-pointer flex items-center gap-3 light:hover:bg-black/5"
                                                        onClick={() => { setSelectedPm(p); setPmSearch(''); setShowPmSuggest(false); }}
                                                    >
                                                        <span className="text-[10px] font-black tracking-widest bg-brand-purple/20 text-brand-purple px-2 py-1 rounded-md">{p.displayId}</span>
                                                        <span className="font-bold text-white text-sm light:text-black">{p.name} <span className="text-white/40 font-normal ml-2">({p.title})</span></span>
                                                    </div>
                                                ))}
                                                {filteredPms.length === 0 && (
                                                    <div className="px-4 py-3 text-sm text-white/40 light:text-black/40 italic">No PMs found.</div>
                                                )}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            )}
                        </div>

                        {/* Team Select (Multi) */}
                        <div className="relative">
                            <label className="block text-xs font-bold uppercase tracking-widest text-white/40 light:text-black/40 mb-2">Team Members</label>
                            
                            <div className="flex flex-wrap gap-2 mb-3">
                                {selectedTeam.map(t => (
                                    <div key={t.id} className="flex items-center gap-2 bg-white/[0.05] border border-white/10 rounded-lg py-1.5 px-3 light:bg-black/[0.05] light:border-black/10">
                                        <span className="text-[9px] font-black tracking-widest text-white/40 light:text-black/40">{t.displayId}</span>
                                        <span className="text-xs font-bold text-white light:text-black">{t.name}</span>
                                        <button type="button" onClick={() => setSelectedTeam(prev => prev.filter(x => x.id !== t.id))} className="text-white/40 hover:text-red-400 ml-1"><X size={12}/></button>
                                    </div>
                                ))}
                            </div>

                            <div className="relative flex items-center">
                                <Search size={14} className="absolute left-3 text-white/40" />
                                <input
                                    type="text"
                                    className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-3 pl-9 pr-4 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/50 light:bg-black/[0.02] light:border-black/10 light:text-black light:placeholder:text-black/30"
                                    placeholder="Search developers to add..."
                                    value={teamSearch}
                                    onChange={(e) => { setTeamSearch(e.target.value); setShowTeamSuggest(true); }}
                                    onFocus={() => setShowTeamSuggest(true)}
                                    onBlur={() => setTimeout(() => setShowTeamSuggest(false), 200)}
                                />
                            </div>
                            <AnimatePresence>
                                {showTeamSuggest && teamSearch.length > 0 && (
                                    <motion.div 
                                        initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                                        className="absolute z-10 w-full mt-2 bg-[#0a0a0f] border border-white/10 rounded-xl overflow-hidden shadow-2xl light:bg-white light:border-black/10"
                                    >
                                        {filteredDevs.map(d => (
                                            <div 
                                                key={d.id} 
                                                className="px-4 py-3 hover:bg-white/5 cursor-pointer flex items-center gap-3 light:hover:bg-black/5"
                                                onClick={() => { setSelectedTeam(prev => [...prev, d]); setTeamSearch(''); setShowTeamSuggest(false); }}
                                            >
                                                <span className="text-[10px] font-black tracking-widest bg-white/10 text-white/60 px-2 py-1 rounded-md light:bg-black/10 light:text-black/60">{d.displayId}</span>
                                                <span className="font-bold text-white text-sm light:text-black">{d.name} <span className="text-white/40 font-normal ml-2">({d.title})</span></span>
                                            </div>
                                        ))}
                                        {filteredDevs.length === 0 && (
                                            <div className="px-4 py-3 text-sm text-white/40 light:text-black/40 italic">No matching developers available.</div>
                                        )}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>

                {/* Timeline */}
                <div className="bg-[#030307]/50 border border-white/5 rounded-[28px] p-6 lg:p-8 space-y-6 light:bg-black/[0.01] light:border-black/5">
                    <h2 className="text-xl font-bold text-white light:text-black flex items-center gap-2 mb-2">
                        <span className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-500 flex items-center justify-center"><Calendar size={16} /></span>
                        Timeline Planning
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input 
                            label="Start Date"
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            required
                        />
                        <Input 
                            label="End Date"
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            required
                        />
                    </div>
                    {timelineError && (
                        <p className="text-red-400 text-xs font-bold bg-red-500/10 border border-red-500/20 p-3 rounded-lg">{timelineError}</p>
                    )}
                </div>

                {/* Resource Documents */}
                <div className="bg-[#030307]/50 border border-white/5 rounded-[28px] p-6 lg:p-8 space-y-6 light:bg-black/[0.01] light:border-black/5">
                    <h2 className="text-xl font-bold text-white light:text-black flex items-center gap-2 mb-2">
                        <span className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-500 flex items-center justify-center"><UploadCloud size={16} /></span>
                        Resource Documents (Optional)
                    </h2>
                    <div className="border-2 border-dashed border-white/10 rounded-2xl p-10 flex flex-col items-center justify-center text-center hover:bg-white/[0.02] transition-colors cursor-pointer light:border-black/10 light:hover:bg-black/[0.02]">
                        <UploadCloud size={32} className="text-white/20 mb-4 light:text-black/20" />
                        <p className="text-sm font-bold text-white light:text-black">Drag and drop documents here</p>
                        <p className="text-xs text-white/40 mt-1 light:text-black/40">Support for PDF, DOCX, Spreadsheets, and Images (Max 15MB)</p>
                    </div>
                </div>

                <div className="flex items-center justify-end gap-4 pt-4">
                    <Button type="button" variant="outline" onClick={handleCancelClick}>Cancel</Button>
                    <Button type="submit" disabled={!selectedClient || !selectedPm || !!timelineError}>
                        Review & Register Project
                    </Button>
                </div>
            </form>

            <Modal isOpen={showCancelConfirm} onClose={() => setShowCancelConfirm(false)} title="Discard Registration">
                <div className="space-y-6">
                    <p className="text-sm text-white/70 light:text-black/70">You have unsaved changes. Are you sure you want to leave this page and discard the project registration?</p>
                    <div className="flex justify-end gap-3 pt-4 border-t border-white/5 light:border-black/5">
                        <Button variant="outline" onClick={() => setShowCancelConfirm(false)}>Stay</Button>
                        <Button onClick={() => router.push('/staff/projects')} className="!bg-red-500/20 !text-red-400 hover:!bg-red-500/30 !border-transparent">Discard Changes</Button>
                    </div>
                </div>
            </Modal>

            <Modal isOpen={showSaveConfirm} onClose={() => setShowSaveConfirm(false)} title="Confirm Registration">
                <div className="space-y-6">
                    <p className="text-sm text-white/70 light:text-black/70">Are you sure you want to create this project with the provided details?</p>
                    <div className="bg-white/5 border border-white/10 p-4 rounded-xl light:bg-black/5 light:border-black/10">
                        <p className="text-xs text-white/40 light:text-black/40 font-bold uppercase tracking-widest mb-1">Project Target</p>
                        <p className="font-black text-lg text-white light:text-black">{projectName}</p>
                    </div>
                    <div className="flex justify-end gap-3 pt-4 border-t border-white/5 light:border-black/5">
                        <Button variant="outline" onClick={() => setShowSaveConfirm(false)}>Cancel</Button>
                        <Button onClick={submitProject} isLoading={isSubmitting}>Create Project</Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};
