import React from 'react';
import { Button } from '@/components/shared/Button';
import { Upload } from 'lucide-react';

interface UploadDocumentButtonProps {
    onClick: () => void;
}

export const UploadDocumentButton: React.FC<UploadDocumentButtonProps> = ({ onClick }) => {
    return (
        <Button
            onClick={onClick}
            className="flex items-center gap-2"
        >
            <Upload size={16} />
            Upload File
        </Button>
    );
};
