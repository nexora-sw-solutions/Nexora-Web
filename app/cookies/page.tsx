"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Cookie, ArrowLeft, Section, Info, Check } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const CookiePolicy = () => {
    return (
        <main className="relative min-h-screen bg-[#050508] text-white selection:bg-brand-purple/30 selection:text-white pb-0">
            <Navbar />

            {/* Section 1: Hero (DARK) */}
            <section data-theme="dark" className="relative pt-48 pb-32 overflow-hidden">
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
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-brand-indigo text-xs font-bold uppercase tracking-widest mb-8"
                    >
                        <Cookie size={14} />
                        Legal Artifact
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 tracking-tighter"
                    >
                        Cookie <span className="text-brand-indigo italic">Policy.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl md:text-2xl text-white/50 max-w-2xl mx-auto leading-relaxed"
                    >
                        Optimizing your digital experience. <br />
                        We use data to streamline performance and refine visual delivery.
                    </motion.p>
                </div>
            </section>

            {/* Section 2: Content (LIGHT) */}
            <section data-theme="light" className="relative py-32 bg-white text-black overflow-hidden">
                {/* Radial Grid Overlay */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                    style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

                <div className="max-w-4xl mx-auto px-6 relative z-10">
                    <div className="prose prose-lg prose-slate max-w-none">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="space-y-12"
                        >
                            <div>
                                <h2 className="text-3xl font-black mb-6 text-black flex items-center gap-3">
                                    <span className="w-8 h-8 rounded-lg bg-brand-indigo/10 flex items-center justify-center text-brand-indigo">1</span>
                                    What are Cookies?
                                </h2>
                                <p className="text-black/60 leading-relaxed text-lg">
                                    Cookies are small text files stored on your device when you visit a website. They help us remember your preferences, understand how you interact with our site, and improve your overall experience.
                                </p>
                            </div>

                            <div>
                                <h2 className="text-3xl font-black mb-6 text-black flex items-center gap-3">
                                    <span className="w-8 h-8 rounded-lg bg-brand-indigo/10 flex items-center justify-center text-brand-indigo">2</span>
                                    Types of Cookies We Use
                                </h2>
                                <div className="space-y-6">
                                    <div className="p-6 rounded-3xl bg-black/[0.02] border border-black/5">
                                        <h4 className="font-bold mb-2 flex items-center gap-2"> Essential Cookies</h4>
                                        <p className="text-black/60 text-sm">Required for the website to function properly, such as navigating between sections and accessing secure areas.</p>
                                    </div>
                                    <div className="p-6 rounded-3xl bg-black/[0.02] border border-black/5">
                                        <h4 className="font-bold mb-2 flex items-center gap-2"> Performance Cookies</h4>
                                        <p className="text-black/60 text-sm">Help us understand how visitors use our site by collecting anonymous information about traffic patterns and popular pages.</p>
                                    </div>
                                    <div className="p-6 rounded-3xl bg-black/[0.02] border border-black/5">
                                        <h4 className="font-bold mb-2 flex items-center gap-2"> Preference Cookies</h4>
                                        <p className="text-black/60 text-sm">Enable the website to remember choices you make (like your preferred theme or language) to provide a more personalized experience.</p>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h2 className="text-3xl font-black mb-6 text-black flex items-center gap-3">
                                    <span className="w-8 h-8 rounded-lg bg-brand-indigo/10 flex items-center justify-center text-brand-indigo">3</span>
                                    Managing Your Preferences
                                </h2>
                                <p className="text-black/60 leading-relaxed text-lg mb-4">
                                    Most web browsers allow you to control cookies through their settings. You can choose to:
                                </p>
                                <ul className="list-disc pl-6 space-y-2 text-black/60">
                                    <li>Block all cookies</li>
                                    <li>Delete existing cookies</li>
                                    <li>Receive notifications when a new cookie is set</li>
                                </ul>
                                <p className="text-black/40 text-sm mt-4 italic">
                                    Please note that disabling cookies may affect the functionality and aesthetics of certain parts of our website.
                                </p>
                            </div>

                            <div>
                                <h2 className="text-3xl font-black mb-6 text-black flex items-center gap-3">
                                    <span className="w-8 h-8 rounded-lg bg-brand-indigo/10 flex items-center justify-center text-brand-indigo">4</span>
                                    Updates to This Policy
                                </h2>
                                <p className="text-black/60 leading-relaxed text-lg">
                                    We may update our Cookie Policy from time to time to reflect changes in technology or data usage. Please check this page periodically for the latest information.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
};

export default CookiePolicy;
