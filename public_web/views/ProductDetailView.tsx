"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles, CheckCircle2, Shield, Zap, Globe, Target } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

import ProductCarousel from '@/public_web/components/ProductCarousel';
import { COMPANY_NAME } from '@/constants/company';

// Import images for the slideshow from public_web/components/Images
// Web
import Web1 from '@/public_web/components/Images/Web/Web 1.jpg';
import Web2 from '@/public_web/components/Images/Web/Web 2.jpg';
import Web3 from '@/public_web/components/Images/Web/Web 3.jpg';
// Mobile
import Mobile1 from '@/public_web/components/Images/Mobile/Mobile 1.png';
import Mobile2 from '@/public_web/components/Images/Mobile/Mobile 2.png';
import Mobile3 from '@/public_web/components/Images/Mobile/Mobile 3.webp';
// Custom
import Custom1 from '@/public_web/components/Images/Custom/Custom 1.webp';
import Custom2 from '@/public_web/components/Images/Custom/Custom 2.webp';
import Custom3 from '@/public_web/components/Images/Custom/Custom 3.webp';
// Enterprise
import Enterprise1 from '@/public_web/components/Images/Enterprise/Enterprise 1.webp';
import Enterprise2 from '@/public_web/components/Images/Enterprise/Enterprise 2.webp';
import Enterprise3 from '@/public_web/components/Images/Enterprise/Enterprise 3.webp';

