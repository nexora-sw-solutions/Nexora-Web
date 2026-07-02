"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useClientTickets } from './hooks/useClientTickets';
import { Card } from '@/components/shared/Card';
import { Input } from '@/components/shared/Input';
import { Button } from '@/components/shared/Button';
import { CustomSelect } from '@/components/shared/CustomSelect';
import { DeleteTicketConfirmationModal } from './components/DeleteTicketConfirmationModal';
import { HelpCircle, ArrowLeft, Lock } from 'lucide-react';
import { Ticket } from '@/types';

const ticketSchema = z.object({
    title: z.string().min(5, 'Title must be at least 5 characters'),
    category: z.enum(['bug', 'feature', 'support']),
    priority: z.enum(['high', 'medium', 'low']),
    description: z.string().min(15, 'Description must be at least 15 characters')
});

type TicketFormValues = z.infer<typeof ticketSchema>;

const CATEGORY_OPTIONS = [
    { value: 'support', label: 'General Support' },
    { value: 'bug', label: 'Bug Report' },
    { value: 'feature', label: 'Feature Request' }
];

const PRIORITY_OPTIONS = [
    { value: 'low', label: 'Low Severity' },
    { value: 'medium', label: 'Medium Severity' },
    { value: 'high', label: 'High Severity' }
];

interface CreateTicketViewProps {
    ticketId?: string;
}

