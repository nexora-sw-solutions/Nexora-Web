"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark' | 'hybrid';

interface ThemeContextType {
    theme: Theme;
    setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
    const [theme, setThemeState] = useState<Theme>('hybrid');

    useEffect(() => {
        // Load initial theme from localStorage if available
        const savedTheme = localStorage.getItem('nexora-theme') as Theme;
        if (savedTheme && ['light', 'dark', 'hybrid'].includes(savedTheme)) {
            setTimeout(() => setThemeState(savedTheme), 0);
        }
    }, []);

    const setTheme = (newTheme: Theme) => {
        setThemeState(newTheme);
        localStorage.setItem('nexora-theme', newTheme);
    };

    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove('light', 'dark', 'hybrid');
        
        if (theme === 'light') {
            root.classList.add('light');
        } else if (theme === 'dark') {
            root.classList.add('dark');
        } else {
            // hybrid acts as dark for sections but allows dynamic override
            root.classList.add('hybrid');
        }
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};
