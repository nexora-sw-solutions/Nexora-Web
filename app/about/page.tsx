"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Palette, Globe, Sparkles, Heart, Rocket, Target, Quote } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const AboutPage = () => {
    return (
        <main className="relative min-h-screen bg-[#050508] text-white selection:bg-brand-purple/30 selection:text-white pb-0">
            <Navbar />

            {/* Section 1: Hero (DARK) */}
            <section data-theme="dark" className="relative pt-48 pb-32 overflow-hidden">
                {/* Background Decorations */}
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-purple/10 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/4 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-orange/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />

                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-brand-orange text-xs font-bold uppercase tracking-widest mb-8"
                    >
                        <Sparkles size={14} />
                        About Nexora
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-6xl md:text-8xl lg:text-[10rem] font-black mb-8 tracking-tighter leading-tight"
                    >
                        We architect the <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-purple italic">Next Era.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl md:text-2xl text-white/50 max-w-3xl mx-auto leading-relaxed"
                    >
                        Nexora is a digital product studio where engineering precision meets artistic vision. We don&apos;t just build software; we engineer competitive advantages.
                    </motion.p>
                </div>
            </section>

            {/* Section 2: Our Story (LIGHT) */}
            <section data-theme="light" className="relative py-32 bg-white text-black overflow-hidden">
                {/* Grid Overlay */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                    style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-4xl md:text-6xl font-black mb-10 leading-tight">
                                Our Story: From <br />
                                <span className="text-brand-purple italic">Vision to Reality.</span>
                            </h2>
                            <div className="space-y-6 text-lg text-black/60 leading-relaxed">
                                <p>
                                    Nexora was born in 2026 from a simple observation: the digital world was becoming cluttered with software that either looked great but performed poorly, or functioned well but felt soulless.
                                </p>
                                <p>
                                    Our founders, a group of high-performance engineers and experimental designers, decided to bridge this gap. We set out to create a studio that prioritizes technical hygiene as much as visual impact.
                                </p>
                                <p>
                                    Today, Nexora stands as a premier digital partner for enterprises and visionary startups alike, helping them navigate the complexities of the digital era with confidence and style.
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="aspect-square rounded-[60px] bg-black/[0.02] border border-black/5 flex items-center justify-center relative overflow-hidden group">
                                <div className="absolute inset-0 bg-gradient-to-br from-brand-purple/5 to-brand-orange/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                                <div className="text-[12rem] font-black text-black/[0.03] select-none group-hover:scale-110 transition-transform duration-700">NX</div>
                                <Quote className="absolute top-12 left-12 text-brand-purple/20" size={48} />
                            </div>

                            {/* Floating Stats */}
                            <div
                                style={{ '--radius': '32px' } as React.CSSProperties}
                                className="absolute -bottom-6 -right-6 md:-right-12 p-8 glass-gradient-border bg-white rounded-[32px] shadow-2xl"
                            >
                                <p className="text-4xl font-black text-black mb-1">2026</p>
                                <p className="text-xs font-bold uppercase tracking-widest text-black/40">Founded & Pioneering</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Section 3: Vision & Mission (DARK) */}
            <section data-theme="dark" className="relative py-32 bg-[#050508] overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="p-12 md:p-16 rounded-[48px] bg-white/[0.02] border border-white/10 group hover:border-brand-purple/30 transition-all duration-500"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-brand-purple/10 flex items-center justify-center text-brand-purple mb-10 group-hover:scale-110 transition-transform">
                                <Target size={32} />
                            </div>
                            <h3 className="text-3xl font-bold mb-6 text-white">Our Vision</h3>
                            <p className="text-white/50 text-xl leading-relaxed">
                                To become the global benchmark for technical excellence and artistic integrity, where every digital interaction we create feels like a masterpiece.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="p-12 md:p-16 rounded-[48px] bg-white/[0.02] border border-white/10 group hover:border-brand-orange/30 transition-all duration-500"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-brand-orange/10 flex items-center justify-center text-brand-orange mb-10 group-hover:scale-110 transition-transform">
                                <Rocket size={32} />
                            </div>
                            <h3 className="text-3xl font-bold mb-6 text-white">Our Mission</h3>
                            <p className="text-white/50 text-xl leading-relaxed">
                                To empower visionaries with high-performance digital infrastructure, ensuring their technology scales as fast as their ambitions.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Section 4: Our Commitment (LIGHT) */}
            <section data-theme="light" className="relative py-32 bg-white text-black overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="max-w-3xl mx-auto mb-20"
                    >
                        <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
                            Our <span className="text-brand-orange italic">Commitment</span> to You.
                        </h2>
                        <p className="text-black/50 text-xl">
                            We don&apos;t just sign contracts; we build partnerships. Our work is driven by three core pillars that ensure your success.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            { icon: Shield, title: "Uncompromising Quality", detail: "Zero shortcuts. We build every module for long-term stability and peerless performance." },
                            { icon: Zap, title: "Radical Transparency", detail: "You stay in the loop at every phase, with real-time access to our progress and architectural decisions." },
                            { icon: Heart, title: "Client obsessed", detail: "Your goals are our North Star. We measure our success solely by the impact our solutions have on your business." }
                        ].map((item, i) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <div className="w-16 h-16 rounded-2xl bg-black/5 flex items-center justify-center text-black mx-auto mb-8">
                                    <item.icon size={28} />
                                </div>
                                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                                <p className="text-black/40 leading-relaxed">{item.detail}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Section 5: Technical Excellence (DARK) */}
            <section data-theme="dark" className="relative py-48 bg-[#050508] text-white">
                <div className="absolute inset-0 bg-gradient-to-b from-brand-purple/5 to-transparent pointer-events-none" />
                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="p-16 md:p-32 rounded-[64px] glass border border-white/10 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-purple/10 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />

                        <h2 className="text-4xl md:text-7xl font-black mb-12 tracking-tight">
                            Elevating the <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-orange">Engineering Standard.</span>
                        </h2>

                        <div className="flex flex-wrap justify-center gap-8 md:gap-20">
                            {[
                                { label: "Performance Score", val: "99+" },
                                { label: "Uptime Guaranteed", val: "99.9%" },
                                { label: "Security Audits", val: "24/7" }
                            ].map((stat, i) => (
                                <div key={stat.label} className="text-center">
                                    <p className="text-5xl md:text-7xl font-black text-white mb-2">{stat.val}</p>
                                    <p className="text-xs font-bold uppercase tracking-widest text-brand-purple">{stat.label}</p>
                                </div>
                            ))}
                        </div>

                        <Link
                            href="/contact"
                            className="mt-20 inline-flex items-center gap-4 px-10 py-5 bg-white text-black font-black rounded-full hover:scale-105 transition-all shadow-2xl shadow-white/5 active:scale-95"
                        >
                            Build with Nexora
                            <Rocket size={20} />
                        </Link>
                    </motion.div>
                </div>
            </section>

            <Footer />
        </main>
    );
};

export default AboutPage;