const productData = {
    'websites': {
        titlePrefix: "Run ",
        titleHighlight: "profitable",
        titleSuffix: " websites without losing control",
        description: `${COMPANY_NAME} keeps every line of code accounted for. From SEO-ready structures to custom performance optimizations, you get precision control, disciplined state handling, and real-time visibility your business can trust.`,
        features: [
            { icon: Globe, title: "Global Reach", detail: "Optimized for worldwide performance and scalability." },
            { icon: Zap, title: "Next-Gen Speed", detail: "Lightning fast load times and fluid interaction design." },
            { icon: Shield, title: "Secure by Design", detail: "Enterprise-grade security on every layer of the stack." },
            { icon: Target, title: "SEO Centric", detail: "Built to rank and convert visitors into loyal clients." },
            { icon: Zap, title: "Auto Updates", detail: "Seamless background updates without manual downtime." },
            { icon: Shield, title: "Data Privacy", detail: "Robust encryption exceeding global compliance standards." }
        ],
        color: "brand-purple",
        images: [Web1, Web2, Web3],
        pricing: [
            { name: "Starter", price: "$1,499", description: "Perfect for high-growth startups.", items: ["Custom Design", "Responsive Layout", "Basic SEO", "6 Months Support"] },
            { name: "Professional", price: "$3,999", description: "Most popular for established brands.", items: ["Advanced UX/UI", "E-commerce Integration", "Advanced SEO", "12 Months Support"], popular: true },
            { name: "Enterprise", price: "Custom", description: "Scale without limits or compromises.", items: ["Full Custom Engine", "Legacy Integration", "Dedicated Host", "24/7 Priority Support"] }
        ]
    },
    'mobile-apps': {
        titlePrefix: "Build ",
        titleHighlight: "seamless",
        titleSuffix: " mobile apps with perfect UX",
        description: "We craft mobile experiences that feel natural and perform flawlessly. From native capabilities to cross-platform efficiency, your vision becomes a powerful tool in your customers' hands.",
        features: [
            { icon: Globe, title: "Cross-Platform", detail: "One codebase, unlimited reach across iOS and Android." },
            { icon: Zap, title: "Native Feel", detail: "Fluid animations and responsive gestures for top-tier UX." },
            { icon: Shield, title: "Data Security", detail: "End-to-end encryption for all sensitive user data." },
            { icon: Target, title: "Store Optimized", detail: "Ready for App Store and Play Store success worldwide." },
            { icon: Zap, title: "Offline Sync", detail: "Continue working without internet, sync when online." },
            { icon: Shield, title: "Biometric Auth", detail: "FaceID and Fingerprint integration for maximum safety." }
        ],
        color: "brand-orange",
        images: [Mobile1, Mobile2, Mobile3],
        pricing: [
            { name: "MVP", price: "$4,999", description: "Validate your idea with a solid core.", items: ["Basic Cross-platform", "Standard UI", "Push Notifications", "3 Months Support"] },
            { name: "Premium", price: "$12,999", description: "Full-featured app for market leaders.", items: ["Native Performance", "Custom UX Design", "Admin Dashboard", "12 Months Support"], popular: true },
            { name: "Corporate", price: "Custom", description: "Bespoke ecosystem for enterprises.", items: ["Multi-app Ecosystem", "Cloud Sync", "Legacy Support", "Custom Security Audit"] }
        ]
    },
    'custom-software': {
        titlePrefix: "Deploy ",
        titleHighlight: "powerful",
        titleSuffix: " software that scales with you",
        description: "Custom-built engines designed to automate your unique workflows. Stop fitting into generic boxes and start building the exact digital infrastructure your business deserves.",
        features: [
            { icon: Globe, title: "Workflow Sync", detail: "Integrate flawlessly with your existing enterprise toolset." },
            { icon: Zap, title: "Automation", detail: "Remove manual bottlenecks and error-prone operations." },
            { icon: Shield, title: "Architecture", detail: "Built on resilient, scalable, and modular foundations." },
            { icon: Target, title: "Business Intel", detail: "Built-in analytics for data-driven strategic decisions." },
            { icon: Shield, title: "API First", detail: "Connect anything, anywhere with robust documentation." },
            { icon: Zap, title: "Modular Build", detail: "Expand your software as your business scale grows." }
        ],
        color: "brand-indigo",
        images: [Custom1, Custom2, Custom3],
        pricing: [
            { name: "Basic", price: "$2,999", description: "Essential tools for small teams.", items: ["Standard API", "User Dashboard", "Core Workflow", "Support Layer"] },
            { name: "Business", price: "$8,999", description: "The engine for growing operations.", items: ["Full Automation", "Multiple Roles", "Custom Analytics", "Priority Support"], popular: true },
            { name: "Enterprise", price: "Custom", description: "Full digital transformation package.", items: ["Ground-up Engine", "ERP Integration", "Custom Security", "DevOps Management"] }
        ]
    },
    'enterprise-solutions': {
        titlePrefix: "Master ",
        titleHighlight: "complex",
        titleSuffix: " systems with total confidence",
        description: "Robust architectures for global scale. We modernize legacy burdens into competitive advantages with high-security, high-availability, and 24/7 technical surveillance.",
        features: [
            { icon: Globe, title: "Global Cluster", detail: "Distributed systems for zero downtime and total reliability." },
            { icon: Zap, title: "Microservices", detail: "Independent layers for maximum business agility." },
            { icon: Shield, title: "Bank-Grade", detail: "The highest standards of data safety and compliance." },
            { icon: Target, title: "Legacy Lift", detail: "Modernize without stopping your day-to-day operations." },
            { icon: Shield, title: "24/7 Surveillance", detail: "Proactive monitoring and automated incident response." },
            { icon: Zap, title: "Cloud Native", detail: "Fully optimized for AWS, Azure, or private cloud setups." }
        ],
        color: "brand-magenta",
        images: [Enterprise1, Enterprise2, Enterprise3],
        pricing: [
            { name: "Modernize", price: "$15,000+", description: "Refresh your existing legacy stack.", items: ["Cloud Migration", "Security Audit", "Performance Patch", "6 Months Support"] },
            { name: "Infrastructure", price: "$45,000+", description: "Building a new digital backbone.", items: ["Full Cloud-Native", "Microservice Ops", "Custom Analytics", "Full Team Training"], popular: true },
            { name: "Infinite", price: "Custom", description: "The ultimate digital partnership.", items: ["Dedicated Dev Team", "24/7 On-call", "Global Scaling", "RD Partnership"] }
        ]
    }
};

