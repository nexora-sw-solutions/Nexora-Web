"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import Services from '@/public_web/components/Services';
import Process from '@/public_web/components/Process';
import WhyChooseUs from '@/public_web/components/WhyChooseUs';

export const ServicesView = () => {
    return (
        <main className="relative min-h-screen bg-[#020205] text-white pt-32 pb-12 selection:bg-brand-purple/30 selection:text-white">
            {/* Header Section */}
            <section className="relative py-20 text-center overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-purple/10 blur-[150px] rounded-full -translate-y-1/2 pointer-events-none" />
                <div className="max-w-4xl mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-brand-orange text-xs font-bold uppercase tracking-widest mb-8"
                    >
                        <Sparkles size={14} />
                        Our Offerings
                    </motion.div>
                    
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-black mb-8 tracking-tighter leading-tight"
                    >
                        High-Performance <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-purple italic">Digital Services</span>
                    </motion.h1>
                </div>
            </section>

            {/* Core Services Section */}
            <Services isLight={false} />

            {/* Implementation Process Section */}
            <Process isLight={true} />

            {/* Why Choose Us Section */}
            <WhyChooseUs />
        </main>
    );
};
