"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Send, MapPin, ArrowLeft, Globe, MessageSquare, Sparkles } from 'lucide-react';
import Link from 'next/link';

import CustomSelect from '@/public_web/components/CustomSelect';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { COMPANY_EMAIL, COMPANY_PHONE, COMPANY_LOCATION } from '@/constants/company';

const contactSchema = z.object({
    name: z.string().min(2, { message: "Name must be at least 2 characters" }),
    email: z.string().email({ message: "Invalid email address" }),
    interest: z.string().min(1, { message: "Please select an interest" }),
    message: z.string().min(10, { message: "Message must be at least 10 characters" }),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export const ContactView = () => {

    const {
        register,
        handleSubmit,
        control,
        formState: { errors, isSubmitting, isSubmitSuccessful },
        reset
    } = useForm<ContactFormValues>({
        resolver: zodResolver(contactSchema),
        defaultValues: {
            name: "",
            email: "",
            interest: "",
            message: "",
        }
    });

    const onSubmit = async (data: ContactFormValues) => {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        console.log(data);
        reset();
    };

    const interests = [
        "Website Development",
        "Mobile Application",
        "Custom Software",
        "Consultation",
        "Enterprise SaaS"
    ];

    const contactMethods = [
        {
            icon: Mail,
            title: "Email Us",
            detail: COMPANY_EMAIL,
            description: "Dedicated response team active 24/7.",
            color: "brand-purple"
        },
        {
            icon: Phone,
            title: "Call Us",
            detail: COMPANY_PHONE,
            description: "Mon-Fri, 9am - 6pm EST.",
            color: "brand-orange"
        }
    ];

    return (
        <main className="relative min-h-screen bg-[#050508] text-white selection:bg-brand-purple/30 selection:text-white pb-0">


            {/* Section 1: Hero (DARK) */}
            <section data-theme="dark" className="relative pt-48 pb-32 overflow-hidden">
                {/* Background Decorations */}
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
                        <Sparkles size={14} />
                        Get In Touch
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 tracking-tighter leading-tight"
                    >
                        Let&apos;s build something <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-orange italic">Great.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl md:text-2xl text-white/50 max-w-2xl mx-auto leading-relaxed"
                    >
                        Have a vision? We have the engineering power to materialize it. Reach out to start your digital transformation.
                    </motion.p>
                </div>
            </section>

            {/* Section 2: Main Content (LIGHT) */}
            <section data-theme="light" className="relative py-32 bg-white text-black overflow-hidden">
                {/* Radial Grid Overlay */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                    style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

                        {/* Left: Contact Info */}
                        <div className="lg:col-span-5 space-y-6">
                            <h2 className="text-3xl font-black mb-10 text-black">Contact Information</h2>

                            {contactMethods.map((method, index) => (
                                <motion.div
                                    key={method.title}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="p-8 rounded-[32px] bg-black/[0.02] border border-black/5 group hover:bg-white hover:shadow-2xl hover:shadow-black/5 transition-all duration-500"
                                >
                                    <div className="w-14 h-14 rounded-2xl bg-black/5 flex items-center justify-center text-black mb-6 group-hover:scale-110 transition-transform">
                                        <method.icon size={26} />
                                    </div>
                                    <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-black/30 mb-2">{method.title}</h3>
                                    <p className="text-2xl font-black mb-2 text-black transition-colors">{method.detail}</p>
                                    <p className="text-black/60 text-sm leading-relaxed">{method.description}</p>
                                </motion.div>
                            ))}

                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                                className="p-8 rounded-[32px] border border-black/5 bg-black/[0.01] flex items-center gap-4 text-black/40"
                            >
                                <MapPin size={24} className="text-brand-orange" />
                                <span className="text-sm font-bold uppercase tracking-widest leading-tight text-black/60">Remote-First Hubs: <br /><span className="text-black">{COMPANY_LOCATION}</span></span>
                            </motion.div>
                        </div>

                        {/* Right: Inquiry Form */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="lg:col-span-7"
                        >
                            <div
                                style={{ '--radius': '48px' } as React.CSSProperties}
                                className="p-1 glass-gradient-border rounded-[48px] overflow-hidden shadow-2xl shadow-brand-purple/5"
                            >
                                <div className="bg-white rounded-[47px] p-8 md:p-12">
                                    {isSubmitSuccessful ? (
                                        <div className="flex flex-col items-center justify-center h-full space-y-6 py-12">
                                            <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center text-green-500">
                                                <Send size={40} />
                                            </div>
                                            <h3 className="text-2xl font-bold text-center text-black">Inquiry Sent!</h3>
                                            <p className="text-center text-black/60">We&apos;ll get back to you as soon as possible.</p>
                                            <button onClick={() => reset()} className="mt-4 px-8 py-4 bg-black/5 text-black font-bold rounded-2xl hover:bg-brand-purple hover:text-white transition-all">
                                                Send Another
                                            </button>
                                        </div>
                                    ) : (
                                        <>
                                            <h2 className="text-3xl font-black mb-8 text-black">Send a Message</h2>
                                            <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                    <div className="space-y-2">
                                                        <label className="text-xs font-black uppercase tracking-widest text-black/50 ml-1">Full Name</label>
                                                        <input
                                                            {...register("name")}
                                                            type="text"
                                                            className={`w-full px-6 py-4 rounded-2xl bg-black/[0.03] border ${errors.name ? 'border-red-500' : 'border-black/5'} focus:border-brand-purple focus:bg-white outline-none transition-all placeholder:text-black/30 text-black shadow-sm`}
                                                            placeholder="John Doe"
                                                        />
                                                        {errors.name && <p className="text-red-500 text-xs mt-1 ml-1">{errors.name.message}</p>}
                                                    </div>
                                                    <div className="space-y-2">
                                                        <label className="text-xs font-black uppercase tracking-widest text-black/50 ml-1">Work Email</label>
                                                        <input
                                                            {...register("email")}
                                                            type="email"
                                                            className={`w-full px-6 py-4 rounded-2xl bg-black/[0.03] border ${errors.email ? 'border-red-500' : 'border-black/5'} focus:border-brand-purple focus:bg-white outline-none transition-all placeholder:text-black/30 text-black shadow-sm`}
                                                            placeholder="john@company.com"
                                                        />
                                                        {errors.email && <p className="text-red-500 text-xs mt-1 ml-1">{errors.email.message}</p>}
                                                    </div>
                                                </div>
                                                <div className="space-y-2">
                                                    <Controller
                                                        name="interest"
                                                        control={control}
                                                        render={({ field }) => (
                                                            <CustomSelect
                                                                label="How can we help?"
                                                                options={interests}
                                                                value={field.value}
                                                                onChange={field.onChange}
                                                            />
                                                        )}
                                                    />
                                                    {errors.interest && <p className="text-red-500 text-xs mt-1 ml-1">{errors.interest.message}</p>}
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-xs font-black uppercase tracking-widest text-black/50 ml-1">Message</label>
                                                    <textarea
                                                        {...register("message")}
                                                        rows={5}
                                                        className={`w-full px-6 py-4 rounded-2xl bg-black/[0.03] border ${errors.message ? 'border-red-500' : 'border-black/5'} focus:border-brand-purple focus:bg-white outline-none transition-all resize-none placeholder:text-black/30 text-black shadow-sm`}
                                                        placeholder="Tell us about your project, goals, and timeline..."
                                                    ></textarea>
                                                    {errors.message && <p className="text-red-500 text-xs mt-1 ml-1">{errors.message.message}</p>}
                                                </div>
                                                <button 
                                                    disabled={isSubmitting}
                                                    type="submit" 
                                                    className="w-full py-5 bg-black text-white font-black rounded-2xl hover:bg-brand-purple transition-all duration-500 flex items-center justify-center gap-3 group shadow-2xl shadow-brand-purple/10 disabled:opacity-70 disabled:cursor-not-allowed"
                                                >
                                                    {isSubmitting ? "Sending..." : "Send Inquiry"}
                                                    {!isSubmitting && <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                                                </button>
                                                <p className="text-center text-black/40 text-xs font-medium">
                                                    By submitting, you agree to our <Link href="/privacy" className="text-black/60 font-bold hover:text-brand-purple transition-colors">Privacy Policy.</Link>
                                                </p>
                                            </form>
                                        </>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>


        </main>
    );
};
