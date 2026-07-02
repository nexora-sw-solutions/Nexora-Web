"use client";

import React from 'react';
import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { COMPANY_NAME } from '@/constants/company';

export const AuthLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#020205] relative overflow-hidden px-6 py-12 selection:bg-brand-purple/30 selection:text-white light:bg-[#f8f9fc]">
            {/* Ambient Background Lights */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-purple/10 blur-[150px] rounded-full -translate-y-1/3 translate-x-1/3 pointer-events-none light:bg-brand-purple/5" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-orange/5 blur-[120px] rounded-full translate-y-1/3 -translate-x-1/3 pointer-events-none light:bg-brand-orange/5" />

            {/* Platform Logo */}
            <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 relative z-10"
            >
                <Link href="/" className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-brand-orange to-brand-purple flex items-center justify-center font-black text-white text-lg shadow-2xl shadow-brand-purple/30">N</div>
                    <span className="font-black text-white light:text-black text-2xl tracking-tight">
                        {COMPANY_NAME}
                    </span>
                </Link>
            </motion.div>

            {/* Content Card Wrapper */}
            <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md relative z-10"
            >
                {children}
            </motion.div>
        </div>
    );
};
