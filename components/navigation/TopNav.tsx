"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Bell, Search, User as UserIcon, LogOut, Settings, HelpCircle, ChevronLeft, ChevronRight as ChevronRightIcon } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useNotifications } from '@/context/NotificationContext';
import { Breadcrumbs } from '../shared/Breadcrumbs';
import { ThemeToggle } from '../shared/ThemeToggle';
import { Button } from '@/components/shared/Button';
import Link from 'next/link';
import { cn } from '@/utilities/cn';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

// ─── Portal-Scoped Nav History Buttons ───────────────────────────────────────
//
// Strategy: maintain a custom JSON history stack per portal in sessionStorage.
// Navigation uses router.push() to a known portal URL — never router.back()/
// forward() — so it is impossible to escape the portal through these buttons.
//
// Auth / pre-login routes are excluded from the stack so the Back button
// naturally stops at the first authenticated page (e.g. Dashboard).
//
// Two independent stacks, keyed by portal prefix:
//   nexora_nav_stack_client  →  ["/client/dashboard", "/client/projects", …]
//   nexora_nav_stack_staff   →  ["/staff/dashboard",  "/staff/clients",    …]
// Plus an index pointer:
//   nexora_nav_idx_client / nexora_nav_idx_staff

// Routes that belong to a portal but should NOT be added to the nav stack
// (auth flow pages the user should never navigate back into post-login).
const AUTH_SUFFIXES = [
    '/login', '/register', '/forgot-password', '/reset-password',
];

function getPortalPrefix(pathname: string): '/client' | '/staff' | null {
    if (pathname.startsWith('/client')) return '/client';
    if (pathname.startsWith('/staff'))  return '/staff';
    return null;
}

function isNavEligible(pathname: string, prefix: '/client' | '/staff'): boolean {
    // Must be inside the portal and NOT an auth page
    if (!pathname.startsWith(prefix)) return false;
    const suffix = pathname.slice(prefix.length);
    return !AUTH_SUFFIXES.some(s => suffix === s || suffix.startsWith(s + '?'));
}

function stackKey(prefix: '/client' | '/staff') { return `nexora_nav_stack${prefix.replace('/', '_')}`; }
function idxKey(prefix: '/client' | '/staff')   { return `nexora_nav_idx${prefix.replace('/', '_')}`; }

function readStack(prefix: '/client' | '/staff'): string[] {
    try { return JSON.parse(sessionStorage.getItem(stackKey(prefix)) ?? '[]'); }
    catch { return []; }
}
function writeStack(prefix: '/client' | '/staff', stack: string[]) {
    sessionStorage.setItem(stackKey(prefix), JSON.stringify(stack));
}
function readIdx(prefix: '/client' | '/staff'): number {
    return parseInt(sessionStorage.getItem(idxKey(prefix)) ?? '-1', 10);
}
function writeIdx(prefix: '/client' | '/staff', idx: number) {
    sessionStorage.setItem(idxKey(prefix), String(idx));
}
const NavHistoryButtons: React.FC = () => {
    const router   = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    
    const fullPath = searchParams && searchParams.toString()
        ? `${pathname}?${searchParams.toString()}`
        : pathname;

    const [canGoBack,    setCanGoBack]    = useState(false);
    const [canGoForward, setCanGoForward] = useState(false);

    // Ref flags so the pathname effect knows whether the change was triggered
    // by our own push (stack navigation) or an external link click.
    const internalNavRef = useRef(false);

    const syncButtons = useCallback((prefix: '/client' | '/staff') => {
        const stack = readStack(prefix);
        const idx   = readIdx(prefix);
        setCanGoBack(idx > 0);
        setCanGoForward(idx < stack.length - 1);
    }, []);

    useEffect(() => {
        const prefix = getPortalPrefix(fullPath);

        // Not inside a portal — hide/disable both buttons
        if (!prefix) {
            setCanGoBack(false);
            setCanGoForward(false);
            return;
        }

        if (internalNavRef.current) {
            // This pathname change was triggered by our own router.push —
            // the stack was already updated in handleBack/Forward, just sync UI.
            internalNavRef.current = false;
            syncButtons(prefix);
            return;
        }

        // External navigation (link click, browser reload, direct URL entry).
        // Only push to stack when the page is eligible (not an auth route).
        if (!isNavEligible(fullPath, prefix)) {
            // Auth page — reset this portal's stack so pressing Back after login
            // doesn't take the user back to login.
            writeStack(prefix, []);
            writeIdx(prefix, -1);
            setCanGoBack(false);
            setCanGoForward(false);
            return;
        }

        const stack = readStack(prefix);
        const idx   = readIdx(prefix);
        const current = stack[idx];

        // Deduplicate: don't push the same page twice in a row
        if (current === fullPath) {
            syncButtons(prefix);
            return;
        }

        // Truncate any forward history (user navigated via a link, not Forward)
        const newStack = stack.slice(0, idx + 1);
        newStack.push(fullPath);
        writeStack(prefix, newStack);
        writeIdx(prefix, newStack.length - 1);
        syncButtons(prefix);
    }, [fullPath, syncButtons]);

    const handleBack = useCallback(() => {
        const prefix = getPortalPrefix(fullPath);
        if (!prefix) return;
        const stack = readStack(prefix);
        const idx   = readIdx(prefix);
        if (idx <= 0) return;
        const target = stack[idx - 1];
        writeIdx(prefix, idx - 1);
        internalNavRef.current = true;
        router.push(target);
    }, [fullPath, router]);

    const handleForward = useCallback(() => {
        const prefix = getPortalPrefix(fullPath);
        if (!prefix) return;
        const stack = readStack(prefix);
        const idx   = readIdx(prefix);
        if (idx >= stack.length - 1) return;
        const target = stack[idx + 1];
        writeIdx(prefix, idx + 1);
        internalNavRef.current = true;
        router.push(target);
    }, [fullPath, router]);

    const btnBase     = 'w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-200';
    const btnActive   = 'bg-white/5 border border-white/10 text-white/70 hover:bg-white/10 hover:text-white hover:scale-105 active:scale-95 light:bg-black/5 light:border-black/10 light:text-black/60 light:hover:bg-black/10 light:hover:text-black';
    const btnDisabled = 'text-white/15 cursor-not-allowed light:text-black/15';

    return (
        <div className="flex items-center gap-1 mr-3">
            <button
                onClick={handleBack}
                disabled={!canGoBack}
                title="Go back"
                aria-label="Go back"
                className={cn(btnBase, canGoBack ? btnActive : btnDisabled)}
            >
                <ChevronLeft size={16} />
            </button>
            <button
                onClick={handleForward}
                disabled={!canGoForward}
                title="Go forward"
                aria-label="Go forward"
                className={cn(btnBase, canGoForward ? btnActive : btnDisabled)}
            >
                <ChevronRightIcon size={16} />
            </button>
        </div>
    );
};
// ─────────────────────────────────────────────────────────────────────────────


