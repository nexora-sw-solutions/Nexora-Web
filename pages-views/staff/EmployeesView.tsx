"use client";

import React, { useState, useEffect } from 'react';
import { userService } from '@/services/userService';
import { Card } from '@/components/shared/Card';
import { Button } from '@/components/shared/Button';
import { Modal } from '@/components/shared/Modal';
import { Input } from '@/components/shared/Input';
import { Table } from '@/components/shared/Table';
import { User, UserRole } from '@/types';
import { useAuth } from '@/context/AuthContext';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
    PlusCircle, Search, Mail, 
    Phone, Calendar, Check, ChevronLeft, ChevronRight, Edit2, AlertTriangle, Building2, Briefcase
} from 'lucide-react';
import { COMPANY_NAME } from '@/constants/company';
import { CustomSelect } from '@/components/shared/CustomSelect';
import { motion, AnimatePresence } from 'framer-motion';

const staffSchema = z.object({
    name: z.string().min(3, 'Name must be at least 3 characters'),
    title: z.string().min(3, 'Position Title must be at least 3 characters'),
    department: z.string().optional(),
    email: z.string().min(1, 'Email is required').email('Invalid email address'),
    phone: z.string().min(1, 'Phone is required'),
    role: z.enum(['admin', 'pm', 'developer'])
});

const editStaffSchema = staffSchema.extend({
    status: z.enum(['active', 'inactive'])
});

type StaffFormValues = z.infer<typeof staffSchema>;
type EditStaffFormValues = z.infer<typeof editStaffSchema>;

