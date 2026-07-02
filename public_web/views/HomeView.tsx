"use client";

import React from 'react';
import Hero from '@/public_web/components/Hero';
import Services from '@/public_web/components/Services';
import Solutions from '@/public_web/components/Solutions';
import Process from '@/public_web/components/Process';
import About from '@/public_web/components/About';
import WhyChooseUs from '@/public_web/components/WhyChooseUs';
import FAQ from '@/public_web/components/FAQ';
import Contact from '@/public_web/components/Contact';

export const HomeView = () => {
  return (
    <main className="relative">
      {/* Hero: Always Dark in Hybrid, else follows global */}
      <Hero />

      {/* Services: Light in Hybrid, else follows global */}
      <Services isLight={true} />

      {/* Solutions: Dark in Hybrid, else follows global */}
      <Solutions />

      {/* Process: Light in Hybrid, else follows global */}
      <Process isLight={true} />

      {/* About: Dark in Hybrid, else follows global */}
      <About />

      {/* Why Nexora: Light in Hybrid */}
      <WhyChooseUs />

      {/* FAQ: Dark in Hybrid */}
      <FAQ />

      {/* Contact: Light (Default) */}
      <Contact isLight={true} />
    </main>
  );
};
