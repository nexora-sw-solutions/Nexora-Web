"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utilities/cn';

interface ButtonProps extends React.ComponentPropsWithoutRef<typeof motion.button> {
    variant?: 'primary' | 'secondary' | 'danger' | 'outline' | 'glass';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
    children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    size = 'md',
    isLoading = false,
    className,
    disabled,
    children,
    ...props
}) => {
    const baseStyle = "inline-flex items-center justify-center font-bold rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-brand-purple/50 disabled:opacity-50 disabled:cursor-not-allowed select-none";
    
    const variants = {
        primary: "bg-white text-black hover:bg-white/90 active:scale-95 shadow-lg shadow-white/5",
        secondary: "bg-brand-purple text-white hover:bg-brand-purple/90 active:scale-95 shadow-lg shadow-brand-purple/20",
        danger: "bg-red-500 text-white hover:bg-red-600 active:scale-95 shadow-lg shadow-red-500/20",
        outline: "border border-white/10 bg-transparent text-white hover:bg-white/5 hover:border-white/20 active:scale-95",
        glass: "glass text-white hover:bg-white/10 active:scale-95 border border-white/10"
    };

    // Make sure we have light mode overrides for text color
    const lightModeOverrides = "light:text-black light:border-black/10 light:hover:bg-black/5 light:bg-black/[0.02]";
    
    const sizes = {
        sm: "px-4 py-2 text-xs",
        md: "px-6 py-3 text-sm",
        lg: "px-8 py-4 text-base"
    };

    return (
        <motion.button
            whileTap={disabled || isLoading ? undefined : { scale: 0.98 }}
            disabled={disabled || isLoading}
            className={cn(
                baseStyle,
                variants[variant],
                sizes[size],
                variant === 'outline' || variant === 'glass' ? lightModeOverrides : '',
                className
            )}
            {...props}
        >
            {isLoading ? (
                <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Loading...
                </span>
            ) : children}
        </motion.button>
    );
};
