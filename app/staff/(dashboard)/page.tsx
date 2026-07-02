"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function StaffIndexPage() {
    const router = useRouter();

    useEffect(() => {
        router.replace('/staff/dashboard');
    }, [router]);

    return (
        <div className="h-48 flex items-center justify-center text-xs font-bold uppercase tracking-widest text-white/30">
            Redirecting...
        </div>
    );
}
