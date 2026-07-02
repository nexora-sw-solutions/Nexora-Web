import React from 'react';
import { Milestone, Project } from '@/types';
import { Card } from '@/components/shared/Card';
import { ClipboardCheck, Calendar, CheckCircle2, Clock, Sparkles, Edit2, Trash2, ArrowRight, ArrowLeft } from 'lucide-react';
import { getStructuredRoadmap } from '../utils';

interface MilestoneRoadmapProps {
    project: Project;
    actionContent?: React.ReactNode;
    onEditMilestone?: (milestone: Milestone) => void;
    onDeleteMilestone?: (milestoneId: string) => void;
    onNextStage?: () => void;
    onPreviousStage?: () => void;
}

export const MilestoneRoadmap: React.FC<MilestoneRoadmapProps> = ({ 
    project, 
    actionContent, 
    onEditMilestone, 
    onDeleteMilestone,
    onNextStage,
    onPreviousStage
}) => {
    const getMilestoneIcon = (status: Milestone['status'], approved: boolean) => {
        if (status === 'completed') {
            return approved 
                ? <CheckCircle2 size={16} className="text-brand-purple" />
                : <Clock size={16} className="text-brand-orange animate-pulse" />;
        }
        if (status === 'in_progress') {
            return <Sparkles size={16} className="text-brand-magenta animate-pulse" />;
        }
        return <div className="w-4 h-4 rounded-full border border-white/20 light:border-black/20" />;
    };
    const structuredMilestones = getStructuredRoadmap(project);

    return (
        <Card className="p-6" glowVariant="purple">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-white light:text-black flex items-center gap-2">
                    <ClipboardCheck size={18} className="text-brand-purple" />
                    Milestone Roadmap
                </h3>
                {actionContent}
            </div>

            <div className="space-y-12 relative pl-6 border-l border-white/10 light:border-black/5 ml-3">
                {structuredMilestones.map((m) => {
                    const isSystem = m.id.startsWith('sys-');
                    const isActive = m.status === 'in_progress';
                    
                    return (
                    <div key={m.id} className="relative space-y-2 text-left">
                        {/* Stepper Indicator node */}
                        <div className="absolute -left-[35px] top-1.5 w-6 h-6 rounded-full bg-[#020205] border-2 border-white/10 flex items-center justify-center light:bg-white light:border-black/10">
                            {getMilestoneIcon(m.status, m.approvedByClient)}
                        </div>

                        <div>
                            <div className="flex flex-wrap items-center gap-3">
                                <h4 className="text-sm font-bold text-white light:text-black">{m.name}</h4>
                                
                                {m.status === 'completed' && (
                                    <span className={`inline-flex px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider ${
                                        m.approvedByClient 
                                            ? 'bg-brand-purple/10 border border-brand-purple/20 text-brand-purple'
                                            : 'bg-brand-orange/10 border border-brand-orange/20 text-brand-orange'
                                    }`}>
                                        {m.approvedByClient ? 'Approved' : 'Pending Review'}
                                    </span>
                                )}
                                
                                {m.status === 'in_progress' && (
                                    <span className="inline-flex px-2 py-0.5 rounded-md bg-brand-magenta/10 border border-brand-magenta/20 text-[9px] font-black text-brand-magenta uppercase tracking-wider animate-pulse">
                                        Active Stage
                                    </span>
                                )}

                                {(onEditMilestone || onDeleteMilestone || onNextStage || onPreviousStage) && (
                                    <div className="ml-auto flex items-center gap-2">
                                        {isActive && onPreviousStage && m.id !== 'sys-started' && (
                                            <button 
                                                onClick={onPreviousStage}
                                                className="px-2 py-1 rounded bg-white/5 border border-white/10 flex items-center gap-1 text-[9px] font-bold text-white/50 hover:bg-white/10 hover:text-white hover:scale-105 active:scale-95 transition-all uppercase tracking-wider light:bg-black/5 light:border-black/10 light:text-black/50 light:hover:text-black"
                                                title="Revert to previous stage"
                                            >
                                                <ArrowLeft size={10} /> Revert
                                            </button>
                                        )}
                                        {isActive && onNextStage && m.id !== 'sys-done' && (
                                            <button 
                                                onClick={onNextStage}
                                                className="px-2 py-1 rounded bg-brand-purple/10 border border-brand-purple/20 flex items-center gap-1 text-[9px] font-bold text-brand-purple hover:bg-brand-purple/25 hover:scale-105 active:scale-95 transition-all uppercase tracking-wider"
                                                title="Advance to next stage"
                                            >
                                                Next <ArrowRight size={10} />
                                            </button>
                                        )}
                                        {!isSystem && onEditMilestone && (
                                            <button 
                                                onClick={() => onEditMilestone(m)}
                                                className="w-6 h-6 rounded bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white transition-all light:bg-black/5 light:border-black/5 light:text-black/50 light:hover:text-black"
                                                title="Edit Milestone"
                                            >
                                                <Edit2 size={12} />
                                            </button>
                                        )}
                                        {!isSystem && onDeleteMilestone && (
                                            <button 
                                                onClick={() => onDeleteMilestone(m.id)}
                                                className="w-6 h-6 rounded bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-500/50 hover:bg-red-500/20 hover:text-red-500 transition-all"
                                                title="Delete Milestone"
                                            >
                                                <Trash2 size={12} />
                                            </button>
                                        )}
                                    </div>
                                )}
                            </div>
                            
                            <p className="text-[10px] text-white/30 light:text-black/30 mt-1 flex items-center gap-1">
                                <Calendar size={10} />
                                Due: {m.dueDate}
                                {m.approvedAt && ` • Signed off: ${m.approvedAt}`}
                            </p>
                            
                            {m.notes && (
                                <p className="text-xs text-white/50 light:text-black/50 mt-2 bg-white/[0.02] border border-white/5 p-3 rounded-xl light:bg-black/[0.01]">
                                    {m.notes}
                                </p>
                            )}
                        </div>
                    </div>
                    );
                })}
            </div>
        </Card>
    );
};
