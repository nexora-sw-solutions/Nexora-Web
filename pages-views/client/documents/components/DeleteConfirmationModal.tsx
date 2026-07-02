"use client";

import React from 'react';
import { Modal } from '@/components/shared/Modal';
import { Button } from '@/components/shared/Button';
import { AlertTriangle } from 'lucide-react';
import { Document } from '@/types';

interface DeleteConfirmationModalProps {
    isOpen: boolean;
    onClose: () => void;
    document: Document | null;
    onConfirm: () => void;
}

export const DeleteConfirmationModal: React.FC<DeleteConfirmationModalProps> = ({
    isOpen,
    onClose,
    document,
    onConfirm
}) => {
    if (!document) return null;

    return (
        <Modal 
            isOpen={isOpen} 
            onClose={onClose} 
            title="Delete Document" 
            size="sm"
        >
            <div className="space-y-6 text-left">
                <div className="flex items-center gap-3 p-4 bg-brand-orange/10 border border-brand-orange/20 rounded-2xl text-brand-orange">
                    <AlertTriangle className="shrink-0" size={24} />
                    <div>
                        <p className="text-sm font-bold">This action is irreversible</p>
                        <p className="text-[11px] opacity-80 mt-0.5">The document will be permanently deleted.</p>
                    </div>
                </div>

                <div className="space-y-2">
                    <p className="text-sm text-white/70 light:text-black/70">
                        Are you sure you want to delete this document?
                    </p>
                    <p className="text-sm font-bold text-white light:text-black break-all">
                        {document.name}
                    </p>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                    <Button variant="outline" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button 
                        onClick={onConfirm}
                        className="bg-brand-orange border-brand-orange text-white hover:bg-brand-orange/90 shadow-lg shadow-brand-orange/20"
                    >
                        Confirm Delete
                    </Button>
                </div>
            </div>
        </Modal>
    );
};
