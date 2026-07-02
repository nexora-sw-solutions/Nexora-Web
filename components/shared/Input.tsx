"use client";

import React, { forwardRef } from 'react';
import { cn } from '@/utilities/cn';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
    label?: string;
    error?: string;
    isTextArea?: boolean;
    endIcon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement & HTMLTextAreaElement, InputProps>(({
    label,
    error,
    isTextArea = false,
    endIcon,
    className,
    type = 'text',
    ...props
}, ref) => {
    const inputStyle = cn(
        "w-full px-4 py-3 bg-white/[0.02] border border-white/10 rounded-2xl text-white placeholder-white/30 focus:outline-none focus:border-brand-purple/50 focus:ring-2 focus:ring-brand-purple/20 transition-all",
        "light:bg-black/[0.02] light:border-black/10 light:text-black light:placeholder-black/30 light:focus:border-brand-purple/50",
        endIcon ? "pr-12" : "",
        error ? "border-red-500/50 focus:border-red-500 focus:ring-red-500/20" : "",
        className
    );

    return (
        <div className="space-y-1.5 w-full text-left">
            {label && (
                <label className="block text-xs font-bold uppercase tracking-widest text-white/50 light:text-black/50">
                    {label}
                </label>
            )}
            
            {isTextArea ? (
                <textarea
                    ref={ref as React.Ref<HTMLTextAreaElement>}
                    className={cn(inputStyle, "min-h-[120px] resize-y")}
                    {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
                />
            ) : (
                <div className="relative">
                    <input
                        ref={ref as React.Ref<HTMLInputElement>}
                        type={type}
                        className={inputStyle}
                        {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
                    />
                    {endIcon && (
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 light:text-black/40">
                            {endIcon}
                        </div>
                    )}
                </div>
            )}

            {error && (
                <p className="text-xs text-red-500 font-medium mt-1">
                    {error}
                </p>
            )}
        </div>
    );
});

Input.displayName = 'Input';
