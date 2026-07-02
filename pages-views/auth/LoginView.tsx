"use client";

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/shared/Input';
import { Button } from '@/components/shared/Button';
import { Card } from '@/components/shared/Card';
import Link from 'next/link';
import { KeyRound, Mail, ShieldAlert, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const loginSchema = z.object({
    email: z.string().min(1, 'Email is required').email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    rememberMe: z.boolean().optional()
});

type LoginFormValues = z.infer<typeof loginSchema>;

export const LoginView: React.FC = () => {
    const { login } = useAuth();
    const router = useRouter();
    const [loginError, setLoginError] = useState<string | null>(null);
    const [isSubmittingForm, setIsSubmittingForm] = useState(false);

    const { register, handleSubmit, formState: { errors }, setValue } = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: '',
            password: '',
            rememberMe: false
        }
    });

    const onSubmit = async (data: LoginFormValues) => {
        setIsSubmittingForm(true);
        setLoginError(null);

        try {
            const success = await login(data.email);
            if (success) {
                // Determine redirect path based on email role mapping
                const emailLower = data.email.toLowerCase();
                if (emailLower === 'client@nexora.com') {
                    router.push('/client/dashboard');
                } else if (['admin@nexora.com', 'pm@nexora.com', 'dev@nexora.com'].includes(emailLower)) {
                    router.push('/staff/dashboard');
                } else {
                    // Fallback client redirect
                    router.push('/client/dashboard');
                }
            } else {
                setLoginError('Invalid credentials. Please try again.');
            }
        } catch (err) {
            setLoginError('An error occurred during login. Please try again.');
        } finally {
            setIsSubmittingForm(false);
        }
    };

    const handleQuickLogin = (email: string) => {
        setValue('email', email);
        setValue('password', 'password123');
        handleSubmit(onSubmit)();
    };

    return (
        <Card className="p-8 border border-white/10" glowVariant="purple">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-black text-white light:text-black">Welcome Back</h2>
                <p className="text-sm text-white/50 light:text-black/50 mt-1">Sign in to access your digital workspace.</p>
            </div>

            {loginError && (
                <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3 text-red-400 text-xs">
                    <ShieldAlert size={16} className="shrink-0" />
                    <span>{loginError}</span>
                </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="relative">
                    <Input
                        label="Email Address"
                        type="email"
                        placeholder="you@company.com"
                        error={errors.email?.message}
                        {...register('email')}
                    />
                </div>

                <div>
                    <Input
                        label="Password"
                        type="password"
                        placeholder="••••••••"
                        error={errors.password?.message}
                        {...register('password')}
                    />
                </div>

                <div className="flex items-center justify-between mt-2">
                    <label className="flex items-center gap-2 cursor-pointer group">
                        <div className="relative flex items-center justify-center w-5 h-5 rounded border border-white/20 bg-white/[0.02] light:border-black/20 light:bg-black/[0.02] group-hover:border-brand-purple transition-colors">
                            <input
                                type="checkbox"
                                className="absolute opacity-0 w-full h-full cursor-pointer peer"
                                {...register('rememberMe')}
                            />
                            <div className="hidden peer-checked:block text-brand-purple">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="20 6 9 17 4 12"></polyline>
                                </svg>
                            </div>
                        </div>
                        <span className="text-xs text-white/70 light:text-black/70 font-medium select-none group-hover:text-white light:group-hover:text-black transition-colors">
                            Remember me
                        </span>
                    </label>

                    <Link
                        href="/client/forgot-password"
                        className="text-xs font-bold uppercase tracking-wider text-brand-purple hover:underline"
                    >
                        Forgot Password?
                    </Link>
                </div>

                <Button
                    type="submit"
                    className="w-full py-4.5"
                    isLoading={isSubmittingForm}
                >
                    Authenticate
                </Button>

                <div className="text-center pt-2">
                    <p className="text-xs text-white/50 light:text-black/50">
                        Protected by enterprise-grade security
                    </p>
                </div>
            </form>

            {/* Quick Demo Logins */}
            <div className="mt-8 border-t border-white/10 light:border-black/5 pt-6">
                <div className="flex items-center gap-2 mb-4 justify-center">
                    <Sparkles size={14} className="text-brand-orange" />
                    <p className="text-[10px] font-black uppercase tracking-widest text-white/40 light:text-black/40">Quick Demo Accounts</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    {[
                        { label: 'Client Profile', email: 'client@nexora.com', desc: 'Acme Corp Portal' },
                        { label: 'Super Admin', email: 'admin@nexora.com', desc: 'Platform Owner' },
                        { label: 'Project Manager', email: 'pm@nexora.com', desc: 'Sarah Jenkins' },
                        { label: 'Developer', email: 'dev@nexora.com', desc: 'Alex Rivera' }
                    ].map((account) => (
                        <button
                            key={account.email}
                            type="button"
                            onClick={() => handleQuickLogin(account.email)}
                            className="p-3 bg-white/[0.01] border border-white/5 hover:border-brand-purple/40 hover:bg-white/[0.03] rounded-2xl text-left transition-all group light:bg-black/[0.01] light:border-black/5 light:hover:border-brand-purple/40"
                        >
                            <p className="text-[10px] font-black text-white light:text-black uppercase group-hover:text-brand-purple transition-colors">{account.label}</p>
                            <p className="text-[9px] text-white/30 light:text-black/30 mt-0.5 truncate">{account.desc}</p>
                        </button>
                    ))}
                </div>
            </div>
        </Card>
    );
};
