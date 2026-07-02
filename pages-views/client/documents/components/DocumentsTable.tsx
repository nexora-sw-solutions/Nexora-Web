import React, { useState } from 'react';
import { cn } from '@/utilities/cn';
import { Document } from '@/types';
import { Card } from '@/components/shared/Card';
import { Table } from '@/components/shared/Table';
import { Button } from '@/components/shared/Button';
import { FileText, Download, Search, Edit2, Trash2 } from 'lucide-react';

interface DocumentsTableProps {
    documents: Document[];
    isClientTab?: boolean;
    onUpdate?: (doc: Document) => void;
    onDelete?: (doc: Document) => void;
}

const CATEGORIES: { value: Document['category'] | 'all'; label: string }[] = [
    { value: 'all', label: 'All Files' },
    { value: 'contract', label: 'Contracts' },
    { value: 'requirement', label: 'Requirements' },
    { value: 'design', label: 'Design Specs' },
    { value: 'manual', label: 'User Manuals' }
];

export const DocumentsTable: React.FC<DocumentsTableProps> = ({ 
    documents, 
    isClientTab = false, 
    onUpdate, 
    onDelete 
}) => {
    const [selectedCategory, setSelectedCategory] = useState<Document['category'] | 'all'>('all');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredDocs = documents.filter(doc => {
        const matchesCategory = selectedCategory === 'all' || doc.category === selectedCategory;
        const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const columns = [
        {
            header: 'Name',
            key: 'name',
            render: (doc: Document) => (
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-brand-purple shrink-0">
                        <FileText size={16} />
                    </div>
                    <div className="min-w-0">
                        <p className="font-bold text-white light:text-black truncate max-w-xs sm:max-w-md" title={doc.name}>
                            {doc.name}
                        </p>
                        <p className="text-[10px] text-white/30 light:text-black/30 mt-0.5 uppercase font-bold">{doc.fileType}</p>
                    </div>
                </div>
            )
        },
        {
            header: 'Category',
            key: 'category',
            render: (doc: Document) => (
                <span className="inline-flex px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-white/60 text-[10px] font-black uppercase tracking-wider light:bg-black/5 light:border-black/5 light:text-black/60">
                    {doc.category}
                </span>
            ),
            className: 'hidden sm:table-cell'
        },
        {
            header: 'Version',
            key: 'version',
            render: (doc: Document) => (
                <span className="text-xs text-white/40 light:text-black/40 font-bold">v{doc.version}</span>
            ),
            className: 'hidden md:table-cell'
        },
        {
            header: 'Size',
            key: 'fileSize',
            render: (doc: Document) => (
                <span className="text-xs text-white/50 light:text-black/50 font-bold">{doc.fileSize}</span>
            ),
            className: 'hidden sm:table-cell'
        },
        {
            header: 'Uploaded',
            key: 'uploadedAt',
            render: (doc: Document) => (
                <div>
                    <p className="text-xs text-white light:text-black font-bold">{doc.uploadedAt}</p>
                    <p className="text-[9px] text-white/30 light:text-black/30 mt-0.5">{doc.uploadedBy}</p>
                </div>
            )
        },
        {
            header: 'Actions',
            key: 'actions',
            render: (doc: Document) => (
                <div className="flex items-center gap-2">
                    <Button
                        size="sm"
                        variant="outline"
                        className="py-1 px-2 text-[10px] flex items-center gap-1.5 font-black uppercase"
                        onClick={() => doc.fileUrl && doc.fileUrl !== '#' && window.open(doc.fileUrl, '_blank')}
                        title="Download"
                    >
                        <Download size={12} />
                    </Button>
                    
                    {isClientTab && onUpdate && onDelete && (
                        <>
                            <Button
                                size="sm"
                                variant="outline"
                                className="py-1 px-2 text-[10px] flex items-center gap-1.5 font-black uppercase text-brand-cyan border-brand-cyan/20 hover:bg-brand-cyan/10"
                                onClick={() => onUpdate(doc)}
                                title="Edit Name"
                            >
                                <Edit2 size={12} />
                            </Button>
                            <Button
                                size="sm"
                                variant="outline"
                                className="py-1 px-2 text-[10px] flex items-center gap-1.5 font-black uppercase text-brand-orange border-brand-orange/20 hover:bg-brand-orange/10"
                                onClick={() => onDelete(doc)}
                                title="Delete"
                            >
                                <Trash2 size={12} />
                            </Button>
                        </>
                    )}
                </div>
            )
        }
    ];

    return (
        <div className="space-y-5">
            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat.value}
                            onClick={() => setSelectedCategory(cat.value)}
                            className={cn(
                                'px-4 py-2 text-xs font-bold uppercase tracking-widest border rounded-xl transition-all',
                                selectedCategory === cat.value
                                    ? 'bg-brand-purple border-brand-purple text-white shadow-lg shadow-brand-purple/20'
                                    : 'border-white/10 text-white/60 hover:text-white hover:bg-white/5 light:border-black/10 light:text-black/60 light:hover:bg-black/5'
                            )}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                <div className="relative w-full sm:w-64">
                    <div className="flex items-center gap-2 px-3 py-2 bg-white/5 border border-white/10 rounded-2xl light:bg-black/5 light:border-black/5 focus-within:border-brand-purple/50 transition-all">
                        <Search size={14} className="text-white/40 light:text-black/40" />
                        <input
                            type="text"
                            placeholder="Filter files..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-transparent text-xs font-bold text-white light:text-black placeholder-white/30 light:placeholder-black/30 focus:outline-none w-full"
                        />
                    </div>
                </div>
            </div>

            {/* Files Table */}
            <Card className="p-4 overflow-hidden" glowVariant="purple">
                <Table
                    columns={columns}
                    data={filteredDocs}
                    emptyMessage="No documents found matching your filters."
                />
            </Card>
        </div>
    );
};
