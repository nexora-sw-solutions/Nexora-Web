"use client";

import React, { useState, useEffect } from 'react';
import { Card } from '@/components/shared/Card';
import { Button } from '@/components/shared/Button';
import { 
    BarChart3, TrendingUp, DollarSign, Clock, 
    Download, Sparkles, CheckCircle2, Award, ArrowUpRight, Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { dashboardService } from '@/services/dashboardService';

export const ReportsView: React.FC = () => {
    const { user } = useAuth();
    const [isExporting, setIsExporting] = useState(false);
    const [exportFormat, setExportFormat] = useState<string | null>(null);

    const [stats, setStats] = useState({
        totalEmployees: 0,
        overallDeliveryVelocity: '--',
        operationalHealthIndex: '--',
        monthlyNewProjects: [] as { month: string, val: number, height: string }[],
        phaseSpeedMetrics: [] as { name: string, speed: string, pct: number, color: string }[]
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) return;
        const fetchStats = async () => {
            const data = await dashboardService.getReportsStats(user);
            setStats(data);
            setLoading(false);
        };
        fetchStats();
    }, [user]);

    const handleExport = async (format: string) => {
        setExportFormat(format);
        setIsExporting(true);
        // Simulate chart exporting compile
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsExporting(false);
        // Success popup triggers
        alert(`${format} report generated and downloaded to your device.`);
        setExportFormat(null);
    };

    return (
        <div className="space-y-6 text-left">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-white light:text-black tracking-tight">Reports & Analytics</h1>
                    <p className="text-sm text-white/50 light:text-black/50 mt-1">Review operational performance metrics, monthly recurring revenue, and pipeline delivery velocities.</p>
                </div>
                <div className="flex gap-2">
                    <Button 
                        variant="outline" 
                        onClick={() => handleExport('PDF')}
                        disabled={isExporting}
                        className="py-2 px-4 text-xs font-bold uppercase"
                    >
                        Export PDF
                    </Button>
                    <Button 
                        onClick={() => handleExport('CSV')}
                        disabled={isExporting}
                        className="py-2 px-4 text-xs font-bold uppercase flex items-center gap-1.5"
                    >
                        <Download size={12} />
                        Export CSV
                    </Button>
                </div>
            </div>

            {loading ? (
                <div className="min-h-[300px] flex items-center justify-center text-white/50">
                    <div className="animate-pulse">Loading Analytics...</div>
                </div>
            ) : (
                <>
                    {/* Metrics cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {[
                            { label: 'Total Employees', val: stats.totalEmployees.toString(), desc: 'Active staff members', icon: <Users size={18} className="text-emerald-400" /> },
                            { label: 'Project Delivery Velocity', val: stats.overallDeliveryVelocity, desc: 'Avg phase completion speed', icon: <Clock size={18} className="text-brand-orange" /> },
                            { label: 'Operational Health Index', val: stats.operationalHealthIndex, desc: 'SLA uptime rating', icon: <Award size={18} className="text-brand-purple" /> }
                        ].map((m, idx) => (
                            <Card key={idx} className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <p className="text-xs font-bold uppercase tracking-widest text-white/40 light:text-black/40">{m.label}</p>
                                    <div className="p-2 bg-white/5 border border-white/10 rounded-xl light:bg-black/5 light:border-black/5 shrink-0">
                                        {m.icon}
                                    </div>
                                </div>
                                <p className="text-2xl font-black text-white light:text-black mt-2 leading-none">{m.val}</p>
                                <p className="text-[11px] text-emerald-400 mt-2 flex items-center gap-1">
                                    <ArrowUpRight size={12} />
                                    {m.desc}
                                </p>
                            </Card>
                        ))}
                    </div>

                    {/* Splitted Visual Graphs */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Monthly Projects Graph */}
                        <Card className="p-6" glowVariant="purple">
                            <h3 className="text-base font-bold text-white light:text-black mb-8 flex items-center gap-2">
                                <BarChart3 size={16} className="text-brand-purple" />
                                New Projects Registered Per Month
                            </h3>

                            {/* Pure CSS Bar chart */}
                            <div className="h-64 flex items-end justify-between gap-3 sm:gap-6 pt-6 border-b border-white/10 light:border-black/10 px-4 relative">
                                {/* Background lines */}
                                <div className="absolute inset-x-0 bottom-1/4 border-b border-white/5 light:border-black/[0.02] pointer-events-none" />
                                <div className="absolute inset-x-0 bottom-2/4 border-b border-white/5 light:border-black/[0.02] pointer-events-none" />
                                <div className="absolute inset-x-0 bottom-3/4 border-b border-white/5 light:border-black/[0.02] pointer-events-none" />

                                {stats.monthlyNewProjects.map((data) => (
                                    <div key={data.month} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                                        <span className="text-[10px] font-black text-brand-purple opacity-0 group-hover:opacity-100 transition-opacity">
                                            {data.val} {data.val === 1 ? 'Project' : 'Projects'}
                                        </span>
                                        <div 
                                            style={{ height: data.height }}
                                            className="w-full rounded-t-xl bg-gradient-to-t from-brand-orange to-brand-purple shadow-lg shadow-brand-purple/10 group-hover:from-brand-purple group-hover:to-brand-magenta transition-all duration-500"
                                        />
                                        <span className="text-[10px] font-bold text-white/40 light:text-black/40 mt-1 uppercase tracking-wider">{data.month}</span>
                                    </div>
                                ))}
                            </div>
                        </Card>

                        {/* Performance Speed list */}
                        <Card className="p-6">
                            <h3 className="text-base font-bold text-white light:text-black mb-6 flex items-center gap-2">
                                <TrendingUp size={16} className="text-brand-orange" />
                                Phase Speed Metrics
                            </h3>

                            <div className="space-y-5">
                                {stats.phaseSpeedMetrics.map((phase) => (
                                    <div key={phase.name} className="space-y-2 text-left">
                                        <div className="flex justify-between items-center text-xs font-bold">
                                            <span className="text-white/60 light:text-black/60">{phase.name}</span>
                                            <span className="text-brand-orange">{phase.speed}</span>
                                        </div>
                                        
                                        <div className="w-full h-2.5 bg-white/5 border border-white/10 rounded-full overflow-hidden light:bg-black/5 light:border-black/5">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${phase.pct}%` }}
                                                transition={{ duration: 1, ease: "easeOut" }}
                                                className={`h-full bg-gradient-to-r ${phase.color}`}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>
                </>
            )}
        </div>
    );
};
