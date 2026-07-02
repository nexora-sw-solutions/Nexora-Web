"use client";

import React, { useRef, useState } from 'react';
import { Modal } from '@/components/shared/Modal';
import { Button } from '@/components/shared/Button';
import { CustomSelect } from '@/components/shared/CustomSelect';
import { UploadCloud, X, Sparkles, FileText } from 'lucide-react';
import { Document } from '@/types';
import { cn } from '@/utilities/cn';
import { motion } from 'framer-motion';

interface UploadDocumentModalProps {
    isOpen: boolean;
    onClose: () => void;
    projectId: string;
    onUploadComplete: (doc: Document) => void;
    documentToEdit?: Document | null;
    onUpdateComplete?: (id: string, updatedFields: Partial<Document>) => void;
}

const CATEGORIES = [
    { value: 'requirement', label: 'Requirement' },
    // Ready for future categories:
    // { value: 'contract', label: 'Contract' },
    // { value: 'design', label: 'Design Spec' },
    // { value: 'manual', label: 'User Manual' }
];

export const UploadDocumentModal: React.FC<UploadDocumentModalProps> = ({
    isOpen,
    onClose,
    projectId,
    onUploadComplete,
    documentToEdit = null,
    onUpdateComplete
}) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const dotIndex = documentToEdit?.name.lastIndexOf('.') ?? -1;
    const initialName = documentToEdit 
        ? (dotIndex !== -1 ? documentToEdit.name.substring(0, dotIndex) : documentToEdit.name)
        : '';
    const initialExt = documentToEdit && dotIndex !== -1 ? documentToEdit.name.substring(dotIndex) : '';
    const initialCategory = documentToEdit?.category ?? 'requirement';

    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [category, setCategory] = useState(initialCategory);
    const [customName, setCustomName] = useState(initialName);
    const [fileExtension, setFileExtension] = useState(initialExt);
    
    // Upload Progress
    const [isUploading, setIsUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);

    const isEditMode = !!documentToEdit;

    const handleDragOver = (e: React.DragEvent) => {
        if (isEditMode) return;
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        if (isEditMode) return;
        e.preventDefault();
        setIsDragging(false);
        const files = e.dataTransfer.files;
        if (files && files.length > 0) {
            setSelectedFile(files[0]);
            const dotIndex = files[0].name.lastIndexOf('.');
            const nameWithoutExtension = dotIndex !== -1 ? files[0].name.substring(0, dotIndex) : files[0].name;
            const ext = dotIndex !== -1 ? files[0].name.substring(dotIndex) : '';
            
            setCustomName(nameWithoutExtension);
            setFileExtension(ext);
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            setSelectedFile(files[0]);
            const dotIndex = files[0].name.lastIndexOf('.');
            const nameWithoutExtension = dotIndex !== -1 ? files[0].name.substring(0, dotIndex) : files[0].name;
            const ext = dotIndex !== -1 ? files[0].name.substring(dotIndex) : '';
            
            setCustomName(nameWithoutExtension);
            setFileExtension(ext);
        }
    };

    const handleRemoveFile = () => {
        setSelectedFile(null);
        setCustomName('');
        setFileExtension('');
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleConfirmUpload = () => {
        if (isEditMode) {
            if (documentToEdit && onUpdateComplete) {
                const finalName = customName.trim() 
                    ? `${customName.trim()}${fileExtension}` 
                    : documentToEdit.name;
                
                onUpdateComplete(documentToEdit.id, { name: finalName });
                onClose();
            }
            return;
        }

        if (!selectedFile) return;

        setIsUploading(true);
        setUploadProgress(0);

        const fileSize = selectedFile.size;
        const sizeString = fileSize > 1024 * 1024
            ? `${(fileSize / (1024 * 1024)).toFixed(1)} MB`
            : `${(fileSize / 1024).toFixed(0)} KB`;
        
        const finalName = customName.trim() 
            ? `${customName.trim()}${fileExtension}` 
            : selectedFile.name;

        let progress = 0;
        const interval = setInterval(() => {
            progress += 20;
            if (progress >= 100) {
                clearInterval(interval);
                setUploadProgress(100);

                const newDoc: Document = {
                    id: `doc-${Date.now()}`,
                    name: finalName,
                    category: category as Document['category'],
                    fileUrl: '#',
                    fileSize: sizeString,
                    fileType: selectedFile.name.split('.').pop()?.toUpperCase() || 'Document',
                    uploadedBy: 'Alex Mercer (You)', // Client
                    uploadedAt: new Date().toISOString().split('T')[0],
                    version: '1.0',
                    projectId
                };

                onUploadComplete(newDoc);
                
                // Reset and close after a short success delay
                setTimeout(() => {
                    setIsUploading(false);
                    setUploadProgress(0);
                    setSelectedFile(null);
                    setCustomName('');
                    setFileExtension('');
                    setCategory('requirement');
                    onClose();
                }, 600);
            } else {
                setUploadProgress(progress);
            }
        }, 150);
    };

    const isConfirmDisabled = isEditMode ? !customName.trim() : !selectedFile;

    return (
        <Modal 
            isOpen={isOpen} 
            onClose={isUploading ? () => {} : onClose} 
            title={isEditMode ? "Edit Document" : "Upload Document"} 
            size="md"
        >
            <div className="space-y-6 text-left relative">
                {isUploading ? (
                    // Uploading Screen
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                        <Sparkles size={36} className="text-brand-orange animate-pulse mb-4" />
                        <h4 className="text-lg font-bold text-white light:text-black mb-1">
                            Uploading Your Document
                        </h4>
                        <p className="text-xs text-white/50 light:text-black/50 truncate max-w-xs mb-6">
                            Processing {customName || selectedFile?.name}
                        </p>
                        
                        {/* Progress bar */}
                        <div className="w-full max-w-[280px] h-2.5 bg-white/5 border border-white/10 rounded-full overflow-hidden light:bg-black/5 light:border-black/5">
                            <motion.div
                                className="h-full bg-gradient-to-r from-brand-orange to-brand-purple"
                                animate={{ width: `${uploadProgress}%` }}
                                transition={{ ease: 'easeInOut' }}
                            />
                        </div>
                        <p className="text-xs font-bold text-brand-purple mt-3">{uploadProgress}% Complete</p>
                    </div>
                ) : (
                    // Configuration Form
                    <div className="space-y-5">
                        {/* Dropzone area - ONLY in Upload Mode */}
                        {!isEditMode && (
                            <>
                                {!selectedFile ? (
                                    <div
                                        onDragOver={handleDragOver}
                                        onDragLeave={handleDragLeave}
                                        onDrop={handleDrop}
                                        onClick={() => fileInputRef.current?.click()}
                                        className={cn(
                                            'border-2 border-dashed rounded-[24px] p-8 text-center transition-all cursor-pointer flex flex-col items-center justify-center min-h-[160px]',
                                            isDragging
                                                ? 'border-brand-purple bg-brand-purple/5'
                                                : 'border-white/10 hover:border-brand-purple/40 bg-white/[0.01] light:border-black/10 light:bg-black/[0.01]'
                                        )}
                                    >
                                        <input 
                                            type="file" 
                                            ref={fileInputRef} 
                                            className="hidden" 
                                            onChange={handleFileSelect} 
                                        />
                                        <UploadCloud
                                            size={36}
                                            className={cn('transition-colors mb-3', isDragging ? 'text-brand-purple' : 'text-white/40 light:text-black/40')}
                                        />
                                        <p className="text-sm font-bold text-white light:text-black">
                                            Drag &amp; Drop file here or <span className="text-brand-purple">click to browse</span>
                                        </p>
                                        <p className="text-[10px] text-white/30 light:text-black/30 uppercase font-bold tracking-wider mt-1.5">
                                            PDF, ZIP, DOCX, PNG (Max 50MB)
                                        </p>
                                    </div>
                                ) : (
                                    // Selected file status card
                                    <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl light:bg-black/5 light:border-black/5">
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div className="w-10 h-10 rounded-xl bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-brand-purple shrink-0">
                                                <FileText size={20} />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-sm font-bold text-white light:text-black truncate" title={selectedFile.name}>
                                                    {selectedFile.name}
                                                </p>
                                                <p className="text-[10px] text-white/40 light:text-black/40 mt-0.5 uppercase font-bold">
                                                    {selectedFile.name.split('.').pop()} • {(selectedFile.size / 1024).toFixed(0)} KB
                                                </p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={handleRemoveFile}
                                            className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:bg-white/10 hover:text-white transition-all light:bg-black/5 light:border-black/5"
                                        >
                                            <X size={14} />
                                        </button>
                                    </div>
                                )}
                            </>
                        )}

                        {/* Category Selector (Disabled in Edit Mode) */}
                        <CustomSelect
                            label="Document Category"
                            value={category}
                            onChange={(val) => setCategory(val as Document['category'])}
                            options={CATEGORIES}
                            disabled={isEditMode}
                        />

                        {/* Document Rename Field */}
                        <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-wider text-white/50 light:text-black/50">
                                {isEditMode ? "Document Name" : "Rename Document (Optional)"}
                            </label>
                            <div className="relative">
                                <input
                                    type="text"
                                    value={customName}
                                    onChange={(e) => setCustomName(e.target.value)}
                                    placeholder={isEditMode ? "Enter document name" : "Enter new filename"}
                                    className={cn(
                                        'w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-sm font-bold text-white transition-all',
                                        'focus:outline-none focus:border-brand-purple/50 light:bg-black/5 light:border-black/5 light:text-black placeholder-white/30 light:placeholder-black/30',
                                        isEditMode && !customName.trim() ? 'border-red-500/50 focus:border-red-500' : ''
                                    )}
                                />
                                {fileExtension && (
                                    <span className="absolute right-4 top-3.5 text-xs text-white/30 light:text-black/30 font-bold">
                                        {fileExtension}
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Action buttons */}
                        <div className="flex justify-end gap-3 pt-2">
                            <Button variant="outline" onClick={onClose}>
                                Cancel
                            </Button>
                            <Button
                                onClick={handleConfirmUpload}
                                disabled={isConfirmDisabled}
                                className="shadow-lg shadow-brand-purple/20"
                            >
                                {isEditMode ? "Save Changes" : "Confirm Upload"}
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </Modal>
    );
};