export const CreateTicketView: React.FC<CreateTicketViewProps> = ({ ticketId }) => {
    const router = useRouter();
    const { getTicket, createTicket, editTicket, removeTicket } = useClientTickets();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [loadedTicket, setLoadedTicket] = useState<Ticket | null>(null);

    const isEditMode = !!ticketId;

    const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm<TicketFormValues>({
        resolver: zodResolver(ticketSchema),
        defaultValues: {
            title: '',
            category: 'support',
            priority: 'medium',
            description: ''
        }
    });

    const categoryValue = watch('category');
    const priorityValue = watch('priority');

    const isLocked = isEditMode && loadedTicket && loadedTicket.status !== 'open';

    // Fetch and pre-populate form in edit mode
    useEffect(() => {
        if (ticketId) {
            const fetchTicket = async () => {
                const ticket = await getTicket(ticketId);
                if (ticket) {
                    setLoadedTicket(ticket);
                    reset({
                        title: ticket.title,
                        category: ticket.category,
                        priority: ticket.priority,
                        description: ticket.description
                    });
                } else {
                    // Ticket not found
                    router.push('/client/tickets');
                }
            };
            fetchTicket();
        }
    }, [ticketId, reset, router, getTicket]);

    const onSubmit = async (data: TicketFormValues) => {
        setIsSubmitting(true);
        try {
            if (ticketId) {
                await editTicket(ticketId, data);
                router.push('/client/tickets?success=updated');
            } else {
                await createTicket(data);
                router.push('/client/tickets?success=opened');
            }
        } catch (error) {
            console.error('Failed to submit ticket', error);
            setIsSubmitting(false);
        }
    };

    const handleDeleteConfirm = async () => {
        if (!ticketId) return;
        setIsDeleting(true);
        setIsDeleteModalOpen(false);
        try {
            await removeTicket(ticketId);
            router.push('/client/tickets?success=deleted');
        } catch (error) {
            console.error('Failed to delete ticket', error);
            setIsDeleting(false);
        }
    };

    return (
        <div className="space-y-6 text-left max-w-full">
            {/* Page Header */}
            <div>
                <h1 className="text-3xl font-black text-white light:text-black tracking-tight">Support Desk</h1>
                <p className="text-sm text-white/50 light:text-black/50 mt-1">Submit support cases, report product bugs, or request features.</p>
            </div>

            <div className="space-y-6">
                {/* Navigation Breadcrumb */}
                <button
                    onClick={() => router.push('/client/tickets')}
                    className="group flex items-center gap-2 text-sm text-white/50 hover:text-white light:text-black/50 light:hover:text-black transition-colors"
                    disabled={isSubmitting || isDeleting}
                >
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    Back to Tickets Log
                </button>

                {/* Create/Edit Ticket Form Card */}
                <Card className="p-6" glowVariant="purple">
                    <div className="mb-6">
                        <h3 className="text-lg font-bold text-white light:text-black">
                            {isEditMode ? "Support Case Details" : "Open Support Case"}
                        </h3>
                        {isLocked && (
                            <div className="mt-3 p-3 bg-brand-purple/10 border border-brand-purple/20 rounded-xl flex items-center gap-2">
                                <Lock size={14} className="text-brand-purple shrink-0" />
                                <p className="text-xs font-bold text-brand-purple">
                                    This ticket is currently locked because it is {loadedTicket?.status?.replace('_', ' ')}. You cannot edit or delete it.
                                </p>
                            </div>
                        )}
                    </div>
                    
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        <Input
                            label="Ticket Subject"
                            placeholder="Briefly summarize the problem..."
                            error={errors.title?.message}
                            disabled={isLocked || isSubmitting}
                            {...register('title')}
                        />

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <CustomSelect
                                label="Category"
                                value={categoryValue}
                                onChange={(val) => setValue('category', val as "bug" | "feature" | "support")}
                                options={CATEGORY_OPTIONS}
                                disabled={isLocked || isSubmitting}
                            />

                            <CustomSelect
                                label="Severity / Priority"
                                value={priorityValue}
                                onChange={(val) => setValue('priority', val as "high" | "medium" | "low")}
                                options={PRIORITY_OPTIONS}
                                disabled={isLocked || isSubmitting}
                            />
                        </div>

                        <Input
                            label="Problem Description"
                            placeholder="Please provide specific steps to reproduce, errors, or feature requirements..."
                            isTextArea={true}
                            error={errors.description?.message}
                            disabled={isLocked || isSubmitting}
                            {...register('description')}
                        />

                        <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                            {isEditMode && !isLocked && (
                                <Button 
                                    type="button" 
                                    variant="outline" 
                                    className="text-brand-orange border-brand-orange/20 hover:bg-brand-orange/10 mr-auto"
                                    onClick={() => setIsDeleteModalOpen(true)}
                                    disabled={isSubmitting || isDeleting}
                                    isLoading={isDeleting}
                                >
                                    Delete Ticket
                                </Button>
                            )}

                            {!isLocked && (
                                <>
                                    <Button 
                                        type="button" 
                                        variant="outline" 
                                        onClick={() => router.push('/client/tickets')}
                                        disabled={isSubmitting || isDeleting}
                                    >
                                        Cancel
                                    </Button>
                                    <Button type="submit" isLoading={isSubmitting} disabled={isDeleting}>
                                        {isEditMode ? "Save Changes" : "Submit Ticket"}
                                    </Button>
                                </>
                            )}
                        </div>
                    </form>
                </Card>

                {/* SLA Timelines Card as a full-width footer */}
                <Card className="p-5">
                    <div className="flex items-center gap-2.5 text-brand-orange mb-4">
                        <HelpCircle size={16} />
                        <h3 className="text-xs font-black uppercase tracking-widest">SLA Response Timelines</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-white/50 light:text-black/50 leading-relaxed">
                        <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-white/[0.01] border border-white/5 light:bg-black/[0.01] light:border-black/5">
                            <div className="w-2 h-2 rounded-full bg-red-400 mt-1.5 shrink-0" />
                            <div>
                                <p className="font-bold text-white light:text-black mb-0.5">High Severity</p>
                                <p className="text-[11px] opacity-80">Under 2 hours response time. 24/7 dedicated coverage.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-white/[0.01] border border-white/5 light:bg-black/[0.01] light:border-black/5">
                            <div className="w-2 h-2 rounded-full bg-brand-orange mt-1.5 shrink-0" />
                            <div>
                                <p className="font-bold text-white light:text-black mb-0.5">Medium Severity</p>
                                <p className="text-[11px] opacity-80">Under 6 hours response time. Business hours coverage.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-white/[0.01] border border-white/5 light:bg-black/[0.01] light:border-black/5">
                            <div className="w-2 h-2 rounded-full bg-brand-purple mt-1.5 shrink-0" />
                            <div>
                                <p className="font-bold text-white light:text-black mb-0.5">Low Severity</p>
                                <p className="text-[11px] opacity-80">Under 24 hours response time. Standard queue handling.</p>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Delete Ticket Confirmation Modal */}
            <DeleteTicketConfirmationModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                ticket={loadedTicket}
                onConfirm={handleDeleteConfirm}
            />
        </div>
    );
};
