"use client";

import React, { useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { ClientLayout } from '@/layouts/ClientLayout';

export default function ClientRouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login');
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#020205] flex items-center justify-center text-white font-bold uppercase tracking-widest text-xs">
        <span className="animate-pulse">Loading Portal...</span>
      </div>
    );
  }

  if (!user) {
    return null; // redirecting in useEffect
  }

  // Access check: block non-authenticated users, but allow staff to view Client Portal for admin purposes.
  // Note: Staff roles ('admin', 'pm', 'developer') are permitted.
  const isClient = user.role === 'client';
  const isStaff = ['admin', 'pm', 'developer'].includes(user.role);
  
  if (!isClient && !isStaff) {
    return (
      <div className="min-h-screen bg-[#020205] flex flex-col items-center justify-center text-white p-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-500 mb-6">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h1 className="text-3xl font-black mb-4">Access Denied</h1>
        <p className="text-white/50 text-sm max-w-md mb-8 leading-relaxed">
          You do not have authorization to access the Client Portal.
        </p>
        <button
          onClick={() => router.push('/staff/dashboard')}
          className="px-6 py-3 bg-white text-black hover:bg-white/90 rounded-full text-xs font-bold uppercase tracking-wider transition-all"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  return <ClientLayout>{children}</ClientLayout>;
}
