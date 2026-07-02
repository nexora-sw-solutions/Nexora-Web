"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utilities/cn';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    glowVariant?: 'purple' | 'orange' | 'magenta' | 'none';
    hoverEffect?: boolean;
    onClick?: () => void;
    style?: React.CSSProperties;
}

export const Card: React.FC<CardProps> = ({
    children,
    className,
    glowVariant = 'none',
    hoverEffect = false,
    onClick,
    style
}) => {
    const cardClass = cn(
        "glass rounded-[32px] border border-white/10 p-6 relative overflow-hidden",
        "light:bg-white light:border-black/5 light:shadow-xl light:shadow-black/[0.02]",
        glowVariant === 'purple' ? "hover:border-brand-purple/40 hover:bg-brand-purple/[0.02] hover:shadow-lg hover:shadow-brand-purple/10 light:hover:bg-brand-purple/[0.03]" : "",
        glowVariant === 'orange' ? "hover:border-brand-orange/40 hover:bg-brand-orange/[0.02] hover:shadow-lg hover:shadow-brand-orange/10 light:hover:bg-brand-orange/[0.03]" : "",
        glowVariant === 'magenta' ? "hover:border-brand-magenta/40 hover:bg-brand-magenta/[0.02] hover:shadow-lg hover:shadow-brand-magenta/10 light:hover:bg-brand-magenta/[0.03]" : "",
        hoverEffect ? "transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl" : "",
        onClick ? "cursor-pointer" : "",
        className
    );

    if (onClick) {
        return (
            <motion.div
                onClick={onClick}
                whileHover={hoverEffect ? { y: -4 } : undefined}
                whileTap={{ scale: 0.98 }}
                className={cardClass}
                style={style}
            >
                {children}
            </motion.div>
        );
    }

    return (
        <div className={cardClass} style={style}>
            {children}
        </div>
    );
};
