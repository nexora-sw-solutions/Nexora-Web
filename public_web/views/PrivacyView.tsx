"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

import { COMPANY_NAME, COMPANY_PRIVACY_EMAIL } from '@/constants/company';

export const PrivacyView = () => {
    return (
        <main className="relative min-h-screen bg-[#050508] text-white selection:bg-brand-purple/30 selection:text-white pb-0">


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
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-brand-purple text-xs font-bold uppercase tracking-widest mb-8"
                    >
                        <Shield size={14} />
                        Legal Artifact
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 tracking-tighter"
                    >
                        Privacy <span className="text-brand-purple italic">Policy.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl md:text-2xl text-white/50 max-w-2xl mx-auto leading-relaxed"
                    >
                        Last updated: March 2, 2026. <br />
                        Your privacy is our foundation. Transparent, secure, and disciplined data handling.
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
                                    <span className="w-8 h-8 rounded-lg bg-brand-purple/10 flex items-center justify-center text-brand-purple">1</span>
                                    Introduction
                                </h2>
                                <p className="text-black/60 leading-relaxed text-lg">
                                    At {COMPANY_NAME}, we value your privacy and are committed to protecting your personal data. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website or use our services.
                                </p>
                            </div>

                            <div>
                                <h2 className="text-3xl font-black mb-6 text-black flex items-center gap-3">
                                    <span className="w-8 h-8 rounded-lg bg-brand-purple/10 flex items-center justify-center text-brand-purple">2</span>
                                    Data Collection
                                </h2>
                                <p className="text-black/60 leading-relaxed text-lg mb-4">
                                    We collect information that you provide directly to us, such as when you fill out a contact form, subscribe to our newsletter, or communicate with our team. This may include:
                                </p>
                                <ul className="list-disc pl-6 space-y-2 text-black/60">
                                    <li>Name and contact information</li>
                                    <li>Company details and project requirements</li>
                                    <li>Communication history and preferences</li>
                                    <li>Technical data (IP address, browser type) via cookies</li>
                                </ul>
                            </div>

                            <div>
                                <h2 className="text-3xl font-black mb-6 text-black flex items-center gap-3">
                                    <span className="w-8 h-8 rounded-lg bg-brand-purple/10 flex items-center justify-center text-brand-purple">3</span>
                                    How We Use Your Data
                                </h2>
                                <p className="text-black/60 leading-relaxed text-lg mb-4">
                                    {COMPANY_NAME} uses your information for the following purposes:
                                </p>
                                <ul className="list-disc pl-6 space-y-2 text-black/60">
                                    <li>To provide and maintain our services</li>
                                    <li>To communicate with you regarding inquiries and projects</li>
                                    <li>To improve our website performance and user experience</li>
                                    <li>To comply with legal obligations and security standards</li>
                                </ul>
                            </div>

                            <div>
                                <h2 className="text-3xl font-black mb-6 text-black flex items-center gap-3">
                                    <span className="w-8 h-8 rounded-lg bg-brand-purple/10 flex items-center justify-center text-brand-purple">4</span>
                                    Data Security
                                </h2>
                                <p className="text-black/60 leading-relaxed text-lg">
                                    We implement industry-standard security measures to protect your data from unauthorized access, alteration, or disclosure. Our infrastructure is built with &ldquo;security-by-design&rdquo; principles, ensuring your information remains confidential and integral.
                                </p>
                            </div>

                            <div>
                                <h2 className="text-3xl font-black mb-6 text-black flex items-center gap-3">
                                    <span className="w-8 h-8 rounded-lg bg-brand-purple/10 flex items-center justify-center text-brand-purple">5</span>
                                    Your Rights
                                </h2>
                                <p className="text-black/60 leading-relaxed text-lg">
                                    You have the right to access, correct, or delete your personal data. If you wish to exercise these rights or have any questions about our privacy practices, please contact us at <a href={`mailto:${COMPANY_PRIVACY_EMAIL}`} className="text-brand-purple hover:underline">{COMPANY_PRIVACY_EMAIL}</a>.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>


        </main>
    );
};
