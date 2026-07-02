import React from 'react';
import { GroupListView } from '@/pages-views/staff/group/GroupListView';

export const metadata = {
    title: 'Project Groups | Nexora',
    description: 'Manage project teams and groups',
};

export default function GroupPage() {
    return <GroupListView />;
}
