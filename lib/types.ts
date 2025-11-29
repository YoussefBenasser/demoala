export type UserRole = 'student' | 'monitor';

export interface User {
    id: string;
    name: string;
    role: UserRole;
    avatar: string;
}

export interface Course {
    id: string;
    title: string;
    totalHours: number;
    completedHours: number;
    nextSession: string;
}

export interface Student {
    id: string;
    name: string;
    progress: number;
    paymentStatus: 'paid' | 'pending' | 'overdue';
    nextLesson: string;
    location: { lat: number; lng: number };
}

export interface Message {
    id: string;
    senderId: string;
    text: string;
    timestamp: string;
}
