import React from 'react';
import { OverdueProjectsView } from '@/pages-views/staff/projects/OverdueProjectsView';

export const metadata = {
    title: 'Overdue Projects - Nexora Staff',
    description: 'View overdue projects.',
};

export default function OverdueProjectsPage() {
    return <OverdueProjectsView />;
}
