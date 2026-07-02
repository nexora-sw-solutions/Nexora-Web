"use client";

import React, { useState } from 'react';
import { Card } from '@/components/shared/Card';
import { Button } from '@/components/shared/Button';
import { Modal } from '@/components/shared/Modal';
import { useNotifications } from '@/context/NotificationContext';
import { Bell, Check, CheckCircle2 } from 'lucide-react';
import { cn } from '@/utilities/cn';

export const NotificationsView: React.FC = () => {
    const { notifications, unreadCount, markAllAsRead } = useNotifications();
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

    const handleMarkAllRead = () => {
        markAllAsRead();
        setIsConfirmModalOpen(false);
    };

    return (
        <div className="space-y-6 text-left max-w-full">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-white light:text-black tracking-tight">Notifications</h1>
                    <p className="text-sm text-white/50 light:text-black/50 mt-1">View your complete notification history and updates.</p>
                </div>
                {unreadCount > 0 && (
                    <Button 
                        onClick={() => setIsConfirmModalOpen(true)}
                        className="flex items-center gap-2"
                        variant="outline"
                    >
                        <Check size={16} />
                        Mark All as Read
                    </Button>
                )}
            </div>

            <div className="space-y-4 min-h-[500px]">
                {notifications.length > 0 ? (
                    notifications.map((n) => (
                        <Card 
                            key={n.id} 
                            className={cn(
                                "p-6 transition-all border border-white/10 relative overflow-hidden",
                                n.unread ? "bg-brand-purple/5 light:bg-brand-purple/[0.02]" : ""
                            )}
                            glowVariant={n.unread ? "purple" : "none"}
                        >
                            {n.unread && (
                                <div className="absolute top-0 left-0 w-1 h-full bg-brand-purple" />
                            )}
                            <div className="flex justify-between items-start gap-4">
                                <div>
                                    <h3 className="text-base font-bold text-white light:text-black">{n.title}</h3>
                                    <p className="text-sm text-white/50 light:text-black/50 leading-relaxed mt-2">{n.desc}</p>
                                    <p className="text-[10px] text-brand-orange font-bold uppercase mt-4">{n.time}</p>
                                </div>
                                {n.unread && (
                                    <span className="px-2 py-0.5 rounded-full bg-brand-purple/10 text-brand-purple border border-brand-purple/20 text-[9px] font-black uppercase tracking-wider shrink-0">
                                        New
                                    </span>
                                )}
                            </div>
                        </Card>
                    ))
                ) : (
                    <Card className="p-12 text-center text-white/40 flex flex-col items-center justify-center border border-white/10 h-full">
                        <Bell size={36} className="text-white/20 mb-4 light:text-black/20" />
                        <h3 className="text-sm font-bold text-white light:text-black">No Notifications</h3>
                        <p className="text-xs text-white/50 light:text-black/50 mt-1">You have no notifications in your history.</p>
                    </Card>
                )}
            </div>

            {/* Confirmation Modal */}
            <Modal
                isOpen={isConfirmModalOpen}
                onClose={() => setIsConfirmModalOpen(false)}
                title="Mark All as Read"
            >
                <div className="space-y-5 text-left">
                    <div className="flex items-center justify-center py-4">
                        <CheckCircle2 size={48} className="text-brand-purple" />
                    </div>
                    <p className="text-sm text-white/70 light:text-black/70 text-center leading-relaxed">
                        Are you sure you want to mark all notifications as read?
                    </p>
                    <div className="flex justify-end gap-3 pt-4 border-t border-white/5 light:border-black/5">
                        <Button variant="outline" onClick={() => setIsConfirmModalOpen(false)}>
                            Cancel
                        </Button>
                        <Button onClick={handleMarkAllRead}>
                            Mark All as Read
                        </Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};
