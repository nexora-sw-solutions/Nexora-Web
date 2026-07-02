"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Scale, Truck, BarChart3, Building2 } from 'lucide-react';

const solutions = [
    {
        icon: Scale,
        title: "FinTech & Audit",
        description: "Engineering high-volume fiscal engines for tax automation, CIT/VAT compliance, and bank-grade secure transaction processing.",
        tag: "Finance & Compliance"
    },
    {
        icon: Truck,
        title: "LogiTech & IoT",
        description: "Deploying real-time geospatial ecosystems for fleet management, route optimization, and autonomous asset tracking.",
        tag: "Logistics & Supply Chain"
    },
    {
        icon: BarChart3,
        title: "Enterprise SaaS",
        description: "Developing scalable internal infrastructures that bridge complex data workflows with intuitive, high-performance dashboarding.",
        tag: "Operations & Analytics"
    },
    {
        icon: Building2,
        title: "PropTech & Retail",
        description: "Crafting immersive digital marketplaces and land registry platforms integrated with data-driven logistics and growth analytics.",
        tag: "Real Estate & Commerce"
    }
];

const Solutions = () => {
    return (
        <section id="solutions" data-theme="dark" className="relative bg-[#020205] text-white overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <motion.h2
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-extrabold mb-6"
                    >
                        Built for <span className="text-brand-orange">Impact.</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-white/40 text-lg max-w-2xl mx-auto"
                    >
                        We don&apos;t just build software; we solve problems across diverse industries with precision engineering.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {solutions.map((item, index) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="group flex flex-col sm:flex-row gap-6 p-8 glass rounded-[32px] border border-white/5 hover:border-brand-orange/30 transition-all duration-500"
                        >
                            <div className="w-16 h-16 shrink-0 rounded-2xl bg-brand-orange/10 flex items-center justify-center text-brand-orange group-hover:scale-110 transition-transform">
                                <item.icon size={32} />
                            </div>
                            <div>
                                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-orange/60 mb-2 block">{item.tag}</span>
                                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                                <p className="text-white/40 text-sm leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] bg-brand-orange/5 blur-[150px] rounded-full animate-pulse-glow" />
        </section>
    );
};

export default Solutions;
