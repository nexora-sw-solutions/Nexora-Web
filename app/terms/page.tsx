"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Scale, ArrowLeft, Section, FileText, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const TermsOfService = () => {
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
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-brand-orange text-xs font-bold uppercase tracking-widest mb-8"
                    >
                        <Scale size={14} />
                        Legal Artifact
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 tracking-tighter"
                    >
                        Terms of <span className="text-brand-orange italic">Service.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl md:text-2xl text-white/50 max-w-2xl mx-auto leading-relaxed"
                    >
                        Effective Date: March 2, 2026. <br />
                        Clear boundaries for high-performance engineering partnerships.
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
                                    <span className="w-8 h-8 rounded-lg bg-brand-orange/10 flex items-center justify-center text-brand-orange">1</span>
                                    Agreement to Terms
                                </h2>
                                <p className="text-black/60 leading-relaxed text-lg">
                                    By accessing or using Nexora's website and services, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you must not use our services.
                                </p>
                            </div>

                            <div>
                                <h2 className="text-3xl font-black mb-6 text-black flex items-center gap-3">
                                    <span className="w-8 h-8 rounded-lg bg-brand-orange/10 flex items-center justify-center text-brand-orange">2</span>
                                    Service Provision
                                </h2>
                                <p className="text-black/60 leading-relaxed text-lg">
                                    Nexora provides premium digital design, engineering, and consulting services. We reserve the right to modify or discontinue any part of our services without notice. All project-specific terms will be outlined in separate service agreements.
                                </p>
                            </div>

                            <div>
                                <h2 className="text-3xl font-black mb-6 text-black flex items-center gap-3">
                                    <span className="w-8 h-8 rounded-lg bg-brand-orange/10 flex items-center justify-center text-brand-orange">3</span>
                                    Intellectual Property
                                </h2>
                                <p className="text-black/60 leading-relaxed text-lg">
                                    All content, designs, code, and materials provided by Nexora are protected by intellectual property laws. Unless otherwise agreed in writing, Nexora retains all rights to its proprietary methodologies and base code libraries.
                                </p>
                            </div>

                            <div>
                                <h2 className="text-3xl font-black mb-6 text-black flex items-center gap-3">
                                    <span className="w-8 h-8 rounded-lg bg-brand-orange/10 flex items-center justify-center text-brand-orange">4</span>
                                    Limitation of Liability
                                </h2>
                                <p className="text-black/60 leading-relaxed text-lg">
                                    Nexora shall not be liable for any indirect, incidental, or consequential damages resulting from the use or inability to use our services. We strive for excellence, but do not guarantee that our services will be error-free or uninterrupted.
                                </p>
                            </div>

                            <div>
                                <h2 className="text-3xl font-black mb-6 text-black flex items-center gap-3">
                                    <span className="w-8 h-8 rounded-lg bg-brand-orange/10 flex items-center justify-center text-brand-orange">5</span>
                                    Termination
                                </h2>
                                <p className="text-black/60 leading-relaxed text-lg">
                                    We reserve the right to terminate or suspend access to our services immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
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

export default TermsOfService;
