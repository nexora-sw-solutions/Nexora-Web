"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface CustomSelectProps {
    options: string[];
    value: string;
    onChange: (value: string) => void;
    label?: string;
}

const CustomSelect: React.FC<CustomSelectProps> = ({ options, value, onChange, label }) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="space-y-2 relative" ref={containerRef}>
            {label && <label className="text-xs font-bold uppercase tracking-widest text-black/50">{label}</label>}

            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                style={{ '--radius': '16px' } as React.CSSProperties}
                className="w-full px-6 py-4 rounded-2xl bg-black/5 flex items-center justify-between group transition-all duration-500 hover:-translate-y-1 hover:shadow-brand-purple/10 glass-gradient-border"
            >
                <span className={value ? "text-black" : "text-black/50"}>
                    {value || "Select an option..."}
                </span>
                <ChevronDown
                    size={20}
                    className={`text-black/30 group-hover:text-brand-purple transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute z-50 w-full mt-2 bg-white rounded-2xl shadow-2xl border border-black/5 overflow-hidden"
                    >
                        <div className="py-2 max-h-60 overflow-y-auto" data-lenis-prevent>
                            {options.map((option) => (
                                <button
                                    key={option}
                                    type="button"
                                    onClick={() => {
                                        onChange(option);
                                        setIsOpen(false);
                                    }}
                                    className={`w-full px-6 py-3 text-left transition-colors duration-200 hover:text-brand-purple flex items-center justify-between group ${value === option ? 'text-brand-purple bg-brand-purple/5 font-bold' : 'text-black/70'
                                        }`}
                                >
                                    {option}
                                    {value === option && (
                                        <div className="w-1.5 h-1.5 rounded-full bg-brand-purple" />
                                    )}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default CustomSelect;
