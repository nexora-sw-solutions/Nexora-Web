import React from 'react';
import { Project } from '@/types';
import { Card } from '@/components/shared/Card';
import { Sparkles, Edit2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { getStatusColor, calculateProjectProgress } from '../utils';

interface ProjectProgressCardProps {
    project: Project;
    onEditTimeline?: () => void;
    onEditManager?: () => void;
    onEditStatus?: () => void;
}

export const ProjectProgressCard: React.FC<ProjectProgressCardProps> = ({ project, onEditTimeline, onEditManager, onEditStatus }) => {
    const progress = calculateProjectProgress(project);
    return (
        <Card className="p-8 relative overflow-hidden" glowVariant="purple">
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                <Sparkles size={120} />
            </div>
            <div className="relative z-10 flex flex-col md:flex-row gap-8 justify-between items-start md:items-center">
                <div className="flex-1 space-y-4">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[9px] font-black uppercase tracking-wider ${getStatusColor(project.status)}`}>
                                {project.status.replace('_', ' ')}
                                {onEditStatus && (
                                    <button 
                                        onClick={onEditStatus}
                                        className="ml-1 opacity-70 hover:opacity-100 transition-opacity focus:outline-none"
                                        title="Change Project Status"
                                    >
                                        <Edit2 size={10} />
                                    </button>
                                )}
                            </span>
                            <span className="text-sm text-white/50 light:text-black/50 font-mono">
                                {project.id}
                            </span>
                        </div>
                        <h2 className="text-3xl font-black text-white light:text-black tracking-tight">{project.name}</h2>
                        <p className="text-sm text-white/60 light:text-black/60 mt-2 max-w-2xl">{project.description}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-6 pt-4">
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <p className="text-[10px] text-white/40 light:text-black/40 uppercase tracking-wider font-bold">Timeline</p>
                                {onEditTimeline && (
                                    <button 
                                        onClick={onEditTimeline}
                                        className="text-white/40 hover:text-white light:text-black/40 light:hover:text-black transition-colors"
                                    >
                                        <Edit2 size={12} />
                                    </button>
                                )}
                            </div>
                            <p className="text-sm text-white/80 light:text-black/80 font-medium">
                                {project.startDate} - {project.endDate}
                            </p>
                        </div>
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <p className="text-[10px] text-white/40 light:text-black/40 uppercase tracking-wider font-bold">Project Manager</p>
                                {onEditManager && (
                                    <button 
                                        onClick={onEditManager}
                                        className="text-white/40 hover:text-white light:text-black/40 light:hover:text-black transition-colors"
                                    >
                                        <Edit2 size={12} />
                                    </button>
                                )}
                            </div>
                            <p className="text-sm text-white/80 light:text-black/80 font-medium">
                                {project.pmName}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="w-full md:w-auto md:min-w-[300px] flex flex-col justify-center bg-black/20 light:bg-white/50 p-6 rounded-2xl border border-white/5 light:border-black/5">
                    <div className="flex justify-between items-end mb-4">
                        <span className="text-sm font-bold text-white/70 light:text-black/70">Overall Progress</span>
                        <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-purple">
                            {progress}%
                        </span>
                    </div>
                    <div className="w-full h-3 bg-white/5 border border-white/10 rounded-full overflow-hidden light:bg-black/5 light:border-black/5 shadow-inner">
                        <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="h-full bg-gradient-to-r from-brand-orange to-brand-purple"
                        />
                    </div>
                </div>
            </div>
        </Card>
    );
};
