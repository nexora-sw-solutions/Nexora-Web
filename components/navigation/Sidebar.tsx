"use client";

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
    LayoutDashboard, Briefcase, Ticket, FolderOpen, 
    CheckCircle2, Settings, LogOut, Users, CheckSquare, 
    BarChart3, UserCheck, Menu, X, ChevronLeft, ChevronRight,
    Sparkles
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/utilities/cn';

interface SidebarProps {
    type: 'client' | 'staff';
}

interface SidebarItem {
    label: string;
    href: string;
    icon: React.ComponentType<{ className?: string; size?: number }>;
    roles?: string[]; // Optional role lock for staff items
}

export const Sidebar: React.FC<SidebarProps> = ({ type }) => {
    const pathname = usePathname();
    const { user, logout } = useAuth();
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isOpenMobile, setIsOpenMobile] = useState(false);

    const clientItems: SidebarItem[] = [
        { label: 'Dashboard', href: '/client/dashboard', icon: LayoutDashboard },
        { label: 'Projects', href: '/client/projects', icon: Briefcase },
        { label: 'Documents', href: '/client/documents', icon: FolderOpen },
        { label: 'Tickets', href: '/client/tickets', icon: Ticket },
        { label: 'Approvals', href: '/client/approvals', icon: CheckCircle2 },
        { label: 'Settings', href: '/client/settings', icon: Settings }
    ];

    const staffItems: SidebarItem[] = [
        { label: 'Dashboard', href: '/staff/dashboard', icon: LayoutDashboard },
        { label: 'Clients', href: '/staff/clients', icon: Users, roles: ['admin', 'pm'] },
        { label: 'Projects', href: '/staff/projects', icon: Briefcase },
        { label: 'Group', href: '/staff/group', icon: Users },
        { label: 'Kanban Tasks', href: '/staff/tasks', icon: CheckSquare },
        { label: 'Ticket Desk', href: '/staff/tickets', icon: Ticket },
        { label: 'Reports & Stats', href: '/staff/reports', icon: BarChart3, roles: ['admin', 'pm'] },
        { label: 'Team Directory', href: '/staff/employees', icon: UserCheck },
        { label: 'Settings', href: '/staff/settings', icon: Settings }
    ];

    const items = type === 'client' ? clientItems : staffItems;

    // Filter items based on user role (for RBAC simulation)
    const filteredItems = items.filter(item => {
        if (!item.roles || !user) return true;
        return item.roles.includes(user.role);
    });

    const getRoleLabel = (role?: string) => {
        if (!role) return '';
        const labels = {
            admin: 'Super Admin',
            pm: 'Project Manager',
            developer: 'Developer',
            client: 'Client'
        };
        return labels[role as keyof typeof labels] || role;
    };

    const navList = (
        <nav className="space-y-1.5 px-3 py-4 flex-1">
            {filteredItems.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;

                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsOpenMobile(false)}
                        className={cn(
                            "flex items-center gap-3.5 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all relative group select-none text-white/50 hover:text-white hover:bg-white/[0.02] light:text-black/50 light:hover:text-black light:hover:bg-black/[0.02]",
                            isActive ? "text-white bg-white/[0.03] border border-white/10 light:bg-black/5 light:border-black/5 light:text-black font-black" : "border border-transparent"
                        )}
                    >
                        {isActive && (
                            <motion.div
                                layoutId="active-indicator"
                                className="absolute left-1 w-1 h-6 rounded-full bg-brand-purple"
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            />
                        )}
                        <Icon size={18} className={cn("shrink-0", isActive ? "text-brand-purple" : "group-hover:text-brand-purple/80")} />
                        <span className={cn(
                            "transition-all duration-300 whitespace-nowrap",
                            isCollapsed ? "opacity-0 w-0 overflow-hidden pointer-events-none" : "opacity-100 w-auto"
                        )}>
                            {item.label}
                        </span>
                    </Link>
                );
            })}
        </nav>
    );

    return (
        <>
            {/* Mobile Navbar Header */}
            <header className="lg:hidden w-full h-16 bg-[#020205] border-b border-white/10 flex items-center justify-between px-4 fixed top-0 left-0 z-40 light:bg-white light:border-black/5">
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-orange to-brand-purple flex items-center justify-center font-black text-white text-sm">N</div>
                    <span className="font-black text-white light:text-black text-lg tracking-tight">Nexora</span>
                </Link>
                <button
                    onClick={() => setIsOpenMobile(!isOpenMobile)}
                    className="p-2 text-white light:text-black hover:bg-white/5 light:hover:bg-black/5 rounded-xl"
                >
                    {isOpenMobile ? <X size={20} /> : <Menu size={20} />}
                </button>
            </header>

            {/* Mobile Drawer */}
            <div className={cn(
                "fixed inset-0 z-30 lg:hidden transform transition-transform duration-300 ease-in-out",
                isOpenMobile ? "translate-x-0" : "-translate-x-full"
            )}>
                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsOpenMobile(false)} />
                <div className="relative w-72 h-full bg-[#030307] border-r border-white/10 flex flex-col pt-20 light:bg-white light:border-black/5">
                    {navList}
                    
                    {/* Mobile User Profile Section */}
                    <div className="p-4 border-t border-white/10 light:border-black/5 flex flex-col gap-3">
                        {user && (
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center font-black text-brand-purple text-sm">
                                    {user.avatar}
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="text-sm font-bold text-white light:text-black truncate">{user.name}</p>
                                    <p className="text-xs text-white/40 light:text-black/40 truncate">{getRoleLabel(user.role)}</p>
                                </div>
                            </div>
                        )}
                        <button
                            onClick={logout}
                            className="flex items-center gap-3 w-full px-4 py-3.5 rounded-2xl text-sm font-bold text-red-400 hover:bg-red-500/10 transition-colors border border-transparent"
                        >
                            <LogOut size={18} />
                            Log Out
                        </button>
                    </div>
                </div>
            </div>

            {/* Desktop Sidebar */}
            <aside 
                className={cn(
                    "hidden lg:flex flex-col bg-[#030307] border-r border-white/10 h-screen sticky top-0 transition-all duration-300 z-30 light:bg-white light:border-black/5",
                    isCollapsed ? "w-20" : "w-64"
                )}
            >
                {/* Logo Area */}
                <div className="h-20 flex items-center justify-between px-6 border-b border-white/10 light:border-black/5 relative">
                    <Link href="/" className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-orange to-brand-purple flex items-center justify-center font-black text-white text-base shadow-lg shadow-brand-purple/20">N</div>
                        <span className={cn(
                            "font-black text-white light:text-black text-xl tracking-tight transition-all duration-300",
                            isCollapsed ? "opacity-0 w-0 overflow-hidden" : "opacity-100 w-auto"
                        )}>
                            Nexora
                        </span>
                    </Link>
                    
                    {/* Collapse Toggle Button */}
                    <button
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:bg-white/10 hover:text-white transition-all shadow-xl light:bg-white light:border-black/10 light:text-black/60 light:hover:bg-black/5 z-40"
                    >
                        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
                    </button>
                </div>

                {/* Sidebar Navigation Links */}
                {navList}

                {/* Desktop Sidebar Footer / Profile Info */}
                <div className="p-4 border-t border-white/10 light:border-black/5 flex flex-col gap-2.5">
                    {user && !isCollapsed && (
                        <div className="p-3 bg-white/[0.02] border border-white/5 rounded-2xl flex items-center gap-3 light:bg-black/[0.01]">
                            <div className="w-10 h-10 rounded-xl bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center font-black text-brand-purple text-sm shrink-0">
                                {user.avatar}
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-bold text-white light:text-black truncate">{user.name}</p>
                                <span className="inline-flex px-2 py-0.5 rounded-md bg-brand-purple/10 border border-brand-purple/20 text-[10px] font-black text-brand-purple uppercase tracking-wider mt-0.5">
                                    {getRoleLabel(user.role)}
                                </span>
                            </div>
                        </div>
                    )}
                    
                    {user && isCollapsed && (
                        <div className="w-12 h-12 mx-auto rounded-xl bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center font-black text-brand-purple text-sm mb-2" title={user.name}>
                            {user.avatar}
                        </div>
                    )}

                    <button
                        onClick={logout}
                        className={cn(
                            "flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold text-red-400 hover:bg-red-500/10 transition-colors border border-transparent select-none",
                            isCollapsed ? "justify-center" : ""
                        )}
                        title="Log Out"
                    >
                        <LogOut size={18} className="shrink-0" />
                        <span className={cn(
                            "transition-all duration-300 whitespace-nowrap",
                            isCollapsed ? "opacity-0 w-0 overflow-hidden pointer-events-none" : "opacity-100 w-auto"
                        )}>
                            Log Out
                        </span>
                    </button>
                </div>
            </aside>
        </>
    );
};
