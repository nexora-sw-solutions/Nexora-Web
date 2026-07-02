"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Search, PenTool, Code2, Rocket, RefreshCw } from 'lucide-react';
import Tilt from 'react-parallax-tilt';

const steps = [
    {
        icon: Search,
        title: "Discovery",
        description: "We dive deep into your goals, users, and market to define the perfect product strategy.",
        color: "brand-purple"
    },
    {
        icon: PenTool,
        title: "Design",
        description: "Crafting intuitive user interfaces and premium aesthetics that resonate with your brand.",
        color: "brand-orange"
    },
    {
        icon: Code2,
        title: "Development",
        description: "Agile engineering focusing on clean code, scalability, and robust architecture.",
        color: "brand-indigo"
    },
    {
        icon: Rocket,
        title: "Deployment",
        description: "DevOps-driven launch ensuring smooth releases and peak performance.",
        color: "brand-magenta"
    },
    {
        icon: RefreshCw,
        title: "Evolution",
        description: "Continuous monitoring and updates to keep your software at the cutting edge.",
        color: "brand-cyan"
    }
];

const Process = ({ isLight = true }) => {
    return (
        <section id="process" data-theme={isLight ? 'light' : 'dark'} className={`relative py-24 overflow-hidden ${isLight ? 'bg-[#f8fafc] text-black' : 'bg-[#050508] text-white'}`}>
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight"
                    >
                        The <span className="text-brand-purple">Nexora</span> Way.
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-foreground/40 text-lg max-w-2xl mx-auto"
                    >
                        We leverage Agile methodologies and modern DevOps practices to deliver high-quality software at speed.
                    </motion.p>
                </div>

                <div className="relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden lg:block absolute top-[60px] left-0 w-full h-px bg-foreground/10" />

                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-12">
                        {steps.map((step, index) => (
                            <motion.div
                                key={step.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="relative flex flex-col items-center text-center"
                            >
                                <Tilt
                                    className="relative flex flex-col items-center w-full"
                                    perspective={1000}
                                    glareEnable={true}
                                    glareMaxOpacity={0.15}
                                    glareColor={isLight ? "#ffffff" : "#a855f7"}
                                    glarePosition="all"
                                    tiltMaxAngleX={10}
                                    tiltMaxAngleY={10}
                                    scale={1.05}
                                    transitionSpeed={1500}
                                >
                                    <div className={`w-28 h-28 rounded-3xl bg-white shadow-xl flex items-center justify-center mb-8 relative z-10 border border-foreground/5 group`}>
                                        <div className={`absolute inset-0 bg-${step.color}/5 rounded-3xl scale-0 group-hover:scale-100 transition-transform duration-500`} />
                                        <step.icon className={`text-${step.color} relative z-10`} size={32} />

                                    </div>
                                    <h3 className="text-xl font-bold mb-4">{step.title}</h3>
                                    <p className="text-foreground/50 text-sm leading-relaxed">
                                        {step.description}
                                    </p>
                                </Tilt>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Process;
