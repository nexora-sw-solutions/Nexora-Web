"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowLeft, Mail, Bell } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const BlogPage = () => {
    return (
        <main className="relative min-h-screen bg-[#050508] text-white overflow-hidden">
            <Navbar />

            {/* Hero Section: Dark Theme */}
            <section data-theme="dark" className="relative pt-48 pb-32">
                {/* Background Decorations */}
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-purple/10 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/4 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-orange/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />

                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8"
                    >
                        <Link href="/" className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors group">
                            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                            <span className="text-sm">Back to Home</span>
                        </Link>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-brand-purple text-xs font-bold uppercase tracking-widest mb-8"
                    >
                        <Sparkles size={14} />
                        Coming Soon
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 tracking-tighter"
                    >
                        Nexora <span className="text-brand-purple italic">Insights.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl md:text-2xl text-white/50 max-w-2xl mx-auto leading-relaxed"
                    >
                        Our engineering deep-dives, design philosophies, and artistic perspectives are currently being refined for launch.
                    </motion.p>
                </div>
            </section>

            {/* Empty State Content: Light Theme */}
            <section data-theme="light" className="relative py-32 bg-white text-black">
                {/* Radial Grid Overlay */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                    style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

                <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="p-12 md:p-20 rounded-[48px] bg-black/[0.02] border border-black/5 relative overflow-hidden group"
                    >
                        {/* Internal Glow */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-purple/5 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2" />

                        <div className="w-20 h-20 rounded-[28px] bg-brand-purple/10 flex items-center justify-center text-brand-purple mx-auto mb-10 group-hover:scale-110 transition-transform duration-500">
                            <Bell size={40} />
                        </div>

                        <h2 className="text-3xl md:text-5xl font-black mb-6 text-black">
                            Stay Ahead of the <span className="italic text-brand-purple">Curve.</span>
                        </h2>
                        <p className="text-black/40 text-lg md:text-xl mb-12 max-w-xl mx-auto leading-relaxed">
                            Join our notification list to be the first to know when we publish our first engineering artifact. No spam, just pure technical value.
                        </p>

                        <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
                            <div className="flex-1 relative">
                                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-black/20" size={20} />
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full h-16 pl-14 pr-6 rounded-2xl bg-white border border-black/10 focus:border-brand-purple focus:outline-none transition-all placeholder:text-black/20 shadow-sm"
                                />
                            </div>
                            <button className="h-16 px-10 bg-black text-white font-black rounded-2xl hover:bg-brand-purple transition-all shadow-xl shadow-brand-purple/10 whitespace-nowrap">
                                Notify Me
                            </button>
                        </form>
                    </motion.div>
                </div>
            </section>

            <Footer />
        </main>
    );
};

export default BlogPage;
