export interface Notification {
    id: string;
    title: string;
    desc: string;
    time: string;
    unread: boolean;
    userId?: string;
    type?: string;
    link?: string;
}
