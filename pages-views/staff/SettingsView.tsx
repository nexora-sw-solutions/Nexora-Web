"use client";

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useTheme, Theme } from '@/context/ThemeContext';
import { Card } from '@/components/shared/Card';
import { Input } from '@/components/shared/Input';
import { Button } from '@/components/shared/Button';
import { 
    User, Settings as SettingsIcon, Palette, Shield, 
    Check, Sparkles, Sun, Moon, Lock
} from 'lucide-react';
import { COMPANY_NAME } from '@/constants/company';

export const SettingsView: React.FC = () => {
    const { user } = useAuth();
    const { theme, setTheme } = useTheme();
    const [isSaving, setIsSaving] = useState(false);
    const [saveSuccess, setSaveSuccess] = useState(false);

    const [profileData, setProfileData] = useState({
        name: user?.name || 'Sarah Jenkins',
        email: user?.email || 'pm@nexora.com',
        title: user?.title || 'Senior Project Manager'
    });

    const [securityOptions, setSecurityOptions] = useState({
        mfa: true,
        stagingAutogen: true,
        slackSync: true,
        auditLogs: false
    });

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        // Simulate API latency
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
                <h1 className="text-3xl font-black text-white light:text-black tracking-tight">System Settings</h1>
                <p className="text-sm text-white/50 light:text-black/50 mt-1">Configure your staff profile, system preferences, and security triggers.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                <div className="lg:col-span-2 space-y-6">
                    {/* Staff Profile Form */}
                    <Card className="p-6" glowVariant="purple">
                        <h3 className="text-lg font-bold text-white light:text-black mb-6 flex items-center gap-2.5">
                            <User size={18} className="text-brand-purple" />
                            Operations Profile
                        </h3>

                        <form onSubmit={handleSave} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Input
                                    label="Specialist Full Name"
                                    value={profileData.name}
                                    onChange={(e) => setProfileData(prev => ({ ...prev, name: e.target.value }))}
                                />
                                <Input
                                    label="Email Address"
                                    type="email"
                                    value={profileData.email}
                                    disabled
                                    title="Email updates require administrative token validation"
                                />
                            </div>

                            <Input
                                label="Specialist Position / Title"
                                value={profileData.title}
                                onChange={(e) => setProfileData(prev => ({ ...prev, title: e.target.value }))}
                            />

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

                    {/* Operational Security Preferences */}
                    <Card className="p-6">
                        <h3 className="text-lg font-bold text-white light:text-black mb-6 flex items-center gap-2.5">
                            <Lock size={18} className="text-brand-orange" />
                            Security Operations
                        </h3>

                        <div className="space-y-4 text-left">
                            {[
                                { key: 'mfa', label: 'Require MFA on Code Deployment', desc: 'Verify push requests via secure mobile token auth.' },
                                { key: 'stagingAutogen', label: 'Staging Auto-build', desc: 'Deploy a temporary preview node on every branch push.' },
                                { key: 'slackSync', label: 'Slack Notifications Integration', desc: 'Sync build warnings and tickets directly to operations channels.' }
                            ].map((item) => (
                                <label 
                                    key={item.key}
                                    className="flex items-start gap-4 p-3 hover:bg-white/[0.01] rounded-2xl cursor-pointer light:hover:bg-black/[0.01]"
                                >
                                    <input
                                        type="checkbox"
                                        checked={securityOptions[item.key as keyof typeof securityOptions]}
                                        onChange={(e) => setSecurityOptions(prev => ({ ...prev, [item.key]: e.target.checked }))}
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
                </div>

                {/* Theme toggle & Side guide */}
                <div className="space-y-6">
                    {/* Theme selector */}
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
            </div>
        </div>
    );
};
