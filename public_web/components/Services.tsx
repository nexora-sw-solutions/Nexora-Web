"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Smartphone, Code, Cpu, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const services = [
    {
        icon: Globe,
        title: "Websites",
        slug: "websites",
        description: "Modern, high-performance websites built with the latest technologies to elevate your online presence.",
        color: "brand-purple"
    },
    {
        icon: Smartphone,
        title: "Mobile Applications",
        slug: "mobile-apps",
        description: "Premium iOS and Android apps that provide seamless user experiences across all devices.",
        color: "brand-orange"
    },
    {
        icon: Code,
        title: "Custom Software",
        slug: "custom-software",
        description: "Tailor-made software solutions designed to solve your specific business challenges and optimize workflows.",
        color: "brand-indigo"
    },
    {
        icon: Cpu,
        title: "Enterprise Solutions",
        slug: "enterprise-solutions",
        description: "Scalable, secure, and robust software for large-scale operations and complex data management.",
        color: "brand-magenta"
    }
];

const Services = ({ isLight = false }) => {
    return (
        <section id="services" data-theme={isLight ? 'light' : 'dark'} className={`relative overflow-hidden ${isLight ? 'bg-white text-black' : 'bg-[#050508] text-white'}`}>
            <div className="max-w-7xl mx-auto relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                    <div className="max-w-2xl">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-brand-purple font-bold tracking-widest text-xs uppercase mb-4"
                        >
                            Our Expertise
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-6xl font-extrabold tracking-tight"
                        >
                            Tailored Solutions for <br />the <span className="text-brand-purple">Digital Era.</span>
                        </motion.h2>
                    </div>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-foreground/60 max-w-sm text-lg"
                    >
                        We combine technical excellence with artistic design to deliver software that truly stands out.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => {
                        const bgClass = 'bg-brand-purple shadow-brand-purple/20';

                        const iconClass = {
                            'brand-purple': 'bg-brand-purple/10 text-brand-purple',
                            'brand-orange': 'bg-brand-orange/10 text-brand-orange',
                            'brand-indigo': 'bg-brand-indigo/10 text-brand-indigo',
                            'brand-magenta': 'bg-brand-magenta/10 text-brand-magenta',
                        }[service.color];

                        const hoverShadowClass = 'hover:shadow-[0_20px_40px_-15px_rgba(168,85,247,0.25)]';

                        return (
                            <motion.div
                                key={service.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                style={{ '--radius': '40px' } as React.CSSProperties}
                                className={`group p-8 glass-gradient-border rounded-[40px] transition-all duration-500 hover:-translate-y-2 flex flex-col h-full ${hoverShadowClass}`}
                            >
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 ${iconClass}`}>
                                    <service.icon size={28} />
                                </div>
                                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                                <p className="text-foreground/60 text-sm leading-relaxed mb-8 flex-grow">
                                    {service.description}
                                </p>

                                <Link
                                    href={`/products/${service.slug}`}
                                    className={`inline-flex items-center justify-center gap-3 w-full py-4 text-white font-bold rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl mt-auto group/btn ${bgClass}`}
                                >
                                    <span className="text-sm uppercase tracking-widest">View Product</span>
                                    <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* Decorative background element */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none opacity-20">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-purple/10 blur-[120px] rounded-full" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-orange/10 blur-[120px] rounded-full" />
            </div>
        </section>
    );
};

export default Services;
