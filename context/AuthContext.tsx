"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';

export type UserRole = 'client' | 'admin' | 'pm' | 'developer';

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    company?: string;
    avatar?: string;
    title?: string;
}

interface AuthContextType {
    user: User | null;
    login: (email: string) => Promise<boolean>;
    logout: () => void;
    isLoading: boolean;
    hasRole: (roles: UserRole[]) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const MOCK_USERS: Record<string, User> = {
    'client@nexora.com': {
        id: 'usr-client',
        name: 'Alex Mercer',
        email: 'client@nexora.com',
        role: 'client',
        company: 'Acme Corporation',
        title: 'Product Director',
        avatar: 'AM'
    },
    'admin@nexora.com': {
        id: 'usr-admin',
        name: 'Marcus Vance',
        email: 'admin@nexora.com',
        role: 'admin',
        title: 'Managing Director & Founder',
        avatar: 'MV'
    },
    'pm@nexora.com': {
        id: 'usr-pm',
        name: 'Sarah Jenkins',
        email: 'pm@nexora.com',
        role: 'pm',
        title: 'Senior Project Manager',
        avatar: 'SJ'
    },
    'dev@nexora.com': {
        id: 'usr-dev',
        name: 'Alex Rivera',
        email: 'dev@nexora.com',
        role: 'developer',
        title: 'Lead Frontend Engineer',
        avatar: 'AR'
    }
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        // Load session from localStorage on mount
        const savedUser = localStorage.getItem('nexora-user');
        let parsed: User | null = null;
        if (savedUser) {
            try {
                parsed = JSON.parse(savedUser);
            } catch {
                localStorage.removeItem('nexora-user');
            }
        }
        const userToSet = parsed;
        setTimeout(() => {
            if (userToSet) {
                setUser(userToSet);
            }
            setIsLoading(false);
        }, 0);
    }, []);

    useEffect(() => {
        if (!isLoading) {
            const isAuthRoute = pathname.match(/\/client\/(login|register|forgot-password)/);
            const isClientDashboard = pathname.startsWith('/client/dashboard') || (pathname.startsWith('/client') && !isAuthRoute);
            const isStaffDashboard = pathname.startsWith('/staff');

            if (!user) {
                if (isClientDashboard || isStaffDashboard) {
                    router.push('/client/login');
                }
            } else {
                if (isAuthRoute) {
                    if (user.role === 'client') {
                        router.push('/client/dashboard');
                    } else {
                        router.push('/staff/dashboard');
                    }
                }
            }
        }
    }, [user, isLoading, pathname, router]);

    const login = async (email: string): Promise<boolean> => {
        setIsLoading(true);
        // Simulate network latency
        await new Promise((resolve) => setTimeout(resolve, 800));

        const matchedUser = MOCK_USERS[email.toLowerCase().trim()];
        if (matchedUser) {
            setUser(matchedUser);
            localStorage.setItem('nexora-user', JSON.stringify(matchedUser));
            setIsLoading(false);
            return true;
        }

        // Allow arbitrary emails to log in as client for testing flexibility, if desired,
        // or restrict it. Let's restrict it to the mock accounts or create a fallback
        // client account for other emails to make it very flexible.
        const fallbackUser: User = {
            id: `usr-${Math.random().toString(36).substr(2, 9)}`,
            name: email.split('@')[0],
            email: email,
            role: 'client',
            company: 'Guest Enterprise',
            title: 'Guest Representative',
            avatar: email.substring(0, 2).toUpperCase()
        };
        setUser(fallbackUser);
        localStorage.setItem('nexora-user', JSON.stringify(fallbackUser));
        setIsLoading(false);
        return true;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('nexora-user');
        router.push('/client/login');
    };

    const hasRole = (roles: UserRole[]): boolean => {
        if (!user) return false;
        return roles.includes(user.role);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isLoading, hasRole }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
