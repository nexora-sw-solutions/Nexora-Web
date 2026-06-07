"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Shield, Rocket, Zap, Users, ShieldCheck, Globe } from 'lucide-react';

const benefits = [
    {
        icon: Zap,
        title: "Speed-First Culture",
        description: "Everything we build is optimized for 99+ Core Web Vitals scores. Performance isn't a feature; it's our foundation."
    },
    {
        icon: ShieldCheck,
        title: "Enterprise-Ready Security",
        description: "Bank-grade encryption, secure API architectures, and 24/7 active threat monitoring for every project."
    },
    {
        icon: Users,
        title: "Dedicated Experts",
        description: "You don't get a help desk; you get a dedicated team of engineers and designers who know your business by name."
    },
    {
        icon: Rocket,
        title: "Rapid Deployment",
        description: "From concept to live production in record time. Our 'Nexora Express' can have you live in 48 hours."
    },
    {
        icon: Globe,
        title: "Global Scalability",
        description: "Built to handle millions of users. Our infrastructure scales automatically as your traffic grows."
    },
    {
        icon: Sparkles,
        title: "Aesthetic Excellence",
        description: "We merge high-end visual design with functional engineering for a world-class user experience."
    }
];

const WhyChooseUs = () => {
    return (
        <section id="why-choose-us" data-theme="light" className="py-32 bg-white relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-purple/5 blur-[140px] rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-orange/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-purple/10 text-brand-purple text-xs font-bold uppercase tracking-widest mb-6"
                    >
                        <Sparkles size={14} />
                        The Nexora Advantage
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-black mb-6 leading-tight text-black"
                    >
                        What Makes Us <br />
                        <span className="bg-gradient-to-r from-brand-purple to-brand-orange bg-clip-text text-transparent italic">Significantly Better?</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-black/50 text-lg md:text-xl"
                    >
                        We combine high-end aesthetics with custom-engineered performance to deliver digital solutions that truly stand out in the marketplace.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {benefits.map((benefit, i) => (
                        <motion.div
                            key={benefit.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="group p-10 rounded-[40px] bg-black/[0.02] border border-black/5 hover:bg-white hover:shadow-2xl hover:shadow-black/5 transition-all duration-500"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-brand-purple/10 flex items-center justify-center text-brand-purple group-hover:scale-110 group-hover:bg-brand-purple group-hover:text-white transition-all duration-500 mb-8">
                                <benefit.icon size={32} />
                            </div>
                            <h3 className="text-xl font-bold mb-4 text-black group-hover:text-brand-purple transition-colors">
                                {benefit.title}
                            </h3>
                            <p className="text-black/40 leading-relaxed">
                                {benefit.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
