"use client";

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useTheme, Theme } from '@/context/ThemeContext';
import { Card } from '@/components/shared/Card';
import { Input } from '@/components/shared/Input';
import { Button } from '@/components/shared/Button';
import { 
    User, Bell, Palette, Shield, 
    Check, Sparkles, Sun, Moon
} from 'lucide-react';
import { motion } from 'framer-motion';
import { COMPANY_NAME } from '@/constants/company';

export const SettingsView: React.FC = () => {
    const { user } = useAuth();
    const { theme, setTheme } = useTheme();
    const [isSaving, setIsSaving] = useState(false);
    const [saveSuccess, setSaveSuccess] = useState(false);

    // Simulated states
    const [profileData, setProfileData] = useState({
        name: user?.name || 'Alex Mercer',
        email: user?.email || 'client@nexora.com',
        company: user?.company || 'Acme Corporation',
        title: user?.title || 'Product Director'
    });

    const [notifications, setNotifications] = useState({
        milestones: true,
        documents: true,
        tickets: true,
        marketing: false
    });

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        // Future: await settingsService.updateProfile(profileData);
        await new Promise(resolve => setTimeout(resolve, 800));
        setIsSaving(false);
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
    };

    const themeOptions: { value: Theme; label: string; icon: React.ReactNode; desc: string }[] = [
        { 
            value: 'light', 
            label: 'Light Theme', 
            icon: <Sun className="text-amber-500" size={18} />, 
            desc: 'Crisp high-contrast borders' 
        },
        { 
            value: 'dark', 
            label: 'Dark Theme', 
            icon: <Moon className="text-indigo-400" size={18} />, 
            desc: 'Familiar midnight workspace' 
        },
        { 
            value: 'hybrid', 
            label: `${COMPANY_NAME} Hybrid`, 
            icon: <Sparkles className="text-brand-orange" size={18} />, 
            desc: 'Signature neon glow aesthetics' 
        }
    ];

    return (
        <div className="space-y-6 text-left">
            <div>
                <h1 className="text-3xl font-black text-white light:text-black tracking-tight">Portal Settings</h1>
                <p className="text-sm text-white/50 light:text-black/50 mt-1">Manage your account profile, notifications, and theme settings.</p>
            </div>

            {/* Main settings content – full width stack */}
            <div className="space-y-6">
                {/* Account Profile Form */}
                <Card className="p-6" glowVariant="purple">
                    <h3 className="text-lg font-bold text-white light:text-black mb-6 flex items-center gap-2.5">
                        <User size={18} className="text-brand-purple" />
                        Profile Details
                    </h3>

                    <form onSubmit={handleSave} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <Input
                                label="Full Name"
                                value={profileData.name}
                                onChange={(e) => setProfileData(prev => ({ ...prev, name: e.target.value }))}
                            />
                            <Input
                                label="Email Address"
                                type="email"
                                value={profileData.email}
                                disabled
                                title="Email changes require security validation"
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <Input
                                label="Company"
                                value={profileData.company}
                                disabled
                            />
                            <Input
                                label="Title / Position"
                                value={profileData.title}
                                onChange={(e) => setProfileData(prev => ({ ...prev, title: e.target.value }))}
                            />
                        </div>

                        <div className="flex justify-between items-center pt-4 border-t border-white/10 light:border-black/5">
                            {saveSuccess ? (
                                <span className="text-emerald-400 text-xs font-bold flex items-center gap-1.5">
                                    <Check size={14} />
                                    Profile changes saved.
                                </span>
                            ) : <div />}
                            <Button type="submit" isLoading={isSaving}>
                                Save Profile
                            </Button>
                        </div>
                    </form>
                </Card>

                {/* Two-column row: Notifications + Theme Selector */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Email Notifications */}
                    <Card className="p-6">
                        <h3 className="text-lg font-bold text-white light:text-black mb-6 flex items-center gap-2.5">
                            <Bell size={18} className="text-brand-orange" />
                            Email Notifications
                        </h3>

                        <div className="space-y-4 text-left">
                            {[
                                { key: 'milestones', label: 'Milestone Releases', desc: 'Alert me when project milestones are marked completed.' },
                                { key: 'documents', label: 'Document Deposits', desc: 'Alert me when new contracts or specs are uploaded.' },
                                { key: 'tickets', label: 'Support Resolutions', desc: 'Alert me when my support tickets receive updates.' }
                            ].map((item) => (
                                <label 
                                    key={item.key}
                                    className="flex items-start gap-4 p-3 hover:bg-white/[0.01] rounded-2xl cursor-pointer light:hover:bg-black/[0.01]"
                                >
                                    <input
                                        type="checkbox"
                                        checked={notifications[item.key as keyof typeof notifications]}
                                        onChange={(e) => setNotifications(prev => ({ ...prev, [item.key]: e.target.checked }))}
                                        className="w-4.5 h-4.5 rounded bg-white/5 border border-white/10 text-brand-purple focus:ring-brand-purple/40 mt-1"
                                    />
                                    <div>
                                        <p className="text-sm font-bold text-white light:text-black">{item.label}</p>
                                        <p className="text-xs text-white/40 light:text-black/40 mt-0.5">{item.desc}</p>
                                    </div>
                                </label>
                            ))}
                        </div>
                    </Card>

                    {/* Platform Theme Selector */}
                    <Card className="p-6" glowVariant="purple">
                        <h3 className="text-base font-bold text-white light:text-black mb-6 flex items-center gap-2.5">
                            <Palette size={18} className="text-brand-purple" />
                            Platform Styling
                        </h3>

                        <div className="space-y-3">
                            {themeOptions.map((opt) => {
                                const isSelected = theme === opt.value;
                                return (
                                    <button
                                        key={opt.value}
                                        onClick={() => setTheme(opt.value)}
                                        className={`w-full p-4 border rounded-2xl flex items-center gap-4 text-left transition-all relative overflow-hidden group ${
                                            isSelected 
                                                ? 'bg-brand-purple/10 border-brand-purple text-white' 
                                                : 'border-white/10 text-white/60 hover:text-white hover:bg-white/5 light:border-black/10 light:text-black/60 light:hover:bg-black/5'
                                        }`}
                                    >
                                        <div className="p-2.5 bg-white/5 border border-white/10 rounded-xl shrink-0 light:bg-black/5 light:border-black/5">
                                            {opt.icon}
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="text-xs font-black uppercase tracking-wider">{opt.label}</p>
                                            <p className="text-[10px] text-white/40 light:text-black/40 mt-0.5 truncate">{opt.desc}</p>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </Card>
                </div>

                {/* Client Security – Full-width informational footer */}
                <Card className="p-5 text-left border border-white/10">
                    <div className="flex items-center gap-2 text-brand-orange mb-4">
                        <Shield size={16} />
                        <h3 className="text-xs font-black uppercase tracking-widest">Client Security</h3>
                    </div>
                    <p className="text-xs text-white/50 light:text-black/50 leading-relaxed">
                        Two-Factor Authentication is currently active for this workspace. Cryptographic signing requires authorized credentials.
                    </p>
                </Card>
            </div>
        </div>
    );
};
