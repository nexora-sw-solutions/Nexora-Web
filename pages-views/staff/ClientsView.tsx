"use client";

import React, { useState, useEffect } from 'react';
import { userService } from '@/services/userService';
import { Card } from '@/components/shared/Card';
import { Table } from '@/components/shared/Table';
import { Input } from '@/components/shared/Input';
import { Button } from '@/components/shared/Button';
import { Modal } from '@/components/shared/Modal';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
    Users, PlusCircle, Search, Mail, 
    CheckCircle2, Eye, Edit2, Trash2, Send,
    ChevronLeft, ChevronRight, Building2, Phone,
    AlertTriangle, X
} from 'lucide-react';
import { CustomSelect } from '@/components/shared/CustomSelect';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Schemas ─────────────────────────────────────────────────────────────────

const createClientSchema = z.object({
    name: z.string().min(3, 'Company name must be at least 3 characters'),
    contact: z.string().min(3, 'Contact name must be at least 3 characters'),
    email: z.string().min(1, 'Email is required').email('Invalid email address'),
    phone: z.string().min(1, 'Phone is required'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string().min(1, 'Please confirm your password')
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
});

const editClientSchema = z.object({
    name: z.string().min(3, 'Company name must be at least 3 characters'),
    contact: z.string().min(3, 'Contact name must be at least 3 characters'),
    email: z.string().min(1, 'Email is required').email('Invalid email address'),
    phone: z.string().optional(),
    status: z.enum(['active', 'inactive']),
});

type CreateClientFormValues = z.infer<typeof createClientSchema>;
type EditClientFormValues = z.infer<typeof editClientSchema>;

// ─── Types ────────────────────────────────────────────────────────────────────

interface ClientCompany {
    id: string;
    name: string;
    contact: string;
    email: string;
    phone?: string;
    projectCount: number;
    status: string;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const ITEMS_PER_PAGE = 10;

// ─── Component ───────────────────────────────────────────────────────────────

export const ClientsView: React.FC = () => {
    // ── Core State ──────────────────────────────────────────────────────────
    const [clients, setClients] = useState<ClientCompany[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState<string>('all');
    const [currentPage, setCurrentPage] = useState(1);
    const [successMsg, setSuccessMsg] = useState<string | null>(null);

    // ── Create Modal State ──────────────────────────────────────────────────
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isCreating, setIsCreating] = useState(false);

    // ── View / Edit Modal State ─────────────────────────────────────────────
    const [selectedClient, setSelectedClient] = useState<ClientCompany | null>(null);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    // ── Confirmation Dialog State ───────────────────────────────────────────
    const [showSaveConfirm, setShowSaveConfirm] = useState(false);
    const [showDiscardConfirm, setShowDiscardConfirm] = useState(false);
    const [pendingSaveData, setPendingSaveData] = useState<EditClientFormValues | null>(null);

    // ── Delete State ────────────────────────────────────────────────────────
    const [clientToDelete, setClientToDelete] = useState<ClientCompany | null>(null);
    const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    // ── Create Form ─────────────────────────────────────────────────────────
    const createForm = useForm<CreateClientFormValues>({
        resolver: zodResolver(createClientSchema),
        defaultValues: { name: '', contact: '', email: '', phone: '', password: '', confirmPassword: '' }
    });

    // ── Edit Form ───────────────────────────────────────────────────────────
    const editForm = useForm<EditClientFormValues>({
        resolver: zodResolver(editClientSchema),
        defaultValues: { name: '', contact: '', email: '', phone: '', status: 'active' }
    });

    // ── Data Fetching ────────────────────────────────────────────────────────
    useEffect(() => {
        const fetchClients = async () => {
            setLoading(true);
            const data = await userService.getClients();
            setClients(data);
            setLoading(false);
        };
        fetchClients();
    }, []);

    // ── Pagination + Filter ─────────────────────────────────────────────────
    const filteredClients = clients.filter(c => {
        const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.contact.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.email.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const totalPages = Math.max(1, Math.ceil(filteredClients.length / ITEMS_PER_PAGE));
    const paginatedClients = filteredClients.slice(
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

    // ── Create Client ────────────────────────────────────────────────────────
    const onCreateSubmit = async (data: CreateClientFormValues) => {
        setIsCreating(true);
        const newClient = await userService.addClient({
            name: data.name,
            contact: data.contact,
            email: data.email,
            phone: data.phone,
            projectCount: 0,
            status: 'active'
        });
        setClients(prev => [...prev, newClient]);
        setIsCreating(false);
        setIsCreateModalOpen(false);
        createForm.reset();
        showSuccess(`Account for ${data.name} has been successfully provisioned.`);
    };

    // ── View Client ──────────────────────────────────────────────────────────
    const handleView = (client: ClientCompany) => {
        setSelectedClient(client);
        setIsEditMode(false);
        setShowSaveConfirm(false);
        setShowDiscardConfirm(false);
        setIsViewModalOpen(true);
    };

    // ── Enter Edit Mode ──────────────────────────────────────────────────────
    const handleEditClick = () => {
        if (!selectedClient) return;
        editForm.reset({
            name: selectedClient.name,
            contact: selectedClient.contact,
            email: selectedClient.email,
            phone: selectedClient.phone ?? '',
            status: (selectedClient.status === 'active' ? 'active' : 'inactive'),
        });
        setIsEditMode(true);
        setShowSaveConfirm(false);
        setShowDiscardConfirm(false);
    };

    // ── Save Flow ────────────────────────────────────────────────────────────
    const onEditSubmit = (data: EditClientFormValues) => {
        setPendingSaveData(data);
        setShowSaveConfirm(true);
    };

    const confirmSave = async () => {
        if (!pendingSaveData || !selectedClient) return;
        setIsSaving(true);
        const updated = await userService.updateClient(selectedClient.id, pendingSaveData);
        setClients(prev => prev.map(c => c.id === selectedClient.id ? { ...c, ...updated } : c));
        setSelectedClient(prev => prev ? { ...prev, ...updated } : null);
        setIsSaving(false);
        setShowSaveConfirm(false);
        setIsEditMode(false);
        setPendingSaveData(null);
        showSuccess(`Changes for ${pendingSaveData.name} have been saved.`);
    };

    // ── Cancel / Discard Flow ────────────────────────────────────────────────
    const handleCancelEdit = () => {
        if (editForm.formState.isDirty) {
            setShowDiscardConfirm(true);
        } else {
            exitEditMode();
        }
    };

    const exitEditMode = () => {
        setIsEditMode(false);
        setShowDiscardConfirm(false);
        setShowSaveConfirm(false);
        setPendingSaveData(null);
        editForm.reset();
    };

    const handleViewModalClose = () => {
        if (isEditMode && editForm.formState.isDirty) {
            setShowDiscardConfirm(true);
        } else {
            setIsViewModalOpen(false);
            setSelectedClient(null);
            setIsEditMode(false);
            setShowSaveConfirm(false);
            setShowDiscardConfirm(false);
        }
    };

    // ── Delete Flow ──────────────────────────────────────────────────────────
    const handleDeleteClick = (client: ClientCompany) => {
        setClientToDelete(client);
        setIsDeleteConfirmOpen(true);
    };

    const confirmDelete = async () => {
        if (!clientToDelete) return;
        setIsDeleting(true);
        await userService.deleteClient(clientToDelete.id);
        setClients(prev => prev.filter(c => c.id !== clientToDelete.id));
        setIsDeleting(false);
        setIsDeleteConfirmOpen(false);
        showSuccess(`${clientToDelete.name} has been removed.`);
        setClientToDelete(null);
    };

    // ── Send Credentials ─────────────────────────────────────────────────────
    const handleSendCredentials = async (clientId: string, email: string) => {
        await userService.sendClientCredentials(clientId);
        showSuccess(`Login credentials successfully dispatched to ${email}`);
    };

    // ── Helpers ──────────────────────────────────────────────────────────────
    const showSuccess = (msg: string) => {
        setSuccessMsg(msg);
        setTimeout(() => setSuccessMsg(null), 4000);
    };

    const getStatusBadge = (status: string) => (
        <span className={`inline-flex px-2.5 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider ${
            status === 'active'
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                : 'bg-white/5 text-white/40 border border-white/10 light:bg-black/5 light:text-black/40 light:border-black/10'
        }`}>
            {status}
        </span>
    );

    // ── Table Columns ─────────────────────────────────────────────────────────
    const columns = [
        {
            header: 'Company Name',
            key: 'name',
            render: (c: ClientCompany) => (
                <div className="flex items-center gap-3 text-left">
                    <div className="w-9 h-9 rounded-xl bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-brand-purple font-black text-xs shrink-0">
                        {c.name.substring(0, 2).toUpperCase()}
                    </div>
                    <span className="font-bold text-white light:text-black">{c.name}</span>
                </div>
            )
        },
        {
            header: 'Primary Representative',
            key: 'contact',
            render: (c: ClientCompany) => (
                <div>
                    <p className="font-bold text-white light:text-black text-xs">{c.contact}</p>
                    <p className="text-[10px] text-white/40 light:text-black/40 mt-0.5">{c.email}</p>
                </div>
            )
        },
        {
            header: 'Active Projects',
            key: 'projectCount',
            render: (c: ClientCompany) => (
                <span className="text-xs font-bold text-white/50 light:text-black/50">
                    {c.projectCount} Projects
                </span>
            )
        },
        {
            header: 'Portal Status',
            key: 'status',
            render: (c: ClientCompany) => getStatusBadge(c.status)
        },
        {
            header: 'Actions',
            key: 'actions',
            render: (c: ClientCompany) => (
                <div className="flex items-center gap-1.5">
                    <button
                        onClick={() => handleView(c)}
                        className="p-1.5 text-white/40 hover:text-white hover:bg-white/5 rounded-md transition-colors light:text-black/40 light:hover:text-black"
                        title="View Details"
                    >
                        <Eye size={14} />
                    </button>
                    <button
                        onClick={() => { handleView(c); setTimeout(() => handleEditClick(), 50); }}
                        className="p-1.5 text-white/40 hover:text-white hover:bg-white/5 rounded-md transition-colors light:text-black/40 light:hover:text-black"
                        title="Edit Client"
                    >
                        <Edit2 size={14} />
                    </button>
                    <button
                        onClick={() => handleDeleteClick(c)}
                        className="p-1.5 text-white/40 hover:text-red-400 hover:bg-red-500/5 rounded-md transition-colors"
                        title="Delete Client"
                    >
                        <Trash2 size={14} />
                    </button>
                    <div className="w-px h-4 bg-white/10 mx-1"></div>
                    <button
                        onClick={() => handleSendCredentials(c.id, c.email)}
                        className="flex items-center gap-1.5 px-2 py-1 text-[10px] font-bold text-brand-purple bg-brand-purple/10 border border-brand-purple/20 hover:bg-brand-purple/20 rounded-md transition-colors"
                        title="Send Credentials Email"
                    >
                        <Send size={12} />
                        Send Credentials
                    </button>
                </div>
            )
        }
    ];

    // ─── Render ───────────────────────────────────────────────────────────────
    return (
        <div className="space-y-6 text-left">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-white light:text-black tracking-tight">Client Accounts</h1>
                    <p className="text-sm text-white/50 light:text-black/50 mt-1">Configure client workspaces, assign PM contacts, and provision portal credentials.</p>
                </div>
                <Button onClick={() => setIsCreateModalOpen(true)} className="flex items-center gap-2">
                    <PlusCircle size={14} />
                    Add Client Account
                </Button>
            </div>

            {/* Success Banner */}
            <AnimatePresence>
                {successMsg && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-2xl flex items-center gap-3 text-xs font-bold"
                    >
                        <CheckCircle2 size={16} className="shrink-0" />
                        <span>{successMsg}</span>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-4 items-end justify-between">
                <div></div>
                <div className="flex flex-col sm:flex-row gap-4 items-end w-full sm:w-auto">
                    <div className="w-full sm:w-48 text-left">
                        <CustomSelect
                            label="Portal Status"
                            value={statusFilter}
                            onChange={(val) => {
                                setStatusFilter(val);
                                setCurrentPage(1);
                            }}
                            options={[
                                { value: "all", label: "All" },
                                { value: "active", label: "Active" },
                                { value: "inactive", label: "Inactive" }
                            ]}
                        />
                    </div>
                    <div className="relative w-full sm:w-72 text-left">
                        <div className="flex items-center gap-2 px-4 py-3 bg-white/[0.02] border border-white/10 rounded-2xl light:bg-black/[0.02] light:border-black/10 focus-within:border-brand-purple/50 focus-within:ring-2 focus-within:ring-brand-purple/20 transition-all">
                            <Search size={16} className="text-white/40 light:text-black/40" />
                            <input
                                type="text"
                                placeholder="Filter client directory..."
                                value={searchQuery}
                                onChange={(e) => handleSearchChange(e.target.value)}
                                className="bg-transparent text-sm font-bold text-white light:text-black placeholder-white/30 light:placeholder-black/30 focus:outline-none w-full"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Table + Pagination */}
            <div className="space-y-4">
                <Card className="p-4" glowVariant="purple">
                    {loading ? (
                        <div className="py-12 text-center text-white/40 light:text-black/40 text-sm animate-pulse">
                            Loading client directory...
                        </div>
                    ) : (
                        <Table
                            columns={columns}
                            data={paginatedClients}
                            emptyMessage="No clients matching your search term."
                        />
                    )}
                </Card>

                {/* Pagination Controls */}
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

            {/* ── Create Client Modal ──────────────────────────────────────────── */}
            <Modal
                isOpen={isCreateModalOpen}
                onClose={() => { setIsCreateModalOpen(false); createForm.reset(); }}
                title="Provision Client Account"
            >
                <form onSubmit={createForm.handleSubmit(onCreateSubmit)} className="space-y-5 text-left">
                    <Input
                        label="Corporate Company Name"
                        placeholder="e.g. Globex Industries"
                        error={createForm.formState.errors.name?.message}
                        {...createForm.register('name')}
                    />

                    <Input
                        label="Primary Contact Representative"
                        placeholder="e.g. Homer Simpson"
                        error={createForm.formState.errors.contact?.message}
                        {...createForm.register('contact')}
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                            label="Corporate Email Address"
                            type="email"
                            placeholder="homer@globex.com"
                            error={createForm.formState.errors.email?.message}
                            {...createForm.register('email')}
                        />
                        <Input
                            label="Contact Phone Number"
                            placeholder="+1 (555) 123-4567"
                            error={createForm.formState.errors.phone?.message}
                            {...createForm.register('phone')}
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                            label="Temporary Password"
                            type="password"
                            placeholder="Min. 8 characters"
                            error={createForm.formState.errors.password?.message}
                            {...createForm.register('password')}
                        />
                        <Input
                            label="Confirm Password"
                            type="password"
                            placeholder="Re-enter password"
                            error={createForm.formState.errors.confirmPassword?.message}
                            {...createForm.register('confirmPassword')}
                        />
                    </div>

                    <div className="flex items-start gap-2.5 text-xs text-white/40 light:text-black/40 leading-relaxed pt-2">
                        <Mail size={16} className="shrink-0 text-brand-orange" />
                        <span>Provisioning this client generates their secure portal workspace. Portal status will be set to <strong className="text-white/60 light:text-black/60">Active</strong> by default.</span>
                    </div>

                    <div className="flex justify-end gap-3 pt-4 border-t border-white/5 light:border-black/5">
                        <Button type="button" variant="outline" onClick={() => { setIsCreateModalOpen(false); createForm.reset(); }} disabled={isCreating}>
                            Cancel
                        </Button>
                        <Button type="submit" isLoading={isCreating}>
                            Provision Account
                        </Button>
                    </div>
                </form>
            </Modal>

            {/* ── View / Edit Client Modal ──────────────────────────────────────── */}
            <Modal
                isOpen={isViewModalOpen}
                onClose={handleViewModalClose}
                title={isEditMode ? 'Edit Client Account' : 'Client Details'}
                size="lg"
            >
                {selectedClient && (
                    <div className="space-y-6">
                        {/* ─── View Mode ─────────────────────────────────────────── */}
                        {!isEditMode ? (
                            <>
                                {/* Company Header */}
                                <div className="flex items-center gap-4 pb-4 border-b border-white/5 light:border-black/5">
                                    <div className="w-14 h-14 rounded-2xl bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-brand-purple font-black text-lg shrink-0">
                                        {selectedClient.name.substring(0, 2).toUpperCase()}
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-black text-white light:text-black">{selectedClient.name}</h4>
                                        <div className="mt-1">{getStatusBadge(selectedClient.status)}</div>
                                    </div>
                                </div>

                                {/* Details Grid */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 light:bg-black/[0.02] light:border-black/5">
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 light:text-black/40 mb-1">Primary Contact</p>
                                        <p className="text-sm font-bold text-white light:text-black">{selectedClient.contact}</p>
                                    </div>
                                    <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 light:bg-black/[0.02] light:border-black/5">
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 light:text-black/40 mb-1">Corporate Email</p>
                                        <p className="text-sm font-bold text-white light:text-black truncate">{selectedClient.email}</p>
                                    </div>
                                    <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 light:bg-black/[0.02] light:border-black/5">
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 light:text-black/40 mb-1">Phone Number</p>
                                        <p className="text-sm font-bold text-white light:text-black">{selectedClient.phone || '—'}</p>
                                    </div>
                                    <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 light:bg-black/[0.02] light:border-black/5">
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 light:text-black/40 mb-1">Active Projects</p>
                                        <p className="text-sm font-bold text-white light:text-black">{selectedClient.projectCount} {selectedClient.projectCount === 1 ? 'Project' : 'Projects'}</p>
                                    </div>
                                </div>

                                {/* Footer */}
                                <div className="flex justify-end gap-3 pt-2 border-t border-white/5 light:border-black/5">
                                    <Button variant="outline" onClick={handleViewModalClose}>
                                        Close
                                    </Button>
                                    <Button onClick={handleEditClick} className="flex items-center gap-2">
                                        <Edit2 size={14} />
                                        Edit Client
                                    </Button>
                                </div>
                            </>
                        ) : (
                            /* ─── Edit Mode ──────────────────────────────────────────── */
                            <form onSubmit={editForm.handleSubmit(onEditSubmit)} className="space-y-5">
                                <Input
                                    label="Corporate Company Name"
                                    placeholder="e.g. Globex Industries"
                                    error={editForm.formState.errors.name?.message}
                                    {...editForm.register('name')}
                                />

                                <Input
                                    label="Primary Contact Representative"
                                    placeholder="e.g. Homer Simpson"
                                    error={editForm.formState.errors.contact?.message}
                                    {...editForm.register('contact')}
                                />

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <Input
                                        label="Corporate Email Address"
                                        type="email"
                                        placeholder="homer@globex.com"
                                        error={editForm.formState.errors.email?.message}
                                        {...editForm.register('email')}
                                    />
                                    <Input
                                        label="Contact Phone Number"
                                        placeholder="+1 (555) 123-4567"
                                        error={editForm.formState.errors.phone?.message}
                                        {...editForm.register('phone')}
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {/* Status dropdown */}
                                        <Controller
                                            name="status"
                                            control={editForm.control}
                                            render={({ field }) => (
                                                <CustomSelect
                                                    label="Portal Status"
                                                    value={field.value}
                                                    onChange={field.onChange}
                                                    options={[
                                                        { value: "active", label: "Active" },
                                                        { value: "inactive", label: "Inactive" }
                                                    ]}
                                                />
                                            )}
                                        />

                                    {/* Active Projects — read-only */}
                                    <div className="flex flex-col gap-1.5">
                                        <label className="text-xs font-bold text-white/60 light:text-black/60 uppercase tracking-widest">Active Projects</label>
                                        <div className="px-3 py-3 bg-white/[0.02] border border-white/5 rounded-2xl text-sm font-bold text-white/40 light:bg-black/[0.02] light:border-black/5 light:text-black/40 select-none cursor-not-allowed flex items-center gap-2">
                                            <Building2 size={14} className="opacity-50" />
                                            {selectedClient.projectCount} {selectedClient.projectCount === 1 ? 'Project' : 'Projects'} (system-calculated)
                                        </div>
                                    </div>
                                </div>

                                {/* Save Confirmation Overlay */}
                                <AnimatePresence>
                                    {showSaveConfirm && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 6 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 6 }}
                                            className="p-4 bg-brand-purple/10 border border-brand-purple/20 rounded-2xl space-y-3"
                                        >
                                            <p className="text-sm font-bold text-white light:text-black">Are you sure you want to save these changes?</p>
                                            <div className="flex gap-2">
                                                <Button type="button" variant="outline" size="sm" onClick={() => setShowSaveConfirm(false)} disabled={isSaving}>
                                                    Cancel
                                                </Button>
                                                <Button type="button" size="sm" isLoading={isSaving} onClick={confirmSave}>
                                                    Save Changes
                                                </Button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                {/* Discard Confirmation Overlay */}
                                <AnimatePresence>
                                    {showDiscardConfirm && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 6 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 6 }}
                                            className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl space-y-3"
                                        >
                                            <div className="flex items-start gap-2.5">
                                                <AlertTriangle size={16} className="shrink-0 text-red-400 mt-0.5" />
                                                <p className="text-sm font-bold text-white light:text-black">You have unsaved changes. Are you sure you want to discard them?</p>
                                            </div>
                                            <div className="flex gap-2">
                                                <Button type="button" variant="outline" size="sm" onClick={() => setShowDiscardConfirm(false)}>
                                                    Continue Editing
                                                </Button>
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    className="bg-red-500/20 border border-red-500/30 text-red-400 hover:bg-red-500/30"
                                                    onClick={() => {
                                                        exitEditMode();
                                                        if (!editForm.formState.isDirty) setIsViewModalOpen(false);
                                                    }}
                                                >
                                                    Discard Changes
                                                </Button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                {/* Edit Footer */}
                                {!showSaveConfirm && !showDiscardConfirm && (
                                    <div className="flex justify-end gap-3 pt-2 border-t border-white/5 light:border-black/5">
                                        <Button type="button" variant="outline" onClick={handleCancelEdit}>
                                            Cancel
                                        </Button>
                                        <Button type="submit" isLoading={isSaving} className="flex items-center gap-2">
                                            <CheckCircle2 size={14} />
                                            Save Changes
                                        </Button>
                                    </div>
                                )}
                            </form>
                        )}
                    </div>
                )}
            </Modal>

            {/* ── Delete Confirmation Modal ─────────────────────────────────────── */}
            <Modal
                isOpen={isDeleteConfirmOpen}
                onClose={() => !isDeleting && setIsDeleteConfirmOpen(false)}
                title="Delete Client"
                size="sm"
            >
                <div className="space-y-5">
                    <div className="flex items-start gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl">
                        <AlertTriangle size={20} className="shrink-0 text-red-400 mt-0.5" />
                        <div>
                            <p className="text-sm font-bold text-white light:text-black">
                                Are you sure you want to delete{' '}
                                <span className="text-brand-purple">{clientToDelete?.name}</span>?
                            </p>
                            <p className="text-xs text-white/50 light:text-black/50 mt-1">
                                This action cannot be undone. All associated data will be permanently removed.
                            </p>
                        </div>
                    </div>

                    <div className="flex justify-end gap-3">
                        <Button variant="outline" onClick={() => setIsDeleteConfirmOpen(false)} disabled={isDeleting}>
                            Cancel
                        </Button>
                        <Button
                            isLoading={isDeleting}
                            onClick={confirmDelete}
                            className="bg-red-500/20 border border-red-500/30 text-red-400 hover:bg-red-500/30"
                        >
                            <Trash2 size={14} className="mr-1.5" />
                            Delete
                        </Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};
