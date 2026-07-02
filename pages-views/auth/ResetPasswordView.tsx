"use client";

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Input } from '@/components/shared/Input';
import { Button } from '@/components/shared/Button';
import { Card } from '@/components/shared/Card';
import { useRouter } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';

const resetSchema = z.object({
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string().min(1, 'Please confirm your password')
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"]
});

type ResetFormValues = z.infer<typeof resetSchema>;

export const ResetPasswordView: React.FC = () => {
    const router = useRouter();
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { register, handleSubmit, formState: { errors } } = useForm<ResetFormValues>({
        resolver: zodResolver(resetSchema)
    });

    const onSubmit = async (data: ResetFormValues) => {
        setIsSubmitting(true);
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setIsSubmitting(false);
        setIsSubmitted(true);
    };

    if (isSubmitted) {
        return (
            <Card className="p-8 border border-white/10 text-center" glowVariant="magenta">
                <div className="w-16 h-16 rounded-full bg-[#d946ef]/10 border border-[#d946ef]/20 flex items-center justify-center text-[#d946ef] mx-auto mb-6">
                    <CheckCircle2 size={28} />
                </div>
                
                <h2 className="text-2xl font-black text-white light:text-black">Password Updated</h2>
                <p className="text-sm text-white/50 light:text-black/50 mt-3 leading-relaxed">
                    Your password has been successfully updated. You may now sign in using your new credentials.
                </p>

                <div className="mt-8">
                    <button
                        onClick={() => router.push('/login')}
                        className="w-full py-4.5 bg-white text-black hover:bg-white/90 font-bold rounded-full text-xs font-bold uppercase tracking-wider transition-all"
                    >
                        Sign In Now
                    </button>
                </div>
            </Card>
        );
    }

    return (
        <Card className="p-8 border border-white/10" glowVariant="magenta">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-black text-white light:text-black">Reset Password</h2>
                <p className="text-sm text-white/50 light:text-black/50 mt-1">Establish a strong, unique password for your account.</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <Input
                    label="New Password"
                    type="password"
                    placeholder="••••••••"
                    error={errors.password?.message}
                    {...register('password')}
                />

                <Input
                    label="Confirm New Password"
                    type="password"
                    placeholder="••••••••"
                    error={errors.confirmPassword?.message}
                    {...register('confirmPassword')}
                />

                <Button
                    type="submit"
                    className="w-full py-4.5"
                    isLoading={isSubmitting}
                >
                    Update Password
                </Button>
            </form>
        </Card>
    );
};
