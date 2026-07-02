import React from 'react';
import { GroupDetailsView } from '@/pages-views/staff/group/GroupDetailsView';

export const metadata = {
    title: 'Group Details | Nexora',
    description: 'Manage project team details',
};

export default async function GroupDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = await params;
    return <GroupDetailsView projectId={resolvedParams.id} />;
}
