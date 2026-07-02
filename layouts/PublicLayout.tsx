"use client";

import React from 'react';
import Navbar from '@/public_web/components/Navbar';
import Footer from '@/public_web/components/Footer';

export const PublicLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="relative min-h-screen bg-[#020205] text-white overflow-hidden flex flex-col">
            <Navbar />
            <div className="flex-grow">
                {children}
            </div>
            <Footer />
        </div>
    );
};
