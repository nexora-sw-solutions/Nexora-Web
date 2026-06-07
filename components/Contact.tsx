"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import CustomSelect from './CustomSelect';

const Contact = ({ isLight = true }) => {
    const [interest, setInterest] = useState("");

    const interests = [
        "Website Development",
        "Mobile Application",
        "Custom Software",
        "Consultation",
        "Enterprise SaaS"
    ];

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
                                    <div className="text-lg font-bold">hello@nexora.com</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 rounded-2xl bg-brand-orange/10 flex items-center justify-center text-brand-orange">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <div className={`text-xs font-bold uppercase tracking-widest ${isLight ? 'text-black/40' : 'text-white/40'} mb-1`}>Call Us</div>
                                    <div className="text-lg font-bold">+94 71 1234 567</div>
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
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className={`text-xs font-bold uppercase tracking-widest ${isLight ? 'text-black/60' : 'text-white/60'}`}>Name</label>
                                    <input type="text" className={`w-full px-6 py-4 rounded-2xl ${isLight ? 'bg-black/5' : 'bg-white/5'} border border-transparent focus:border-brand-purple outline-none transition-all`} placeholder="John Doe" />
                                </div>
                                <div className="space-y-2">
                                    <label className={`text-xs font-bold uppercase tracking-widest ${isLight ? 'text-black/60' : 'text-white/60'}`}>Email</label>
                                    <input type="email" className={`w-full px-6 py-4 rounded-2xl ${isLight ? 'bg-black/5' : 'bg-white/5'} border border-transparent focus:border-brand-purple outline-none transition-all`} placeholder="john@example.com" />
                                </div>
                            </div>
                            <CustomSelect
                                label="Project Interest"
                                options={interests}
                                value={interest}
                                onChange={setInterest}
                            />
                            <div className="space-y-2">
                                <label className={`text-xs font-bold uppercase tracking-widest ${isLight ? 'text-black/60' : 'text-white/60'}`}>Message</label>
                                <textarea rows={4} className={`w-full px-6 py-4 rounded-2xl ${isLight ? 'bg-black/5' : 'bg-white/5'} border border-transparent focus:border-brand-purple outline-none transition-all resize-none`} placeholder="Tell us about your project..."></textarea>
                            </div>
                            <button className={`w-full py-5 ${isLight ? 'bg-black text-white' : 'bg-white text-black'} font-bold rounded-2xl hover:bg-brand-purple hover:text-white transition-all flex items-center justify-center gap-3 group shadow-xl shadow-brand-purple/10`}>
                                Send Message
                                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>

            {/* Background glow */}
            <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-brand-purple/5 blur-[160px] rounded-full pointer-events-none" />
        </section>
    );
};

export default Contact;
