"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { COMPANY_NAME } from '@/constants/company';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [navTheme, setNavTheme] = useState<'light' | 'dark'>('dark');
    const pathname = usePathname();

    // Immediately detect the correct theme by scanning which section is at the top of the viewport.
    // This runs synchronously so there is no flash of incorrect theme.
    const detectCurrentTheme = useCallback(() => {
        const sections = document.querySelectorAll('section[data-theme]');
        // Walk sections top-to-bottom; the last one whose top is at or above 10% of the viewport wins.
        const cutoff = window.innerHeight * 0.1;
        let detected: 'light' | 'dark' | null = null;
        sections.forEach((section) => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= cutoff && rect.bottom > 0) {
                const theme = section.getAttribute('data-theme') as 'light' | 'dark';
                if (theme) detected = theme;
            }
        });
        if (detected) setNavTheme(detected);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [pathname]);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        // Set initial scroll state immediately
        handleScroll();

        // Theme detection logic via IntersectionObserver
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -90% 0px', // Detect intersection at the top
            threshold: 0
        };

        const observerCallback = (entries: IntersectionObserverEntry[]) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const theme = entry.target.getAttribute('data-theme') as 'light' | 'dark';
                    if (theme) setNavTheme(theme);
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);

        // Use a short RAF delay so the DOM from the new route is fully painted before we query.
        const rafId = requestAnimationFrame(() => {
            const sections = document.querySelectorAll('section[data-theme]');
            sections.forEach((section) => observer.observe(section));
            // Perform an immediate synchronous theme check so we don't wait for scroll.
            detectCurrentTheme();
        });

        return () => {
            window.removeEventListener('scroll', handleScroll);
            cancelAnimationFrame(rafId);
            observer.disconnect();
        };
    }, [pathname, detectCurrentTheme]);

    const navLinks = [
        { name: 'Services', href: '/#services' },
        { name: 'Solutions', href: '/#solutions' },
        { name: 'Blog', href: '/blog' },
        { name: 'About Us', href: '/about' },
        { name: 'Contact', href: '/contact' },
    ];



    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'py-4' : 'py-6'} 
                ${navTheme === 'light' ? 'text-black' : 'text-white'}`}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                {/* LOGO */}
                <Link href="/" className="flex items-center gap-2 cursor-pointer group">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-purple to-brand-orange flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-brand-purple/20 group-hover:scale-110 transition-transform">
                        {COMPANY_NAME.charAt(0)}
                    </div>
                    <span className="font-bold text-xl tracking-tight hidden sm:block">{COMPANY_NAME}</span>
                </Link>

                {/* DESKTOP NAV */}
                <div className={`hidden md:flex items-center gap-1 px-6 py-2 rounded-full border transition-all duration-300 ${isScrolled
                    ? `glass shadow-lg ${navTheme === 'light' ? 'border-black/10' : 'border-white/10'}`
                    : 'bg-transparent border-transparent'
                    }`}>
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className={`px-4 py-2 text-sm font-medium transition-opacity ${navTheme === 'light' ? 'text-black/70 hover:text-black' : 'text-white/70 hover:text-white'
                                }`}
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                {/* ACTIONS */}
                <div className="flex items-center gap-4">
                    <Link href="/client/login" className="hidden sm:inline-flex relative group overflow-hidden rounded-full p-[1px]">
                        <span className="absolute inset-0 bg-gradient-to-r from-brand-purple to-brand-orange opacity-70 group-hover:opacity-100 transition-opacity duration-300"></span>
                        <div className={`relative px-5 py-2 rounded-full font-bold text-sm transition-colors duration-300 ${navTheme === 'light' ? 'bg-white text-black group-hover:bg-white/90' : 'bg-[#020205] text-white group-hover:bg-black/50'}`}>
                            Client Login
                        </div>
                    </Link>
                    <button
                        className={`md:hidden w-10 h-10 rounded-full glass border flex items-center justify-center transition-colors ${navTheme === 'light' ? 'border-black/10' : 'border-white/10'
                            }`}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {/* MOBILE MENU */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 w-full p-6 md:hidden"
                    >
                        <div className={`glass rounded-3xl border p-6 flex flex-col gap-4 shadow-2xl ${navTheme === 'light' ? 'border-black/10' : 'border-white/10'
                            }`}>
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className={`text-lg font-medium py-2 border-b ${navTheme === 'light' ? 'border-black/5' : 'border-white/5'
                                        }`}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </a>
                            ))}
                            <Link
                                href="/client/login"
                                className="text-lg font-bold py-2 mt-2 bg-gradient-to-r from-brand-purple to-brand-orange bg-clip-text text-transparent"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Client Login
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
