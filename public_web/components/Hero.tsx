"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Bell } from 'lucide-react';
import InteractiveGlowButton from './InteractiveGlowButton';
import { COMPANY_NAME } from '@/constants/company';


const FeatureCardLeft = () => (
  <motion.div
    initial={{ opacity: 0, x: -50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
    className="relative w-full max-w-sm p-6 glass rounded-[32px] overflow-hidden"
  >
    <div className="absolute -top-20 -left-20 w-40 h-40 bg-brand-orange/20 blur-3xl rounded-full" />

    <div className="flex justify-between items-start mb-8">
      <div className="text-sm font-medium text-white/80">Active Projects</div>
      <div className="w-8 h-8 rounded-full bg-brand-orange/20 flex items-center justify-center text-brand-orange">
        <Bell size={14} />
      </div>
    </div>

    <div className="p-4 bg-white/5 rounded-2xl border border-white/5 mb-4">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center text-white font-bold">
          NX
        </div>
        <div>
          <div className="text-sm font-bold text-white">E-commerce Platform</div>
          <div className="text-[10px] text-white/40">Custom Development • In Progress</div>
        </div>
      </div>
      <div className="flex gap-2">
        <button className="flex-1 py-3 bg-gradient-to-r from-brand-orange/80 to-brand-orange text-white text-xs font-bold rounded-xl shadow-lg shadow-brand-orange/20">
          View Progress
        </button>
      </div>
    </div>
  </motion.div>
);

const FeatureCardRight = () => (
  <motion.div
    initial={{ opacity: 0, x: 50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
    className="relative w-full max-w-sm p-6 glass rounded-[32px] overflow-hidden"
  >
    <div className="absolute -top-20 -right-20 w-40 h-40 bg-brand-purple/20 blur-3xl rounded-full" />

    <div className="mb-6 p-4 glass rounded-[20px] border-white/5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-brand-purple/20 flex items-center justify-center">
            <Sparkles size={16} className="text-brand-purple" />
          </div>
          <div>
            <div className="text-xs text-white font-bold">AI Solution</div>
            <div className="text-[10px] text-white/40">FinTech Integration</div>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-white/5">
        <div className="p-3 bg-gradient-to-r from-brand-purple/20 to-brand-purple/40 rounded-xl border border-brand-purple/20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="text-[10px] text-white font-medium">Processing Data...</div>
          </div>
          <div className="w-2 h-2 rounded-full bg-brand-purple animate-pulse" />
        </div>
      </div>
    </div>

    <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
      <div className="flex justify-between items-center text-[10px] mb-3">
        <span className="text-white/60">Success Rate</span>
        <span className="text-brand-purple font-bold">99.9%</span>
      </div>
      <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "99.9%" }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="h-full bg-brand-purple"
        />
      </div>
    </div>
  </motion.div>
);

export default function Hero() {
  return (
    <section id="home" data-theme="dark" className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#020205] text-white py-32">

      {/* --- BACKGROUND DECORATIONS --- */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand-purple/20 blur-[120px] rounded-full animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-brand-orange/15 blur-[120px] rounded-full animate-pulse" style={{ animationDuration: '10s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-[#a855f7]/5 blur-[150px] rounded-full" />

        {/* Mesh Gradient Overlay */}
        <div className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, rgba(168, 85, 247, 0.1) 0%, transparent 50%),
                             radial-gradient(circle at 0% 0%, rgba(249, 115, 22, 0.05) 0%, transparent 40%),
                             radial-gradient(circle at 100% 100%, rgba(168, 85, 247, 0.05) 0%, transparent 40%)`
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 flex flex-col items-center">
        {/* BADGE */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-[10px] font-bold text-white mb-8 tracking-[0.2em] uppercase"
        >
          <div className="w-2 h-2 rounded-full bg-brand-purple animate-pulse" />
          The Next Era of Software
        </motion.div>

        {/* HERO HEADING */}
        <div className="text-center max-w-5xl mb-12">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-6xl md:text-9xl font-extrabold tracking-tighter leading-[0.85] mb-6"
          >
            {COMPANY_NAME.toUpperCase()} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
              SOFTWARE
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white/50 text-base md:text-xl max-w-2xl mx-auto font-medium"
          >
            Crafting premium digital experiences. From high-end websites to complex custom software, we build the tools that define your brand&apos;s future.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-24"
        >
          <InteractiveGlowButton />
        </motion.div>

        {/* BOTTOM FEATURE CARDS */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-start justify-items-center">
          <FeatureCardLeft />
          <FeatureCardRight />
        </div>
      </div>
    </section>
  );
}
