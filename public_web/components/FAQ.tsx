"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Sparkles, Shield, Rocket, Zap, Clock, Users } from 'lucide-react';
import Link from 'next/link';
import { COMPANY_NAME } from '@/constants/company';

const faqs = [
    {
        question: "How long does it take to launch a website?",
        answer: `Our standard launch timeline is 7-14 business days. However, for specialized solutions like our '${COMPANY_NAME} Express', we can have you live in as little as 48 hours without compromising quality.`
    },
    {
        question: "Do you offer post-launch support?",
        answer: "Absolutely. We provide 24/7 technical surveillance and proactive maintenance. Your success doesn't end at launch; we ensure your platform scales and stays secure as you grow."
    },
    {
        question: `Can I migrate my existing data to ${COMPANY_NAME}?`,
        answer: "Yes, our team specializes in seamless data migration. Whether it's from a legacy CRM, a different ERP, or a basic spreadsheet, we handle the technical heavy lifting to ensure zero data loss."
    },
    {
        question: "Is the branding included in the package?",
        answer: "While we focus on digital infrastructure, we include core UI/UX branding in all our packages. For full brand identity (logos, brand books), we offer specialized add-on services."
    },
    {
        question: `What makes ${COMPANY_NAME} different from other agencies?`,
        answer: "We aren't just an agency; we are your technical partners. We combine high-end aesthetics with custom-engineered performance, ensuring your digital tools actually drive business growth."
    }
];

const benefits = [
    {
        icon: Zap,
        title: "Speed-First Culture",
        description: "Everything we build is optimized for 99+ Core Web Vitals scores."
    },
    {
        icon: Shield,
        title: "Enterprise Security",
        description: "Bank-grade encryption and 24/7 active threat monitoring."
    },
    {
        icon: Users,
        title: "Client-Centric",
        description: "Dedicated account managers and transparent project tracking."
    }
];

const FAQItem = ({ question, answer, isOpen, onClick }: { question: string; answer: string; isOpen: boolean; onClick: () => void }) => {
    return (
        <div className="border-b border-black/5 last:border-0">
            <button
                onClick={onClick}
                className="w-full py-6 flex items-center justify-between text-left group"
            >
                <span className={`text-lg md:text-xl font-bold transition-colors ${isOpen ? 'text-brand-purple' : 'text-black/80 group-hover:text-black'}`}>
                    {question}
                </span>
                <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    className={`flex-shrink-0 ml-4 transition-colors ${isOpen ? 'text-brand-purple' : 'text-black/30'}`}
                >
                    <ChevronDown size={24} />
                </motion.div>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="overflow-hidden"
                    >
                        <p className="pb-6 text-black/50 leading-relaxed max-w-2xl text-base md:text-lg">
                            {answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" data-theme="dark" className="py-32 bg-[#050508] relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-purple/10 blur-[140px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-orange/10 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />

            {/* Grid Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

            <div className="max-w-4xl mx-auto px-6 relative z-10">
                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-xs font-bold uppercase tracking-widest mb-6"
                    >
                        Questions & Answers
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight text-white"
                    >
                        Frequently Asked <br />
                        <span className="bg-gradient-to-r from-brand-purple to-brand-orange bg-clip-text text-transparent italic">Questions</span>
                    </motion.h2>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="relative p-8 md:p-12 glass border border-white/10 rounded-[40px] overflow-hidden"
                >
                    <div className="space-y-2">
                        {faqs.map((faq, index) => (
                            <div key={index} className="border-b border-white/5 last:border-0">
                                <button
                                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                    className="w-full py-6 flex items-center justify-between text-left group"
                                >
                                    <span className={`text-lg md:text-xl font-bold transition-colors ${openIndex === index ? 'text-brand-purple' : 'text-white/80 group-hover:text-white'}`}>
                                        {faq.question}
                                    </span>
                                    <motion.div
                                        animate={{ rotate: openIndex === index ? 180 : 0 }}
                                        className={`flex-shrink-0 ml-4 transition-colors ${openIndex === index ? 'text-brand-purple' : 'text-white/30'}`}
                                    >
                                        <ChevronDown size={24} />
                                    </motion.div>
                                </button>
                                <AnimatePresence>
                                    {openIndex === index && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: "easeOut" }}
                                            className="overflow-hidden"
                                        >
                                            <p className="pb-6 text-white/50 leading-relaxed max-w-3xl text-base md:text-lg">
                                                {faq.answer}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="mt-16 text-center"
                >
                    <p className="text-white/40 text-sm mb-4">Have a unique challenge? We&apos;d love to hear it.</p>
                    <Link
                        href="/contact"
                        className="px-8 py-4 bg-white text-black font-black rounded-full hover:scale-105 transition-transform shadow-xl shadow-white/5 inline-block">
                        Ask Our Team Directly
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default FAQ;
