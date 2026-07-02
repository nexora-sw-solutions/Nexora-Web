"use client";

import React from 'react';
import { Sun, Moon, Sparkles } from 'lucide-react';
import { useTheme, Theme } from '@/context/ThemeContext';
import { cn } from '@/utilities/cn';
import { motion } from 'framer-motion';

export const ThemeToggle: React.FC<{ className?: string }> = ({ className }) => {
    const { theme, setTheme } = useTheme();

    const themes: Theme[] = ['light', 'dark', 'hybrid'];
    
    const cycleTheme = () => {
        const currentIndex = themes.indexOf(theme);
        const nextIndex = (currentIndex + 1) % themes.length;
        setTheme(themes[nextIndex]);
    };

    const icons = {
        light: <Sun size={16} className="text-amber-500" />,
        dark: <Moon size={16} className="text-indigo-400" />,
        hybrid: <Sparkles size={16} className="text-brand-orange" />
    };

    const labels = {
        light: 'Light Mode',
        dark: 'Dark Mode',
        hybrid: 'Hybrid Mode'
    };

    return (
        <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={cycleTheme}
            className={cn(
                "flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all text-xs font-bold uppercase tracking-widest",
                "light:bg-black/5 light:border-black/5 light:text-black light:hover:bg-black/10",
                className
            )}
            title={`Switch Theme (Current: ${labels[theme]})`}
        >
            <span className="flex items-center justify-center">
                {icons[theme]}
            </span>
            <span>
                {theme}
            </span>
        </motion.button>
    );
};
