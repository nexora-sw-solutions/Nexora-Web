"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/utilities/cn';
import { motion, AnimatePresence } from 'framer-motion';

interface DatePickerProps {
    label?: string;
    value: string; // YYYY-MM-DD format
    onChange: (value: string) => void;
    className?: string;
    required?: boolean;
}

export const DatePicker: React.FC<DatePickerProps> = ({
    label,
    value,
    onChange,
    className,
    required = false
}) => {
    const [isOpen, setIsOpen] = useState(false);
    
    // Parse value date, fallback to today
    const initialDate = value ? new Date(value) : new Date();
    const [currentYear, setCurrentYear] = useState(initialDate.getFullYear());
    const [currentMonth, setCurrentMonth] = useState(initialDate.getMonth()); // 0-indexed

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

    // Sync state when value changes from outside
    useEffect(() => {
        if (value) {
            const parsed = new Date(value);
            if (!isNaN(parsed.getTime())) {
                setCurrentYear(parsed.getFullYear());
                setCurrentMonth(parsed.getMonth());
            }
        }
    }, [value]);

    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    const weekdays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

    const handlePrevMonth = () => {
        if (currentMonth === 0) {
            setCurrentMonth(11);
            setCurrentYear(currentYear - 1);
        } else {
            setCurrentMonth(currentMonth - 1);
        }
    };

    const handleNextMonth = () => {
        if (currentMonth === 11) {
            setCurrentMonth(0);
            setCurrentYear(currentYear + 1);
        } else {
            setCurrentMonth(currentMonth + 1);
        }
    };

    const getDays = () => {
        const firstDay = new Date(currentYear, currentMonth, 1);
        const days = [];
        
        // Offset starting day
        const offset = firstDay.getDay();
        for (let i = 0; i < offset; i++) {
            days.push(null);
        }

        const lastDay = new Date(currentYear, currentMonth + 1, 0).getDate();
        for (let d = 1; d <= lastDay; d++) {
            days.push(new Date(currentYear, currentMonth, d));
        }

        return days;
    };

    const handleDateSelect = (date: Date) => {
        // Format YYYY-MM-DD with local time offset safety
        const offsetDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
        const formatted = offsetDate.toISOString().split('T')[0];
        onChange(formatted);
        setIsOpen(false);
    };

    const formatDateForDisplay = (val: string) => {
        if (!val) return "Select date...";
        const date = new Date(val);
        if (isNaN(date.getTime())) return "Select date...";
        return date.toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const isToday = (date: Date) => {
        const today = new Date();
        return date.getDate() === today.getDate() &&
               date.getMonth() === today.getMonth() &&
               date.getFullYear() === today.getFullYear();
    };

    const isSelected = (date: Date) => {
        if (!value) return false;
        const sel = new Date(value);
        return date.getDate() === sel.getDate() &&
               date.getMonth() === sel.getMonth() &&
               date.getFullYear() === sel.getFullYear();
    };

    const days = getDays();

    return (
        <div className={cn("space-y-1.5 w-full text-left relative", className)} ref={containerRef}>
            {label && (
                <label className="block text-xs font-bold uppercase tracking-widest text-white/50 light:text-black/50">
                    {label} {required && <span className="text-red-500">*</span>}
                </label>
            )}

            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                    "w-full px-4 py-3 bg-white/[0.02] border border-white/10 rounded-2xl text-white text-sm font-bold flex items-center justify-between transition-all focus:outline-none focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple/50",
                    "light:bg-black/[0.02] light:border-black/10 light:text-black light:focus:border-brand-purple/50",
                    isOpen ? "border-brand-purple/50 ring-2 ring-brand-purple/20" : ""
                )}
            >
                <span>{formatDateForDisplay(value)}</span>
                <CalendarIcon 
                    size={16} 
                    className={cn(
                        "text-white/40 light:text-black/40 transition-colors", 
                        isOpen ? "text-brand-purple" : ""
                    )} 
                />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -5, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -5, scale: 0.98 }}
                        transition={{ duration: 0.15, ease: 'easeOut' }}
                        className={cn(
                            "absolute z-50 w-72 mt-1 bg-[#0d0d15] border border-white/10 rounded-2xl shadow-xl p-4 select-none",
                            "light:bg-white light:border-black/5 light:shadow-black/10"
                        )}
                    >
                        {/* Calendar Header */}
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="text-xs font-bold text-white light:text-black">
                                {months[currentMonth]} {currentYear}
                            </h4>
                            <div className="flex items-center gap-1">
                                <button
                                    type="button"
                                    onClick={handlePrevMonth}
                                    className="p-1 rounded-lg hover:bg-white/5 light:hover:bg-black/5 text-white/50 hover:text-white light:text-black/50 light:hover:text-black transition-colors"
                                >
                                    <ChevronLeft size={16} />
                                </button>
                                <button
                                    type="button"
                                    onClick={handleNextMonth}
                                    className="p-1 rounded-lg hover:bg-white/5 light:hover:bg-black/5 text-white/50 hover:text-white light:text-black/50 light:hover:text-black transition-colors"
                                >
                                    <ChevronRight size={16} />
                                </button>
                            </div>
                        </div>

                        {/* Weekday labels */}
                        <div className="grid grid-cols-7 gap-1 text-center mb-2">
                            {weekdays.map((wd) => (
                                <span key={wd} className="text-[10px] font-bold text-white/30 light:text-black/30">
                                    {wd}
                                </span>
                            ))}
                        </div>

                        {/* Days Grid */}
                        <div className="grid grid-cols-7 gap-1 text-center">
                            {days.map((day, idx) => {
                                if (!day) {
                                    return <div key={`empty-${idx}`} />;
                                }

                                const selected = isSelected(day);
                                const today = isToday(day);

                                return (
                                    <button
                                        key={day.toISOString()}
                                        type="button"
                                        onClick={() => handleDateSelect(day)}
                                        className={cn(
                                            "h-8 w-8 text-xs font-bold rounded-lg flex items-center justify-center transition-all",
                                            "hover:bg-white/10 light:hover:bg-black/5",
                                            today ? "border border-brand-purple/50 text-brand-purple" : "text-white/80 light:text-black/80",
                                            selected ? "bg-brand-purple text-white hover:bg-brand-purple/90 border-none" : ""
                                        )}
                                    >
                                        {day.getDate()}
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
