import { useState, useEffect, useCallback } from 'react';
import { projectService } from '@/services/projectService';
import { useAuth } from '@/context/AuthContext';
import { ReviewNotification } from '@/types';
import { getClientIdForUser } from '@/services/apiHelper';

export const useApprovals = () => {
    const { user } = useAuth();
    const [pendingReviews, setPendingReviews] = useState<ReviewNotification[]>([]);
    const [reviewedHistory, setReviewedHistory] = useState<ReviewNotification[]>([]);
    const [isProcessing, setIsProcessing] = useState(false);

    const fetchReviews = useCallback(async () => {
        if (!user || user.role !== 'client') return;
        const clientId = getClientIdForUser(user);
        if (!clientId) return;
        
        const pending = await projectService.getPendingReviews(clientId);
        const history = await projectService.getReviewedHistory(clientId);
        
        setPendingReviews(pending);
        setReviewedHistory(history);
    }, [user]);

    useEffect(() => {
        fetchReviews();
    }, [fetchReviews]);

    const markAsReviewed = async (projectId: string, notificationId: string): Promise<void> => {
        setIsProcessing(true);
        // Simulate network latency
        await new Promise(resolve => setTimeout(resolve, 800));
        await projectService.markAsReviewed(projectId, notificationId);
        await fetchReviews(); // Refresh the lists
        setIsProcessing(false);
    };

    return { 
        pendingReviews, 
        reviewedHistory, 
        isProcessing, 
        markAsReviewed 
    };
};