export const EmployeesView: React.FC = () => {
    const { user: currentUser } = useAuth();
    const [staffList, setStaffList] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const ITEMS_PER_PAGE = 10;
    
    // Register Modal state
    const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
    const [isRegistering, setIsRegistering] = useState(false);
    
    // Member Details/Edit Modal state
    const [selectedMember, setSelectedMember] = useState<User | null>(null);
    const [isEditingMember, setIsEditingMember] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);

    // Confirmation Modals
    const [isConfirmingSave, setIsConfirmingSave] = useState(false);
    const [isConfirmingDiscard, setIsConfirmingDiscard] = useState(false);
    
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    
    useEffect(() => {
        const fetchStaff = async () => {
            setLoading(true);
            const data = await userService.getStaff();
            setStaffList(data);
            setLoading(false);
        };
        fetchStaff();
    }, []);

    // Registration Form
    const { register: registerNew, control: controlNew, handleSubmit: handleRegisterSubmit, formState: { errors: registerErrors }, reset: resetRegister } = useForm<StaffFormValues>({
        resolver: zodResolver(staffSchema),
        defaultValues: {
            name: '',
            title: '',
            department: '',
            email: '',
            phone: '',
            role: 'developer'
        }
    });

    // Edit Form
    const { register: registerEdit, control: controlEdit, handleSubmit: handleEditSubmit, formState: { errors: editErrors, isDirty }, reset: resetEdit, getValues: getEditValues } = useForm<EditStaffFormValues>({
        resolver: zodResolver(editStaffSchema)
    });

    const onRegister = async (data: StaffFormValues) => {
        setIsRegistering(true);
        const newMember: Partial<User> = {
            ...data,
            joinedDate: new Date().toISOString().split('T')[0],
            status: 'active',
            avatar: data.name.split(' ').map(n => n[0]).join('').toUpperCase()
        };
        const addedStaff = await userService.addUser(newMember as User);
        setStaffList(prev => [...prev, addedStaff]);
        setIsRegistering(false);
        setIsRegisterModalOpen(false);
        setSuccessMessage(`Team member ${data.name} successfully registered.`);
        resetRegister();
        setTimeout(() => setSuccessMessage(null), 4000);
    };

    const handleRowClick = (member: User) => {
        setSelectedMember(member);
        setIsEditingMember(false);
    };

    const startEditing = () => {
        if (!selectedMember) return;
        resetEdit({
            name: selectedMember.name,
            title: selectedMember.title || '',
            department: selectedMember.department || '',
            email: selectedMember.email,
            phone: selectedMember.phone || '',
            role: selectedMember.role as 'admin' | 'pm' | 'developer',
            status: selectedMember.status || 'active'
        });
        setIsEditingMember(true);
    };

    const attemptCloseDetails = () => {
        if (isEditingMember && isDirty) {
            setIsConfirmingDiscard(true);
        } else {
            setSelectedMember(null);
            setIsEditingMember(false);
        }
    };

    const confirmDiscard = () => {
        setIsConfirmingDiscard(false);
        setSelectedMember(null);
        setIsEditingMember(false);
    };

    const attemptSave = (data: EditStaffFormValues) => {
        setIsConfirmingSave(true);
    };

    const confirmSave = async () => {
        if (!selectedMember) return;
        setIsConfirmingSave(false);
        setIsUpdating(true);
        
        const data = getEditValues();
        const updatedMember = await userService.updateUser(selectedMember.id, {
            ...data,
            avatar: data.name.split(' ').map(n => n[0]).join('').toUpperCase()
        });

        setStaffList(prev => prev.map(s => s.id === updatedMember.id ? updatedMember : s));
        setSelectedMember(updatedMember);
        setIsUpdating(false);
        setIsEditingMember(false);
        setSuccessMessage(`Team member ${updatedMember.name} updated successfully.`);
        setTimeout(() => setSuccessMessage(null), 4000);
    };

    // Table pagination
    const filteredStaff = staffList.filter(s => 
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.email.toLowerCase().includes(searchQuery.toLowerCase())
    );
    const totalPages = Math.max(1, Math.ceil(filteredStaff.length / ITEMS_PER_PAGE));
    const paginatedStaff = filteredStaff.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

    const handleSearchChange = (val: string) => {
        setSearchQuery(val);
        setCurrentPage(1);
    };

    const getRoleBadge = (role: UserRole) => {
        const labels = { admin: 'Super Admin', pm: 'Project Manager', developer: 'Developer', client: 'Client' };
        const colors = {
            admin: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
            pm: 'bg-brand-purple/10 text-brand-purple border border-brand-purple/20',
            developer: 'bg-brand-orange/10 text-brand-orange border border-brand-orange/20',
            client: 'bg-white/5 text-white/50 border border-white/10'
        };
        return (
            <span className={`inline-flex px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider ${colors[role]}`}>
                {labels[role]}
            </span>
        );
    };

    const columns = [
        {
            header: 'Employee ID',
            key: 'id',
            render: (s: User) => <span className="font-bold text-xs text-white/40 light:text-black/40">#{s.id.replace('usr-', '')}</span>
        },
        {
            header: 'Profile',
            key: 'avatar',
            render: (s: User) => (
                <div className="w-8 h-8 rounded-lg bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-brand-purple font-black text-xs shrink-0">
                    {s.avatar}
                </div>
            )
        },
        {
            header: 'Full Name',
            key: 'name',
            render: (s: User) => <span className="font-bold text-sm text-white light:text-black">{s.name}</span>
        },
        {
            header: 'Job Title',
            key: 'title',
            render: (s: User) => <span className="text-xs text-white/60 light:text-black/60">{s.title || '—'}</span>
        },
        {
            header: 'Department',
            key: 'department',
            render: (s: User) => <span className="text-xs text-white/60 light:text-black/60">{s.department || '—'}</span>
        },
        {
            header: 'Email',
            key: 'email',
            render: (s: User) => <span className="text-xs text-white/80 light:text-black/80">{s.email}</span>
        },
        {
            header: 'Contact',
            key: 'phone',
            render: (s: User) => <span className="text-xs text-white/60 light:text-black/60">{s.phone || '—'}</span>
        },
        {
            header: 'Status',
            key: 'status',
            render: (s: User) => (
                <span className={`inline-flex px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-widest ${
                    s.status === 'active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                }`}>
                    {s.status || 'Active'}
                </span>
            )
        },
        {
            header: 'Joined Date',
            key: 'joinedDate',
            render: (s: User) => <span className="text-xs text-white/50 light:text-black/50">{s.joinedDate || '—'}</span>
        }
    ];

    const isSuperAdmin = currentUser?.role === 'admin';

    return (
        <div className="space-y-6 text-left">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-white light:text-black tracking-tight">Team Directory</h1>
                    <p className="text-sm text-white/50 light:text-black/50 mt-1">Access contact details, manage operation roles, and onboard engineering staff.</p>
                </div>
                {isSuperAdmin && (
                    <Button
                        onClick={() => setIsRegisterModalOpen(true)}
                        className="flex items-center gap-2"
                    >
                        <PlusCircle size={14} />
                        Register Specialist
                    </Button>
                )}
            </div>

            {/* Success notice */}
            <AnimatePresence>
                {successMessage && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-2xl flex items-center gap-3 text-xs font-bold"
                    >
                        <Check size={16} className="shrink-0" />
                        <span>{successMessage}</span>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Filter control */}
            <div className="flex justify-end">
                <div className="relative w-full sm:w-72">
                    <div className="flex items-center gap-2 px-3 py-2 bg-white/5 border border-white/10 rounded-2xl light:bg-black/5 light:border-black/5 focus-within:border-brand-purple/50 transition-all">
                        <Search size={14} className="text-white/40 light:text-black/40" />
                        <input
                            type="text"
                            placeholder="Filter staff list..."
                            value={searchQuery}
                            onChange={(e) => handleSearchChange(e.target.value)}
                            className="bg-transparent text-xs font-bold text-white light:text-black placeholder-white/30 light:placeholder-black/30 focus:outline-none w-full"
                        />
                    </div>
                </div>
            </div>

            {/* Table of Staff */}
            <div className="space-y-4">
                <Card className="p-4" glowVariant="purple">
                    <Table
                        columns={columns}
                        data={paginatedStaff}
                        onRowClick={handleRowClick}
                        emptyMessage="No team members found."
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
                                onClick={() => setCurrentPage(p => p - 1)}
                                disabled={currentPage === 1}
                                className="px-2"
                            >
                                <ChevronLeft size={16} />
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setCurrentPage(p => p + 1)}
                                disabled={currentPage === totalPages}
                                className="px-2"
                            >
                                <ChevronRight size={16} />
                            </Button>
                        </div>
                    </div>
                )}
            </div>

            {/* Register Specialist Modal */}
            <Modal
                isOpen={isRegisterModalOpen}
                onClose={() => setIsRegisterModalOpen(false)}
                title="Register Operational Specialist"
            >
                <form onSubmit={handleRegisterSubmit(onRegister)} className="space-y-5 text-left">
                    <Input
                        label="Specialist Full Name"
                        placeholder="e.g. Elena Rostova"
                        error={registerErrors.name?.message}
                        {...registerNew('name')}
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                            label="Corporate Position Title"
                            placeholder="e.g. Senior Backend Engineer"
                            error={registerErrors.title?.message}
                            {...registerNew('title')}
                        />
                        <Input
                            label="Department"
                            placeholder="e.g. Engineering"
                            error={registerErrors.department?.message}
                            {...registerNew('department')}
                        />
                        <div className="space-y-1.5 sm:col-span-2">
                            <Controller
                                name="role"
                                control={controlNew}
                                render={({ field }) => (
                                    <CustomSelect
                                        label="Operational Role"
                                        value={field.value}
                                        onChange={field.onChange}
                                        options={[
                                            { value: "developer", label: "Developer (Engineering)" },
                                            { value: "pm", label: "Project Manager (Leadership)" },
                                            { value: "admin", label: "Super Admin (Operations)" }
                                        ]}
                                    />
                                )}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                            label="Email Address"
                            type="email"
                            placeholder={`elena@${COMPANY_NAME.toLowerCase()}.com`}
                            error={registerErrors.email?.message}
                            {...registerNew('email')}
                        />
                        <Input
                            label="Contact Phone Number"
                            placeholder="+1 (555) 012-9988"
                            error={registerErrors.phone?.message}
                            {...registerNew('phone')}
                        />
                    </div>

                    <div className="flex justify-end gap-3 pt-4 border-t border-white/5 light:border-black/5">
                        <Button type="button" variant="outline" onClick={() => setIsRegisterModalOpen(false)} disabled={isRegistering}>
                            Cancel
                        </Button>
                        <Button type="submit" isLoading={isRegistering}>
                            Register Member
                        </Button>
                    </div>
                </form>
            </Modal>

            {/* Team Member Details / Edit Modal */}
            <Modal
                isOpen={!!selectedMember}
                onClose={attemptCloseDetails}
                title={isEditingMember ? "Edit Team Member" : "Team Member Details"}
            >
                {selectedMember && !isEditingMember && (
                    <div className="space-y-6 text-left">
                        <div className="flex items-center gap-4 border-b border-white/5 light:border-black/5 pb-6">
                            <div className="w-16 h-16 rounded-2xl bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-brand-purple font-black text-xl shrink-0">
                                {selectedMember.avatar}
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white light:text-black">{selectedMember.name}</h3>
                                <p className="text-sm text-white/50 light:text-black/50 font-mono mt-1">ID: #{selectedMember.id.replace('usr-', '')}</p>
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <p className="text-[10px] uppercase tracking-widest text-white/40 light:text-black/40 font-bold mb-1">Job Title</p>
                                <p className="text-sm font-medium text-white light:text-black flex items-center gap-2"><Briefcase size={14} className="text-brand-orange"/> {selectedMember.title || '—'}</p>
                            </div>
                            <div>
                                <p className="text-[10px] uppercase tracking-widest text-white/40 light:text-black/40 font-bold mb-1">Department</p>
                                <p className="text-sm font-medium text-white light:text-black flex items-center gap-2"><Building2 size={14} className="text-brand-magenta"/> {selectedMember.department || '—'}</p>
                            </div>
                            <div>
                                <p className="text-[10px] uppercase tracking-widest text-white/40 light:text-black/40 font-bold mb-1">Email Address</p>
                                <p className="text-sm font-medium text-white light:text-black flex items-center gap-2"><Mail size={14} className="text-brand-purple"/> {selectedMember.email}</p>
                            </div>
                            <div>
                                <p className="text-[10px] uppercase tracking-widest text-white/40 light:text-black/40 font-bold mb-1">Contact Number</p>
                                <p className="text-sm font-medium text-white light:text-black flex items-center gap-2"><Phone size={14} className="text-emerald-400"/> {selectedMember.phone || '—'}</p>
                            </div>
                            <div>
                                <p className="text-[10px] uppercase tracking-widest text-white/40 light:text-black/40 font-bold mb-1">System Role</p>
                                <div className="mt-1">{getRoleBadge(selectedMember.role)}</div>
                            </div>
                            <div>
                                <p className="text-[10px] uppercase tracking-widest text-white/40 light:text-black/40 font-bold mb-1">Employment Status</p>
                                <p className="text-sm font-medium text-white light:text-black capitalize">{selectedMember.status || 'Active'}</p>
                            </div>
                            <div>
                                <p className="text-[10px] uppercase tracking-widest text-white/40 light:text-black/40 font-bold mb-1">Date Joined</p>
                                <p className="text-sm font-medium text-white light:text-black flex items-center gap-2"><Calendar size={14} className="text-brand-cyan"/> {selectedMember.joinedDate || '—'}</p>
                            </div>
                        </div>

                        <div className="flex justify-end pt-4 border-t border-white/5 light:border-black/5">
                            {isSuperAdmin && (
                                <Button onClick={startEditing} className="flex items-center gap-2">
                                    <Edit2 size={14} />
                                    Edit Details
                                </Button>
                            )}
                        </div>
                    </div>
                )}

                {selectedMember && isEditingMember && (
                    <form onSubmit={handleEditSubmit(attemptSave)} className="space-y-5 text-left">
                        <Input
                            label="Full Name"
                            error={editErrors.name?.message}
                            {...registerEdit('name')}
                        />
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <Input
                                label="Job Title"
                                error={editErrors.title?.message}
                                {...registerEdit('title')}
                            />
                            <Input
                                label="Department"
                                error={editErrors.department?.message}
                                {...registerEdit('department')}
                            />
                            <Input
                                label="Email Address"
                                type="email"
                                error={editErrors.email?.message}
                                {...registerEdit('email')}
                            />
                            <Input
                                label="Contact Number"
                                error={editErrors.phone?.message}
                                {...registerEdit('phone')}
                            />
                            <div className="space-y-1.5">
                                <Controller
                                    name="role"
                                    control={controlEdit}
                                    render={({ field }) => (
                                        <CustomSelect
                                            label="System Role"
                                            value={field.value}
                                            onChange={field.onChange}
                                            options={[
                                                { value: "developer", label: "Developer" },
                                                { value: "pm", label: "Project Manager" },
                                                { value: "admin", label: "Super Admin" }
                                            ]}
                                        />
                                    )}
                                />
                            </div>
                            <div className="space-y-1.5">
                                <Controller
                                    name="status"
                                    control={controlEdit}
                                    render={({ field }) => (
                                        <CustomSelect
                                            label="Employment Status"
                                            value={field.value}
                                            onChange={field.onChange}
                                            options={[
                                                { value: "active", label: "Active" },
                                                { value: "inactive", label: "Inactive" }
                                            ]}
                                        />
                                    )}
                                />
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 pt-4 border-t border-white/5 light:border-black/5">
                            <Button type="button" variant="outline" onClick={attemptCloseDetails} disabled={isUpdating}>
                                Cancel
                            </Button>
                            <Button type="submit" isLoading={isUpdating}>
                                Save Changes
                            </Button>
                        </div>
                    </form>
                )}
            </Modal>

            {/* Confirm Save Modal */}
            <Modal isOpen={isConfirmingSave} onClose={() => setIsConfirmingSave(false)} title="Confirm Changes">
                <div className="space-y-4">
                    <p className="text-sm text-white/70 light:text-black/70">Are you sure you want to save these changes to this team member?</p>
                    <div className="flex justify-end gap-3 pt-4">
                        <Button variant="outline" onClick={() => setIsConfirmingSave(false)}>Cancel</Button>
                        <Button onClick={confirmSave}>Save Changes</Button>
                    </div>
                </div>
            </Modal>

            {/* Confirm Discard Modal */}
            <Modal isOpen={isConfirmingDiscard} onClose={() => setIsConfirmingDiscard(false)} title="Unsaved Changes">
                <div className="space-y-4">
                    <p className="text-sm text-white/70 light:text-black/70">You have unsaved changes. Are you sure you want to discard them?</p>
                    <div className="flex justify-end gap-3 pt-4">
                        <Button variant="outline" onClick={() => setIsConfirmingDiscard(false)}>Continue Editing</Button>
                        <Button onClick={confirmDiscard} className="bg-red-500 hover:bg-red-600 text-white">Discard Changes</Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};
