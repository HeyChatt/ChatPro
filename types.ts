
export interface User {
    id: string;
    email: string;
    password?: string; // Should not be stored long-term in a real app
    avatar: string;
}

export interface Message {
    id: string;
    text: string;
    senderId: string;
    timestamp: number;
}
