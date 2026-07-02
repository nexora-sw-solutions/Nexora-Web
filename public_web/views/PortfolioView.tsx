"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import Solutions from '@/public_web/components/Solutions';
import ProductCarousel from '@/public_web/components/ProductCarousel';

// Import images for the slideshow from public_web/components/Images
import Web1 from '@/public_web/components/Images/Web/Web 1.jpg';
import Web2 from '@/public_web/components/Images/Web/Web 2.jpg';
import Web3 from '@/public_web/components/Images/Web/Web 3.jpg';

export const PortfolioView = () => {
    return (
        <main className="relative min-h-screen bg-[#020205] text-white pt-32 pb-12 selection:bg-brand-purple/30 selection:text-white">
            {/* Header Section */}
            <section className="relative py-20 text-center overflow-hidden">
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-orange/5 blur-[120px] rounded-full pointer-events-none" />
                <div className="max-w-4xl mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-brand-purple text-xs font-bold uppercase tracking-widest mb-8"
                    >
                        <Sparkles size={14} />
                        Our Showroom
                    </motion.div>
                    
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-black mb-8 tracking-tighter leading-tight"
                    >
                        Architecting the <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-magenta italic">Future of Software</span>
                    </motion.h1>
                </div>
            </section>

            {/* Solutions Showcase */}
            <Solutions />

            {/* Products Carousel */}
            <div className="py-20 bg-white text-black light:bg-[#050508] light:text-white">
                <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
                    <h2 className="text-3xl md:text-5xl font-black">Featured Products</h2>
                    <p className="text-black/50 light:text-white/50 mt-4 text-sm md:text-base">Explore the digital products built in-house and in partnership with leaders.</p>
                </div>
                <ProductCarousel images={[Web1, Web2, Web3]} />
            </div>
        </main>
    );
};
