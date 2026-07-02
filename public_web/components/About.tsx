"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { COMPANY_NAME } from '@/constants/company';

const About = () => {
    return (
        <section id="about" data-theme="dark" className="relative bg-[#020205] text-white overflow-hidden py-32">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-brand-orange font-bold tracking-widest text-xs uppercase mb-6"
                        >
                            Our Vision
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-7xl font-extrabold tracking-tight mb-8"
                        >
                            Defining the <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-purple">
                                Next Era.
                            </span>
                        </motion.h2>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="space-y-6 text-white/50 text-lg leading-relaxed"
                        >
                            <p>
                                {COMPANY_NAME} was born from a simple yet powerful idea: the convergence of the <strong>Next</strong> generation of technology and a new <strong>Era</strong> of digital business.
                            </p>
                            <p>
                                We are a team of passionate engineers and designers dedicated to pushing the boundaries of what&apos;s possible. Our mission is to empower companies with software that is not only functional but transformative.
                            </p>
                        </motion.div>
                    </div>

                    <div className="relative">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1 }}
                            className="aspect-square rounded-[64px] bg-gradient-to-br from-brand-orange/20 via-brand-purple/20 to-brand-indigo/20 flex items-center justify-center p-1"
                        >
                            <div className="w-full h-full glass rounded-[60px] flex items-center justify-center flex-col p-12 text-center">
                                <div className="text-8xl font-black tracking-tighter mb-4 opacity-50">{COMPANY_NAME.slice(0, 2).toUpperCase()}</div>
                                <div className="h-px w-24 bg-white/10 mb-8" />
                                <p className="text-sm font-mono tracking-widest text-white/30 uppercase">
                                    Est. 2026 • Premium Solutions
                                </p>
                            </div>
                        </motion.div>

                        {/* Floating elements */}
                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -top-10 -right-10 w-32 h-32 glass rounded-3xl border-brand-purple/20 flex items-center justify-center"
                        >
                            <div className="w-12 h-12 rounded-full bg-brand-purple/20 blur-xl absolute" />
                            <span className="text-brand-purple font-bold">Inno</span>
                        </motion.div>
                        <motion.div
                            animate={{ y: [0, 20, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="absolute -bottom-10 -left-10 w-40 h-40 glass rounded-3xl border-brand-orange/20 flex items-center justify-center"
                        >
                            <div className="w-16 h-16 rounded-full bg-brand-orange/20 blur-xl absolute" />
                            <span className="text-brand-orange font-bold text-center">Tech<br />Excellence</span>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
