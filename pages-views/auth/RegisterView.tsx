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
import { ShieldAlert, Eye, EyeOff, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { COMPANY_NAME } from '@/constants/company';

const registerSchema = z.object({
    fullName: z.string().min(2, 'Full name is required'),
    email: z.string().min(1, 'Email is required').email('Invalid email address'),
    phone: z.string().min(6, 'Valid phone number is required'),
    companyName: z.string().optional(),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string(),
    acceptTerms: z.boolean().refine(val => val === true, {
        message: 'You must accept the terms and conditions'
    })
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export const RegisterView: React.FC = () => {
    const { login } = useAuth(); // We'll just auto-login with dev mode
    const router = useRouter();
    const [registerError, setRegisterError] = useState<string | null>(null);
    const [isSubmittingForm, setIsSubmittingForm] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const { register, handleSubmit, watch, formState: { errors } } = useForm<RegisterFormValues>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            fullName: '',
            email: '',
            phone: '',
            companyName: '',
            password: '',
            confirmPassword: '',
            acceptTerms: false
        }
    });

    const passwordValue = watch('password');
    
    // Password strength logic (simple)
    const calculateStrength = (pass: string) => {
        let score = 0;
        if (pass.length > 7) score += 1;
        if (/[A-Z]/.test(pass)) score += 1;
        if (/[0-9]/.test(pass)) score += 1;
        if (/[^A-Za-z0-9]/.test(pass)) score += 1;
        return score; // 0 to 4
    };
    const strengthScore = calculateStrength(passwordValue || '');

    const onSubmit = async (data: RegisterFormValues) => {
        setIsSubmittingForm(true);
        setRegisterError(null);

        try {
            // Development Mode Simulation
            // We just treat it as successful and log them in
            const success = await login(data.email);
            if (success) {
                router.push('/client/dashboard');
            } else {
                setRegisterError('Registration failed. Please try again.');
            }
        } catch (err) {
            setRegisterError('An error occurred. Please try again.');
        } finally {
            setIsSubmittingForm(false);
        }
    };

    return (
        <Card className="p-8 border border-white/10" glowVariant="purple">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-black text-white light:text-black">Create Account</h2>
                <p className="text-sm text-white/50 light:text-black/50 mt-1">Join {COMPANY_NAME} and access your digital workspace.</p>
            </div>

            {registerError && (
                <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3 text-red-400 text-xs">
                    <ShieldAlert size={16} className="shrink-0" />
                    <span>{registerError}</span>
                </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <Input
                        label="Full Name"
                        placeholder="John Doe"
                        error={errors.fullName?.message}
                        {...register('fullName')}
                    />
                    <Input
                        label="Email Address"
                        type="email"
                        placeholder="you@company.com"
                        error={errors.email?.message}
                        {...register('email')}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <Input
                        label="Phone Number"
                        placeholder="+1 (555) 000-0000"
                        error={errors.phone?.message}
                        {...register('phone')}
                    />
                    <Input
                        label="Company Name (Optional)"
                        placeholder="Acme Corp"
                        error={errors.companyName?.message}
                        {...register('companyName')}
                    />
                </div>

                <div className="space-y-2">
                    <Input
                        label="Password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        error={errors.password?.message}
                        {...register('password')}
                        endIcon={
                            <button 
                                type="button" 
                                onClick={() => setShowPassword(!showPassword)}
                                className="hover:text-white light:hover:text-black transition-colors"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        }
                    />
                    
                    {/* Password Strength Indicator */}
                    {passwordValue && (
                        <div className="pt-2">
                            <div className="flex gap-1 mb-1">
                                {[1, 2, 3, 4].map((level) => (
                                    <div 
                                        key={level} 
                                        className={`h-1 flex-1 rounded-full transition-colors ${
                                            strengthScore >= level 
                                                ? (strengthScore <= 2 ? 'bg-brand-orange' : 'bg-brand-purple')
                                                : 'bg-white/10 light:bg-black/10'
                                        }`}
                                    />
                                ))}
                            </div>
                            <p className="text-[10px] text-white/50 light:text-black/50 uppercase tracking-wider font-bold">
                                {strengthScore === 0 ? 'Weak' : strengthScore <= 2 ? 'Fair' : strengthScore === 3 ? 'Good' : 'Strong'} Password
                            </p>
                        </div>
                    )}
                </div>

                <Input
                    label="Confirm Password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    error={errors.confirmPassword?.message}
                    {...register('confirmPassword')}
                />

                <div className="pt-2">
                    <label className="flex items-start gap-3 cursor-pointer group">
                        <div className="relative flex items-center justify-center w-5 h-5 mt-0.5 rounded border border-white/20 bg-white/[0.02] light:border-black/20 light:bg-black/[0.02] group-hover:border-brand-purple transition-colors shrink-0">
                            <input
                                type="checkbox"
                                className="absolute opacity-0 w-full h-full cursor-pointer peer"
                                {...register('acceptTerms')}
                            />
                            <div className="hidden peer-checked:block text-brand-purple">
                                <Check size={14} strokeWidth={3} />
                            </div>
                        </div>
                        <span className="text-xs text-white/70 light:text-black/70 font-medium select-none group-hover:text-white light:group-hover:text-black transition-colors">
                            I agree to the <Link href="/terms" className="text-brand-purple hover:underline">Terms & Conditions</Link> and <Link href="/privacy" className="text-brand-purple hover:underline">Privacy Policy</Link>.
                        </span>
                    </label>
                    {errors.acceptTerms && (
                        <p className="text-xs text-red-500 font-medium mt-1 ml-8">
                            {errors.acceptTerms.message}
                        </p>
                    )}
                </div>

                <Button
                    type="submit"
                    className="w-full py-4.5 mt-2"
                    isLoading={isSubmittingForm}
                >
                    Create Account
                </Button>

                <div className="text-center pt-4">
                    <p className="text-xs text-white/50 light:text-black/50">
                        Already have an account?{' '}
                        <Link href="/client/login" className="font-bold text-brand-purple hover:underline">
                            Log In
                        </Link>
                    </p>
                </div>
            </form>
        </Card>
    );
};
