"use client";

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Solutions from '@/components/Solutions';
import Process from '@/components/Process';
import About from '@/components/About';
import WhyChooseUs from '@/components/WhyChooseUs';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';


export default function Home() {


  return (
    <main className="relative">
      <Navbar />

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

      <Footer />
    </main>
  );
}