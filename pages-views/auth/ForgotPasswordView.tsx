"use client";

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Input } from '@/components/shared/Input';
import { Button } from '@/components/shared/Button';
import { Card } from '@/components/shared/Card';
import Link from 'next/link';
import { Mail, CheckCircle2, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const forgotSchema = z.object({
    email: z.string().min(1, 'Email is required').email('Invalid email address')
});

type ForgotFormValues = z.infer<typeof forgotSchema>;

export const ForgotPasswordView: React.FC = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submittedEmail, setSubmittedEmail] = useState('');

    const { register, handleSubmit, formState: { errors } } = useForm<ForgotFormValues>({
        resolver: zodResolver(forgotSchema)
    });

    const onSubmit = async (data: ForgotFormValues) => {
        setIsSubmitting(true);
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setSubmittedEmail(data.email);
        setIsSubmitting(false);
        setIsSubmitted(true);
    };

    const maskEmail = (email: string) => {
        const parts = email.split('@');
        if (parts.length !== 2) return email;
        const [local, domain] = parts;
        if (local.length <= 2) return email;
        return `${local.substring(0, 2)}${'*'.repeat(local.length - 2)}@${domain}`;
    };

    if (isSubmitted) {
        return (
            <Card className="p-8 border border-white/10 text-center" glowVariant="orange">
                <div className="w-16 h-16 rounded-full bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center text-brand-orange mx-auto mb-6">
                    <CheckCircle2 size={28} />
                </div>
                
                <h2 className="text-2xl font-black text-white light:text-black">Recovery Sent</h2>
                <p className="text-sm text-white/50 light:text-black/50 mt-3 leading-relaxed">
                    We have dispatched a secure password recovery link to <strong className="text-white light:text-black">{maskEmail(submittedEmail)}</strong>. Please check your inbox.
                </p>

                <div className="mt-8 space-y-4">
                    {/* Demo reset password button */}
                    <Link
                        href="/client/reset-password"
                        className="block w-full py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-full text-xs font-bold uppercase tracking-wider transition-all light:bg-black/5 light:border-black/5 light:text-black"
                    >
                        Demo: Go to Reset Password Screen
                    </Link>

                    <Link
                        href="/client/login"
                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-purple hover:underline"
                    >
                        <ArrowLeft size={12} />
                        Back to Login
                    </Link>
                </div>
            </Card>
        );
    }

    return (
        <Card className="p-8 border border-white/10" glowVariant="orange">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-black text-white light:text-black">Recover Password</h2>
                <p className="text-sm text-white/50 light:text-black/50 mt-2">Enter your registered email address to receive password recovery instructions.</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                    <Input
                        label="Email Address"
                        type="email"
                        placeholder="Enter your registered email"
                        error={errors.email?.message}
                        {...register('email')}
                    />
                    <p className="text-[10px] text-white/40 light:text-black/40 mt-1.5 font-medium ml-1">
                        Make sure this is the email linked to your account
                    </p>
                </div>

                <Button
                    type="submit"
                    className="w-full py-4.5"
                    isLoading={isSubmitting}
                >
                    Request Recovery Link
                </Button>
            </form>

            <div className="mt-6 text-center">
                <Link
                    href="/client/login"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/40 hover:text-white transition-colors light:text-black/40 light:hover:text-black"
                >
                    <ArrowLeft size={12} />
                    Return to Login
                </Link>
            </div>
        </Card>
    );
};
