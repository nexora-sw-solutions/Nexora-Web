"use client";

import React from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

const ROUTE_LABELS: Record<string, string> = {
    client: 'Client Portal',
    staff: 'Staff Dashboard',
    dashboard: 'Dashboard',
    projects: 'Projects',
    documents: 'Documents',
    tickets: 'Tickets',
    approvals: 'Approvals',
    settings: 'Settings',
    clients: 'Clients',
    tasks: 'Kanban Board',
    reports: 'Reports & Analytics',
    employees: 'Team Directory',
    login: 'Login',
    'forgot-password': 'Password Recovery',
    'reset-password': 'Password Reset'
};

export const Breadcrumbs: React.FC = () => {
    const pathname = usePathname();
    
    // Split pathname and filter out empty segments
    const pathSegments = pathname.split('/').filter(Boolean);

    if (pathSegments.length === 0) return null;

    return (
        <nav className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-white/40 light:text-black/40">
            <Link
                href="/"
                className="flex items-center hover:text-white light:hover:text-black transition-colors"
            >
                <Home size={12} className="mr-1.5" />
                Nexora
            </Link>

            {pathSegments.map((segment, index) => {
                const label = ROUTE_LABELS[segment] || segment.charAt(0).toUpperCase() + segment.slice(1);
                const href = '/' + pathSegments.slice(0, index + 1).join('/');
                const isLast = index === pathSegments.length - 1;

                return (
                    <React.Fragment key={href}>
                        <ChevronRight size={12} className="text-white/20 light:text-black/10" />
                        {isLast ? (
                            <span className="text-brand-purple font-black">
                                {label}
                            </span>
                        ) : (
                            <Link
                                href={href}
                                className="hover:text-white light:hover:text-black transition-colors"
                            >
                                {label}
                            </Link>
                        )}
                    </React.Fragment>
                );
            })}
        </nav>
    );
};
