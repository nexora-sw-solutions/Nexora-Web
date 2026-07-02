"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Send } from 'lucide-react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import CustomSelect from './CustomSelect';
import { COMPANY_EMAIL, COMPANY_PHONE } from '@/constants/company';

const contactSchema = z.object({
    name: z.string().min(2, { message: "Name must be at least 2 characters" }),
    email: z.string().email({ message: "Invalid email address" }),
    interest: z.string().min(1, { message: "Please select an interest" }),
    message: z.string().min(10, { message: "Message must be at least 10 characters" }),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const Contact = ({ isLight = true }) => {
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

    const interests = [
        "Website Development",
        "Mobile Application",
        "Custom Software",
        "Consultation",
        "Enterprise SaaS"
    ];

    const onSubmit = async (data: ContactFormValues) => {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        console.log(data);
        reset();
    };

    return (
        <section id="contact" data-theme={isLight ? 'light' : 'dark'} className={`relative py-32 overflow-hidden ${isLight ? 'bg-white text-black' : 'bg-[#050508] text-white'}`}>
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8"
                        >
                            Let&apos;s Build <br /> Something <span className="text-brand-purple">Great.</span>
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className={`${isLight ? 'text-black/40' : 'text-white/40'} text-xl mb-12 max-w-md`}
                        >
                            Ready to start your next project? Get in touch with our team for a free consultation.
                        </motion.p>

                        <div className="space-y-8">
                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 rounded-2xl bg-brand-purple/10 flex items-center justify-center text-brand-purple">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <div className={`text-xs font-bold uppercase tracking-widest ${isLight ? 'text-black/40' : 'text-white/40'} mb-1`}>Email Us</div>
                                    <a href={`mailto:${COMPANY_EMAIL}`} className="text-lg font-bold hover:text-brand-purple transition-colors">{COMPANY_EMAIL}</a>
                                </div>
                            </div>
                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 rounded-2xl bg-brand-orange/10 flex items-center justify-center text-brand-orange">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <div className={`text-xs font-bold uppercase tracking-widest ${isLight ? 'text-black/40' : 'text-white/40'} mb-1`}>Call Us</div>
                                    <a href={`tel:${COMPANY_PHONE}`} className="text-lg font-bold hover:text-brand-purple transition-colors">{COMPANY_PHONE}</a>
                                </div>
                            </div>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        style={{ '--radius': '48px' } as React.CSSProperties}
                        className="glass-gradient-border rounded-[48px] p-8 md:p-12 relative shadow-2xl hover:shadow-brand-purple/20 transition-all duration-500"
                    >
                        {isSubmitSuccessful ? (
                            <div className="flex flex-col items-center justify-center h-full space-y-6 py-12">
                                <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center text-green-500">
                                    <Send size={40} />
                                </div>
                                <h3 className="text-2xl font-bold text-center">Message Sent!</h3>
                                <p className={`text-center ${isLight ? 'text-black/60' : 'text-white/60'}`}>We&apos;ll get back to you as soon as possible.</p>
                                <button onClick={() => reset()} className={`mt-4 px-8 py-4 ${isLight ? 'bg-black/5' : 'bg-white/5'} font-bold rounded-2xl hover:bg-brand-purple hover:text-white transition-all`}>
                                    Send Another
                                </button>
                            </div>
                        ) : (
                            <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className={`text-xs font-bold uppercase tracking-widest ${isLight ? 'text-black/60' : 'text-white/60'}`}>Name</label>
                                        <input 
                                            {...register("name")}
                                            type="text" 
                                            className={`w-full px-6 py-4 rounded-2xl ${isLight ? 'bg-black/5' : 'bg-white/5'} border ${errors.name ? 'border-red-500' : 'border-transparent'} focus:border-brand-purple outline-none transition-all`} 
                                            placeholder="John Doe" 
                                        />
                                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <label className={`text-xs font-bold uppercase tracking-widest ${isLight ? 'text-black/60' : 'text-white/60'}`}>Email</label>
                                        <input 
                                            {...register("email")}
                                            type="email" 
                                            className={`w-full px-6 py-4 rounded-2xl ${isLight ? 'bg-black/5' : 'bg-white/5'} border ${errors.email ? 'border-red-500' : 'border-transparent'} focus:border-brand-purple outline-none transition-all`} 
                                            placeholder="john@example.com" 
                                        />
                                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                                    </div>
                                </div>
                                <div>
                                    <Controller
                                        name="interest"
                                        control={control}
                                        render={({ field }) => (
                                            <CustomSelect
                                                label="Project Interest"
                                                options={interests}
                                                value={field.value}
                                                onChange={field.onChange}
                                            />
                                        )}
                                    />
                                    {errors.interest && <p className="text-red-500 text-xs mt-1">{errors.interest.message}</p>}
                                </div>
                                <div className="space-y-2">
                                    <label className={`text-xs font-bold uppercase tracking-widest ${isLight ? 'text-black/60' : 'text-white/60'}`}>Message</label>
                                    <textarea 
                                        {...register("message")}
                                        rows={4} 
                                        className={`w-full px-6 py-4 rounded-2xl ${isLight ? 'bg-black/5' : 'bg-white/5'} border ${errors.message ? 'border-red-500' : 'border-transparent'} focus:border-brand-purple outline-none transition-all resize-none`} 
                                        placeholder="Tell us about your project..."
                                    />
                                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                                </div>
                                <button 
                                    disabled={isSubmitting}
                                    type="submit"
                                    className={`w-full py-5 ${isLight ? 'bg-black text-white' : 'bg-white text-black'} font-bold rounded-2xl hover:bg-brand-purple hover:text-white transition-all flex items-center justify-center gap-3 group shadow-xl shadow-brand-purple/10 disabled:opacity-70 disabled:cursor-not-allowed`}
                                >
                                    {isSubmitting ? "Sending..." : "Send Message"}
                                    {!isSubmitting && <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                                </button>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>

            {/* Background glow */}
            <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-brand-purple/5 blur-[160px] rounded-full pointer-events-none" />
        </section>
    );
};

export default Contact;

