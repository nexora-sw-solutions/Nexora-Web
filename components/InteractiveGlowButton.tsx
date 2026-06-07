"use client";

import React, { useState, useRef } from 'react';
import { Sparkles } from 'lucide-react';

const InteractiveGlowButton = () => {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);
    const containerRef = useRef<HTMLAnchorElement>(null);

    const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
        if (!containerRef.current) return;

        const rect = containerRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        setMousePos({ x, y });
    };

    return (
        <a
            ref={containerRef}
            href="#contact"
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setOpacity(1)}
            onMouseLeave={() => setOpacity(0)}
            className="group relative inline-flex items-center gap-3 px-8 py-4 glass-gradient-border text-white font-bold rounded-full transition-all hover:scale-105 active:scale-95 shadow-2xl overflow-hidden"
        >
            {/* Dynamic Brand Glow - Purple & Orange Mixed */}
            <div
                className="absolute inset-0 pointer-events-none z-0 transition-opacity duration-500"
                style={{
                    opacity: opacity * 0.6,
                    background: `radial-gradient(circle 120px at ${mousePos.x}px ${mousePos.y}px, 
                        rgba(168, 85, 247, 0.3) 0%, 
                        rgba(249, 115, 22, 0.2) 50%, 
                        transparent 100%)`
                }}
            />

            {/* Surface Shine Highlight */}
            <div
                className="absolute inset-0 pointer-events-none transition-opacity duration-500 z-0"
                style={{
                    opacity: opacity * 0.4,
                    background: `radial-gradient(circle 80px at ${mousePos.x}px ${mousePos.y}px, rgba(255, 255, 255, 0.15), transparent 100%)`
                }}
            />

            <span className="relative z-10 text-[13px] uppercase tracking-[0.2em]">Start Your Project</span>
            <div className="relative z-10 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-brand-purple group-hover:text-white transition-all duration-300">
                <Sparkles size={14} className="group-hover:rotate-12 transition-transform" />
            </div>
        </a>
    );
};

export default InteractiveGlowButton;

