"use client";

import React from 'react';
import { Inbox } from 'lucide-react';
import { cn } from '@/utilities/cn';

interface EmptyStateProps {
    title: string;
    description: string;
    icon?: React.ReactNode;
    action?: React.ReactNode;
    className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
    title,
    description,
    icon,
    action,
    className
}) => {
    return (
        <div className={cn("flex flex-col items-center justify-center text-center p-8 max-w-md mx-auto", className)}>
            <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-white/40 mb-6 light:bg-black/[0.03] light:border-black/5 light:text-black/40">
                {icon || <Inbox size={28} />}
            </div>
            
            <h3 className="text-lg font-bold text-white light:text-black mb-2">
                {title}
            </h3>
            
            <p className="text-sm text-white/50 light:text-black/50 leading-relaxed mb-6">
                {description}
            </p>
            
            {action && (
                <div className="flex justify-center">
                    {action}
                </div>
            )}
        </div>
    );
};
