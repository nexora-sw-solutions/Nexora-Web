import React from 'react';
import { FileSignature, ShieldCheck } from 'lucide-react';
import { COMPANY_NAME } from '@/constants/company';

export const VaultSecurityFooter: React.FC = () => {
    return (
        <div className="mt-8 pt-6 border-t border-white/10 light:border-black/5">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 px-1">
                <div className="flex items-center gap-3 shrink-0">
                    <div className="p-2 rounded-xl bg-brand-orange/10 border border-brand-orange/20">
                        <FileSignature size={16} className="text-brand-orange" />
                    </div>
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-brand-orange">Vault Security</p>
                        <p className="text-[10px] text-white/30 light:text-black/30 mt-0.5">End-to-end encrypted</p>
                    </div>
                </div>

                <div className="h-px w-full sm:h-6 sm:w-px bg-white/10 light:bg-black/5" />

                <p className="text-xs text-white/50 light:text-black/50 leading-relaxed flex-1">
                    All files deposited into the <span className="font-bold text-white/70 light:text-black/70">{COMPANY_NAME} Vault</span> are encrypted at rest.
                    Signed contracts and statements of work carry cryptographic timestamps for audit hygiene.
                </p>

                <div className="flex items-center gap-1.5 shrink-0 text-emerald-400">
                    <ShieldCheck size={14} />
                    <span className="text-[10px] font-black uppercase tracking-wider">AES-256 Encrypted</span>
                </div>
            </div>
        </div>
    );
};
