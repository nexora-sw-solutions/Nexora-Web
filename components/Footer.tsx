"use client";

import React from 'react';
import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="bg-[#020205] text-white py-20 border-t border-white/5">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
                    <div className="col-span-1 lg:col-span-1">
                        <div className="flex items-center gap-2 mb-8">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-purple to-brand-orange flex items-center justify-center text-white font-bold shadow-lg shadow-brand-purple/20">
                                N
                            </div>
                            <span className="font-bold text-xl tracking-tight">Nexora</span>
                        </div>
                        <p className="text-white/40 text-sm leading-relaxed max-w-xs">
                            Leading the way in premium software development and digital transformation.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold mb-8 uppercase text-xs tracking-widest text-white/60">Services</h4>
                        <ul className="space-y-4 text-white/40 text-sm">
                            <li><Link href="/products/websites" className="hover:text-brand-purple transition-colors">Web Development</Link></li>
                            <li><Link href="/products/mobile-apps" className="hover:text-brand-purple transition-colors">Mobile Apps</Link></li>
                            <li><Link href="/products/custom-software" className="hover:text-brand-purple transition-colors">Custom Software</Link></li>
                            <li><Link href="/products/enterprise-solutions" className="hover:text-brand-purple transition-colors">Enterprise Solutions</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-8 uppercase text-xs tracking-widest text-white/60">Company</h4>
                        <ul className="space-y-4 text-white/40 text-sm">
                            <li><Link href="/about" className="hover:text-brand-purple transition-colors">About Us</Link></li>
                            <li><a href="/#solutions" className="hover:text-brand-purple transition-colors">Solutions</a></li>
                            <li><Link href="/blog" className="hover:text-brand-purple transition-colors">Blog</Link></li>
                            <li><Link href="/contact" className="hover:text-brand-purple transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-8 uppercase text-xs tracking-widest text-white/60">Legal</h4>
                        <ul className="space-y-4 text-white/40 text-sm">
                            <li><Link href="/privacy" className="hover:text-brand-purple transition-colors">Privacy Policy</Link></li>
                            <li><Link href="/terms" className="hover:text-brand-purple transition-colors">Terms of Service</Link></li>
                            <li><Link href="/cookies" className="hover:text-brand-purple transition-colors">Cookie Policy</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 gap-4">
                    <p className="text-white/20 text-xs">
                        © 2026 Nexora Software Solutions. All rights reserved.
                    </p>
                    <div className="flex gap-8 text-white/20 text-xs">
                        <span className="hover:text-white transition-colors cursor-pointer">Twitter</span>
                        <span className="hover:text-white transition-colors cursor-pointer">LinkedIn</span>
                        <span className="hover:text-white transition-colors cursor-pointer">Instagram</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
