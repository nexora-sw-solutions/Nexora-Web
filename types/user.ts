export type UserRole = 'client' | 'admin' | 'pm' | 'developer';

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    company?: string;
    avatar?: string;
    title?: string;
    department?: string;
    phone?: string;
    status?: 'active' | 'inactive';
    joinedDate?: string;
}