export const TopNav: React.FC = () => {
    const { user, logout } = useAuth();
    const { notifications, unreadCount } = useNotifications();
    const [isNotificationOpen, setIsNotificationOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [showSearchDropdown, setShowSearchDropdown] = useState(false);

    const notificationRef = useRef<HTMLDivElement>(null);
    const profileRef = useRef<HTMLDivElement>(null);

    // Close panels when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
                setIsNotificationOpen(false);
            }
            if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
                setIsProfileOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const mockSearchSuggestions = [
        { title: 'Acme Core Web App', type: 'Project', href: '/client/projects' },
        { title: 'Token Refresh Failure', type: 'Ticket', href: '/client/tickets' },
        { title: 'Master Services Agreement.pdf', type: 'Document', href: '/client/documents' }
    ].filter(s => s.title.toLowerCase().includes(searchQuery.toLowerCase()));

    return (
        <header className="h-20 border-b border-white/10 flex items-center justify-between px-6 bg-[#020205]/40 backdrop-blur-md sticky top-0 z-20 light:bg-white/40 light:border-black/5">
            {/* Left Section: History Buttons + Breadcrumbs */}
            <div className="hidden md:flex items-center">
                <React.Suspense fallback={<div className="w-[72px]" />}>
                    <NavHistoryButtons />
                </React.Suspense>
                <Breadcrumbs />
            </div>

            {/* Mobile: show nav buttons only (no breadcrumbs) */}
            <div className="md:hidden">
                <React.Suspense fallback={<div className="w-[72px]" />}>
                    <NavHistoryButtons />
                </React.Suspense>
            </div>


            {/* Right Section: Utilities & Actions */}
            <div className="flex items-center gap-4">
                {/* Mock Universal Search */}
                <div className="relative hidden sm:block">
                    <div className="flex items-center gap-2 px-3 py-2 bg-white/5 border border-white/10 rounded-2xl w-64 focus-within:w-80 focus-within:border-brand-purple/50 focus-within:ring-2 focus-within:ring-brand-purple/20 transition-all light:bg-black/5 light:border-black/5 light:focus-within:border-brand-purple/50">
                        <Search size={16} className="text-white/40 light:text-black/40" />
                        <input
                            type="text"
                            placeholder="Type to search..."
                            value={searchQuery}
                            onChange={(e) => {
                                setSearchQuery(e.target.value);
                                setShowSearchDropdown(e.target.value.length > 0);
                            }}
                            onFocus={() => setShowSearchDropdown(searchQuery.length > 0)}
                            className="bg-transparent text-xs font-bold text-white light:text-black focus:outline-none w-full placeholder-white/30 light:placeholder-black/30"
                        />
                        <span className="text-[10px] text-white/30 light:text-black/30 bg-white/10 light:bg-black/10 px-1.5 py-0.5 rounded font-black">⌘K</span>
                    </div>

                    {/* Search Suggestions Dropdown */}
                    <AnimatePresence>
                        {showSearchDropdown && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                className="absolute top-full right-0 mt-2 w-80 bg-[#07070d] border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-50 light:bg-white light:border-black/5"
                            >
                                <div className="p-3 border-b border-white/5 light:border-black/5">
                                    <p className="text-[10px] font-black uppercase tracking-wider text-white/30 light:text-black/30">Suggestions</p>
                                </div>
                                <div className="divide-y divide-white/5 light:divide-black/5">
                                    {mockSearchSuggestions.length > 0 ? (
                                        mockSearchSuggestions.map((s, idx) => (
                                            <a
                                                key={idx}
                                                href={s.href}
                                                onClick={() => setShowSearchDropdown(false)}
                                                className="flex items-center justify-between p-3 hover:bg-white/5 light:hover:bg-black/5 text-xs transition-colors"
                                            >
                                                <span className="font-bold text-white light:text-black">{s.title}</span>
                                                <span className="px-1.5 py-0.5 rounded bg-brand-purple/10 text-brand-purple text-[9px] font-black uppercase">{s.type}</span>
                                            </a>
                                        ))
                                    ) : (
                                        <div className="p-4 text-center text-xs text-white/40 light:text-black/40">
                                            No results found for &quot;{searchQuery}&quot;
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Theme Toggle */}
                <ThemeToggle />

                {/* Notification Center */}
                <div className="relative" ref={notificationRef}>
                    <button
                        onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                        className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:bg-white/10 hover:text-white transition-all relative light:bg-black/5 light:border-black/5 light:text-black/60 light:hover:bg-black/10"
                    >
                        <Bell size={18} />
                        {unreadCount > 0 && (
                            <span className="absolute top-0 right-0 w-4 h-4 bg-brand-orange border-2 border-[#020205] light:border-white rounded-full flex items-center justify-center text-[8px] font-black text-white">
                                {unreadCount}
                            </span>
                        )}
                    </button>

                    <AnimatePresence>
                        {isNotificationOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                className="absolute right-0 mt-2 w-80 bg-[#07070d] border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-50 light:bg-white light:border-black/5"
                            >
                                <div className="p-4 border-b border-white/10 light:border-black/5 flex items-center justify-between">
                                    <h4 className="font-bold text-white light:text-black text-sm">Notifications</h4>
                                    <span className="text-[10px] font-black text-brand-purple bg-brand-purple/10 px-2 py-0.5 rounded-full uppercase">
                                        {unreadCount} New
                                    </span>
                                </div>

                                <div className="divide-y divide-white/5 light:divide-black/5 max-h-80 overflow-y-auto">
                                    {notifications.filter(n => n.unread).length > 0 ? (
                                        notifications.filter(n => n.unread).map(n => (
                                            <div
                                                key={n.id}
                                                className={cn(
                                                    "p-4 hover:bg-white/[0.02] light:hover:bg-black/[0.01] transition-colors relative",
                                                    n.unread ? "bg-brand-purple/5 light:bg-brand-purple/[0.02]" : ""
                                                )}
                                            >
                                                {n.unread && (
                                                    <div className="absolute top-4 left-2 w-1.5 h-1.5 rounded-full bg-brand-purple" />
                                                )}
                                                <p className="text-xs font-black text-white light:text-black leading-snug">{n.title}</p>
                                                <p className="text-[11px] text-white/40 light:text-black/40 mt-0.5 leading-relaxed">{n.desc}</p>
                                                <p className="text-[10px] text-brand-orange font-bold uppercase mt-2">{n.time}</p>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="p-6 text-center text-xs text-white/40 light:text-black/40">
                                            No new notifications
                                        </div>
                                    )}
                                </div>
                                
                                <div className="p-3 border-t border-white/10 light:border-black/5">
                                    <Link href="/client/notifications" onClick={() => setIsNotificationOpen(false)}>
                                        <Button variant="glass" className="w-full text-xs py-2 h-auto">
                                            View All
                                        </Button>
                                    </Link>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Quick Profile Dropdown */}
                <div className="relative" ref={profileRef}>
                    <button
                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                        className="w-10 h-10 rounded-full bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center font-black text-brand-purple text-sm hover:scale-105 transition-transform"
                    >
                        {user?.avatar || 'NX'}
                    </button>

                    <AnimatePresence>
                        {isProfileOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                className="absolute right-0 mt-2 w-56 bg-[#07070d] border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-50 light:bg-white light:border-black/5"
                            >
                                <div className="p-4 border-b border-white/10 light:border-black/5">
                                    <p className="text-sm font-bold text-white light:text-black">{user?.name}</p>
                                    <p className="text-xs text-white/40 light:text-black/40 truncate mt-0.5">{user?.email}</p>
                                </div>
                                <div className="p-2">
                                    <a
                                        href={user?.role === 'client' ? '/client/settings' : '/staff/settings'}
                                        onClick={() => setIsProfileOpen(false)}
                                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white/60 hover:bg-white/5 hover:text-white transition-colors light:text-black/60 light:hover:bg-black/5 light:hover:text-black"
                                    >
                                        <Settings size={14} />
                                        Profile Settings
                                    </a>
                                    <button
                                        onClick={() => {
                                            setIsProfileOpen(false);
                                            logout();
                                        }}
                                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-red-400 hover:bg-red-500/10 w-full text-left transition-colors"
                                    >
                                        <LogOut size={14} />
                                        Log Out
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </header>
    );
};
