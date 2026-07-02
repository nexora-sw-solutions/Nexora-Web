"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useProjectDocuments } from './hooks/useProjectDocuments';
import { useDocumentsProjects } from './hooks/useDocumentsProjects';
import { DocumentsTable } from './components/DocumentsTable';
import { UploadDocumentButton } from './components/UploadDocumentButton';
import { UploadDocumentModal } from './components/UploadDocumentModal';
import { DeleteConfirmationModal } from './components/DeleteConfirmationModal';
import { VaultSecurityFooter } from './components/VaultSecurityFooter';
import { ArrowLeft, Folder, Users, UserCircle } from 'lucide-react';
import { Document } from '@/types';
import { cn } from '@/utilities/cn';
import { motion } from 'framer-motion';

interface ProjectDocumentsViewProps {
    projectId: string;
}

export const ProjectDocumentsView: React.FC<ProjectDocumentsViewProps> = ({ projectId }) => {
    const router = useRouter();
    const { 
        clientDocuments, 
        staffDocuments, 
        loading, 
        addDocument, 
        updateDocument, 
        deleteDocument 
    } = useProjectDocuments(projectId);
    const { projects } = useDocumentsProjects();

    const [activeTab, setActiveTab] = useState<'client' | 'staff'>('client');
    
    // Modal states
    const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
    const [documentToEdit, setDocumentToEdit] = useState<Document | null>(null);
    const [documentToDelete, setDocumentToDelete] = useState<Document | null>(null);

    const project = projects.find(p => p.id === projectId);

    const handleUploadComplete = (doc: Document) => {
        addDocument(doc);
    };

    const handleConfirmDelete = () => {
        if (documentToDelete) {
            deleteDocument(documentToDelete.id);
            setDocumentToDelete(null);
        }
    };

    if (loading) {
        return (
            <div className="space-y-6 text-left">
                <div className="min-h-[400px] flex items-center justify-center text-white/50">
                    <div className="animate-pulse">Loading documents...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6 text-left max-w-full">
            {/* Page Header */}
            <div>
                <h1 className="text-3xl font-black text-white light:text-black tracking-tight">Document Vault</h1>
                <p className="text-sm text-white/50 light:text-black/50 mt-1">
                    Access signed contracts, technical specifications, and project manuals.
                </p>
            </div>

            <div className="space-y-6">
                {/* Breadcrumb navigation */}
                <button
                    onClick={() => router.push('/client/documents')}
                    className="group flex items-center gap-2 text-sm text-white/50 hover:text-white light:text-black/50 light:hover:text-black transition-colors"
                >
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    Back to Documents
                </button>

                {/* Project context badge */}
                {project && (
                    <div className="flex items-center gap-3 p-4 bg-white/[0.02] border border-white/5 rounded-2xl light:bg-black/[0.01] light:border-black/5">
                        <div className="w-9 h-9 rounded-xl bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center shrink-0">
                            <Folder size={16} className="text-brand-purple" />
                        </div>
                        <div>
                            <p className="text-sm font-black text-white light:text-black">{project.name}</p>
                            <p className="text-xs text-white/40 light:text-black/40 mt-0.5">
                                {clientDocuments.length + staffDocuments.length} document{(clientDocuments.length + staffDocuments.length) !== 1 ? 's' : ''} •{' '}
                                {project.description}
                            </p>
                        </div>
                    </div>
                )}

                {/* Tab Switcher & Upload Button */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex bg-white/5 border border-white/10 rounded-2xl p-1 light:bg-black/5 light:border-black/5 relative">
                        <button
                            onClick={() => setActiveTab('client')}
                            className={cn(
                                "relative px-6 py-2 text-xs font-bold uppercase tracking-widest rounded-xl transition-colors z-10 flex items-center gap-2",
                                activeTab === 'client' ? "text-white" : "text-white/50 hover:text-white/80 light:text-black/50 light:hover:text-black/80"
                            )}
                        >
                            <UserCircle size={16} />
                            Client Documents
                            {activeTab === 'client' && (
                                <motion.div 
                                    layoutId="activeTab"
                                    className="absolute inset-0 bg-brand-purple rounded-xl -z-10 shadow-lg shadow-brand-purple/20"
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                        </button>
                        <button
                            onClick={() => setActiveTab('staff')}
                            className={cn(
                                "relative px-6 py-2 text-xs font-bold uppercase tracking-widest rounded-xl transition-colors z-10 flex items-center gap-2",
                                activeTab === 'staff' ? "text-white" : "text-white/50 hover:text-white/80 light:text-black/50 light:hover:text-black/80"
                            )}
                        >
                            <Users size={16} />
                            Staff Documents
                            {activeTab === 'staff' && (
                                <motion.div 
                                    layoutId="activeTab"
                                    className="absolute inset-0 bg-brand-purple rounded-xl -z-10 shadow-lg shadow-brand-purple/20"
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                        </button>
                    </div>

                    {/* Upload File button (Only on Client Tab) */}
                    {activeTab === 'client' && (
                        <UploadDocumentButton 
                            onClick={() => setIsUploadModalOpen(true)} 
                        />
                    )}
                </div>

                {/* Main content: documents table */}
                <div className="w-full">
                    {activeTab === 'client' ? (
                        <DocumentsTable 
                            documents={clientDocuments} 
                            isClientTab={true}
                            onUpdate={(doc) => setDocumentToEdit(doc)}
                            onDelete={(doc) => setDocumentToDelete(doc)}
                        />
                    ) : (
                        <DocumentsTable 
                            documents={staffDocuments} 
                            isClientTab={false}
                        />
                    )}
                </div>

                {/* Vault Security footer */}
                <VaultSecurityFooter />
            </div>

            {/* Upload/Edit Modal */}
            <UploadDocumentModal
                key={documentToEdit ? `edit-${documentToEdit.id}` : `upload-${isUploadModalOpen}`}
                isOpen={isUploadModalOpen || !!documentToEdit}
                onClose={() => {
                    setIsUploadModalOpen(false);
                    setDocumentToEdit(null);
                }}
                projectId={projectId}
                onUploadComplete={handleUploadComplete}
                documentToEdit={documentToEdit}
                onUpdateComplete={updateDocument}
            />

            {/* Delete Confirmation Modal */}
            <DeleteConfirmationModal
                isOpen={!!documentToDelete}
                onClose={() => setDocumentToDelete(null)}
                document={documentToDelete}
                onConfirm={handleConfirmDelete}
            />
        </div>
    );
};
