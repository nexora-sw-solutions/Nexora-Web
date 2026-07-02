"use client";

import React from 'react';
import { Sidebar } from '@/components/navigation/Sidebar';
import { TopNav } from '@/components/navigation/TopNav';

export const ClientLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="flex min-h-screen bg-[#020205] text-white selection:bg-brand-purple/30 selection:text-white light:bg-[#f8f9fc] light:text-black">
            {/* Sidebar Shell */}
            <Sidebar type="client" />

            {/* Master Page Wrapper */}
            <div className="flex-1 flex flex-col min-w-0 min-h-screen relative">
                {/* Topbar Navigation */}
                <TopNav />

                {/* Content Shell (Offset on mobile for fixed hamburger header) */}
                <main className="flex-1 p-6 overflow-y-auto pt-24 lg:pt-6">
                    <div className="max-w-7xl mx-auto space-y-6">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};