export const ProductDetailView = () => {
    const params = useParams();
    const slug = params.slug as string;
    const product = productData[slug as keyof typeof productData];

    if (!product) {
        return (
            <div className="min-h-screen bg-[#050508] text-white flex items-center justify-center text-center p-6">
                <div className="max-w-md">
                    <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
                    <p className="text-white/40 mb-8">The requested product page does not exist. Please check the URL or return to our homepage.</p>
                    <Link href="/" className="px-8 py-4 bg-brand-purple text-white rounded-2xl font-bold hover:scale-105 transition-transform inline-block">
                        Back to Home
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-[#050508] text-white selection:bg-brand-purple/30 selection:text-white relative">


            {/* Section 1: Hero (Dark) - Centered layout as per image */}
            <section data-theme="dark" className="relative pt-32 pb-32 overflow-hidden bg-[#050508]">
                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-12"
                    >
                        <Link href="/#services" className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors group">
                            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                            <span className="text-sm font-medium">Back to Services</span>
                        </Link>
                    </motion.div>

                    <div className="max-w-5xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-[10px] font-bold tracking-[0.4em] uppercase text-brand-purple mb-8 flex items-center justify-center gap-2"
                        >
                            <Sparkles size={12} />
                            {COMPANY_NAME} {slug.replace('-', ' ')}
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-5xl md:text-[80px] font-extrabold tracking-tight mb-10 leading-[1.05]"
                        >
                            {product.titlePrefix}
                            <span className="text-brand-orange">{product.titleHighlight}</span>
                            {product.titleSuffix}
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-white/50 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto mb-16"
                        >
                            {product.description}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-24"
                        >
                            <Link href="/contact" className="w-full sm:w-auto px-10 py-5 bg-brand-orange text-white rounded-full font-bold hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-brand-orange/20 flex items-center justify-center gap-2 group">
                                Book a Call <Sparkles size={18} className="group-hover:rotate-12 transition-transform" />
                            </Link>
                            <button
                                onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
                                className="w-full sm:w-auto px-10 py-5 bg-white/5 border border-white/10 text-white rounded-full font-bold hover:bg-white/10 transition-all flex items-center justify-center gap-2 group"
                            >
                                View Pricing <ArrowLeft size={18} className="rotate-180 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                            className="relative"
                        >
                            <ProductCarousel images={product.images} />

                            {/* Decorative shadow grounding the carousel */}
                            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[80%] h-20 bg-brand-purple/10 blur-3xl -z-10 rounded-full" />
                        </motion.div>
                    </div>
                </div>

                {/* Ambient glows */}
                <div className={`absolute top-0 right-0 w-[1000px] h-[1000px] bg-brand-purple/5 blur-[200px] rounded-full -translate-y-1/2 translate-x-1/4 pointer-events-none`} />
                <div className={`absolute bottom-0 left-0 w-[800px] h-[800px] bg-brand-orange/5 blur-[200px] rounded-full translate-y-1/2 -translate-x-1/4 pointer-events-none`} />
            </section>

            {/* Section 2: Key Features (Light) */}
            <section data-theme="light" className="py-32 bg-white text-black overflow-hidden relative">
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="text-center mb-20 max-w-3xl mx-auto">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-bold mb-6"
                        >
                            Engineered for <span className="text-brand-purple italic">Impact.</span>
                        </motion.h2>
                        <p className="text-black/50 text-lg">
                            We don&apos;t just build features; we architect strategic advantages for your business lifecycle.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {product.features.map((feature, index) => (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group p-8 bg-black/[0.01] border border-brand-orange/40 rounded-3xl hover:bg-white hover:border-brand-orange/100 hover:shadow-xl hover:shadow-black/5 transition-all duration-300 flex items-start gap-6"
                            >
                                <div className={`flex-shrink-0 w-14 h-14 rounded-2xl bg-brand-orange/10 flex items-center justify-center text-brand-orange group-hover:scale-110 transition-transform`}>
                                    <feature.icon size={28} />
                                </div>
                                <div className="flex flex-col gap-1">
                                    <h3 className="font-bold text-xl text-[#050508]">{feature.title}</h3>
                                    <p className="text-black/40 text-[15px] leading-relaxed">
                                        {feature.detail}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Section 3: Pricing (Dark) */}
            <section id="pricing" data-theme="dark" className="py-32 bg-[#050508] relative">
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="text-center mb-20">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-bold mb-6"
                        >
                            Investment <span className="text-brand-purple italic">Models.</span>
                        </motion.h2>
                        <p className="text-white/40 max-w-xl mx-auto">
                            Transparent, value-driven pricing designed to scale as your vision expands into reality.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {product.pricing.map((tier, index) => (
                            <motion.div
                                key={tier.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className={`relative p-10 glass rounded-[48px] border transition-all duration-500 ${tier.popular ? 'border-brand-purple/50 bg-brand-purple/5 shadow-2xl shadow-brand-purple/10 hover:shadow-brand-purple/20' : 'border-white/5 hover:border-white/20 hover:bg-white/[0.02]'} flex flex-col h-full overflow-hidden`}
                            >
                                {tier.popular && (
                                    <div className="absolute top-8 right-8 px-4 py-1.5 bg-brand-purple text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
                                        Most Popular
                                    </div>
                                )}

                                <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
                                <p className="text-white/40 text-sm mb-8">{tier.description}</p>

                                <div className="flex items-baseline gap-1 mb-10">
                                    <span className="text-5xl font-black">{tier.price}</span>
                                    {tier.price !== "Custom" && <span className="text-white/30 text-sm">/est.</span>}
                                </div>

                                <ul className="space-y-4 mb-12 flex-grow">
                                    {tier.items.map((item) => (
                                        <li key={item} className="flex items-center gap-3 text-white/50 text-sm">
                                            <CheckCircle2 size={16} className="text-brand-purple" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>

                                <Link
                                    href="/contact"
                                    className={`w-full py-5 rounded-2xl font-bold text-center transition-all ${tier.popular
                                        ? 'bg-white text-black hover:bg-brand-purple hover:text-white'
                                        : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
                                        }`}
                                >
                                    Get Started
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Bottom decorative glow */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-gradient-to-t from-brand-purple/5 to-transparent pointer-events-none" />
            </section>

            {/* Section 4: Final CTA Section (Light) - Redesigned to be Vibrant & Centered */}
            <section data-theme="light" className="py-24 bg-[#fcfcff] relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="relative p-12 md:p-24 rounded-[60px] overflow-hidden text-center shadow-2xl shadow-brand-orange/20"
                        style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #d946ef 100%)' }}
                    >
                        {/* Grid Overlay */}
                        <div className="absolute inset-0 opacity-20 pointer-events-none"
                            style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

                        {/* Centered Content */}
                        <div className="relative z-10">
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="text-4xl md:text-6xl font-black mb-8 tracking-tight text-[#050508]"
                            >
                                Ready to Transform <br />
                                Your Business?
                            </motion.h2>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="text-black/60 text-base md:text-lg max-w-2xl mx-auto mb-12 font-medium leading-relaxed"
                            >
                                Join elite brands already streamlining operations with {COMPANY_NAME}. Get personalized onboarding, 24/7 technical surveillance, and unlock growth like never before.
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="flex justify-center mb-20"
                            >
                                <Link
                                    href="/contact"
                                    className="px-12 py-5 bg-[#050508] text-white rounded-full font-black text-lg hover:scale-110 active:scale-95 transition-all shadow-2xl shadow-black/20 flex items-center gap-3 group"
                                >
                                    Book Your Call <ArrowLeft size={20} className="rotate-180 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </motion.div>

                            {/* Stats Grid - High Contrast */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-12 border-t border-black/10">
                                {[
                                    { label: "Active Brands", value: "100+" },
                                    { label: "Quick Setup", value: "48hrs" },
                                    { label: "Expert Support", value: "24/7" }
                                ].map((stat, i) => (
                                    <motion.div
                                        key={stat.label}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.3 + (i * 0.1) }}
                                    >
                                        <div className="text-4xl font-black mb-2 text-[#050508]">
                                            {stat.value}
                                        </div>
                                        <div className="text-black/40 text-xs font-bold uppercase tracking-widest">
                                            {stat.label}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>


        </main>
    );
};
