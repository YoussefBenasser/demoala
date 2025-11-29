"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_COURSES, INITIAL_STUDENTS, INITIAL_MESSAGES } from '../data/mockData';
import { User, Course, Student, Message, UserRole } from '../types';

interface MockContextType {
    user: User | null;
    login: (role: UserRole) => void;
    logout: () => void;
    courses: Course[];
    students: Student[];
    messages: Message[];
    sendMessage: (text: string) => void;
    carLocation: { lat: number; lng: number };
}

const MockContext = createContext<MockContextType | undefined>(undefined);

export function MockProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [courses] = useState(INITIAL_COURSES);
    const [students] = useState(INITIAL_STUDENTS);
    const [messages, setMessages] = useState(INITIAL_MESSAGES);
    const [carLocation, setCarLocation] = useState({ lat: 40.7128, lng: -74.0060 });

    const login = (role: UserRole) => {
        setUser({
            id: role === 'student' ? 's1' : 'm1',
            name: role === 'student' ? 'Alice Johnson' : 'Monitor Mike',
            role,
            avatar: 'https://github.com/shadcn.png',
        });
    };

    const logout = () => setUser(null);

    const sendMessage = (text: string) => {
        const newMessage = {
            id: Math.random().toString(36).substr(2, 9),
            senderId: user?.role || 'unknown',
            text,
            timestamp: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, newMessage]);
    };

    // Simulate car movement
    useEffect(() => {
        if (user?.role === 'monitor') {
            const interval = setInterval(() => {
                setCarLocation((prev) => ({
                    lat: prev.lat + (Math.random() - 0.5) * 0.001,
                    lng: prev.lng + (Math.random() - 0.5) * 0.001,
                }));
            }, 2000);
            return () => clearInterval(interval);
        }
    }, [user]);

    return (
        <MockContext.Provider value={{ user, login, logout, courses, students, messages, sendMessage, carLocation }}>
            {children}
        </MockContext.Provider>
    );
}

export function useMock() {
    const context = useContext(MockContext);
    if (context === undefined) {
        throw new Error('useMock must be used within a MockProvider');
    }
    return context;
}
