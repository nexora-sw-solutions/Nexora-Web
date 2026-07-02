"use client";

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/utilities/cn';
import { motion, AnimatePresence } from 'framer-motion';

interface Option {
    value: string;
    label: string;
}

interface CustomSelectProps {
    label?: string;
    value: string;
    onChange: (value: string) => void;
    options: Option[];
    className?: string;
    disabled?: boolean;
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
    label,
    value,
    onChange,
    options,
    className,
    disabled = false
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Close on click outside
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const selectedOption = options.find(opt => opt.value === value) || options[0];

    const handleButtonClick = () => {
        if (!disabled) {
            setIsOpen(!isOpen);
        }
    };

    return (
        <div className={cn("space-y-1.5 w-full text-left relative", className)} ref={containerRef}>
            {label && (
                <label className="block text-xs font-bold uppercase tracking-widest text-white/50 light:text-black/50">
                    {label}
                </label>
            )}

            <button
                type="button"
                onClick={handleButtonClick}
                disabled={disabled}
                className={cn(
                    "w-full px-4 py-3 bg-white/[0.02] border border-white/10 rounded-2xl text-white text-sm font-bold flex items-center justify-between transition-all focus:outline-none focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple/50",
                    "light:bg-black/[0.02] light:border-black/10 light:text-black light:focus:border-brand-purple/50",
                    isOpen ? "border-brand-purple/50 ring-2 ring-brand-purple/20" : "",
                    disabled ? "opacity-50 cursor-not-allowed hover:border-white/10 light:hover:border-black/10" : ""
                )}
            >
                <span>{selectedOption?.label || "Select category..."}</span>
                {!disabled && (
                    <ChevronDown 
                        size={16} 
                        className={cn(
                            "text-white/40 light:text-black/40 transition-transform duration-200", 
                            isOpen ? "rotate-180 text-brand-purple" : ""
                        )} 
                    />
                )}
            </button>

            <AnimatePresence>
                {isOpen && !disabled && (
                    <motion.div
                        initial={{ opacity: 0, y: -5, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -5, scale: 0.98 }}
                        transition={{ duration: 0.15, ease: 'easeOut' }}
                        className={cn(
                            "absolute z-50 w-full mt-1 bg-[#0d0d15] border border-white/10 rounded-2xl shadow-xl overflow-hidden",
                            "light:bg-white light:border-black/5 light:shadow-black/10"
                        )}
                    >
                        <div className="py-1 max-h-60 overflow-y-auto">
                            {options.map((option) => {
                                const isSelected = option.value === value;
                                return (
                                    <button
                                        key={option.value}
                                        type="button"
                                        onClick={() => {
                                            onChange(option.value);
                                            setIsOpen(false);
                                        }}
                                        className={cn(
                                            "w-full px-4 py-2.5 text-left text-sm font-semibold transition-colors duration-150 flex items-center justify-between",
                                            isSelected 
                                                ? "bg-brand-purple/10 text-brand-purple font-bold" 
                                                : "text-white/70 hover:bg-white/5 hover:text-white light:text-black/70 light:hover:bg-black/5 light:hover:text-black"
                                        )}
                                    >
                                        <span>{option.label}</span>
                                        {isSelected && (
                                            <div className="w-1.5 h-1.5 rounded-full bg-brand-purple" />
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
