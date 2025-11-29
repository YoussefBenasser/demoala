"use client";

import { useMock } from "@/lib/context/MockContext";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, BookOpen, MessageSquare, Users, Map, LogOut } from "lucide-react";
import { clsx } from "clsx";
import Image from "next/image";

export default function Sidebar() {
    const { user, logout } = useMock();
    const pathname = usePathname();

    if (!user) return null;

    const studentLinks = [
        { href: '/student/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { href: '/student/courses', label: 'My Courses', icon: BookOpen },
        { href: '/student/chat', label: 'Chat with Monitor', icon: MessageSquare },
    ];

    const monitorLinks = [
        { href: '/monitor/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { href: '/monitor/students', label: 'Students & Payments', icon: Users },
        { href: '/monitor/tracking', label: 'Car Tracking', icon: Map },
        { href: '/monitor/chat', label: 'Messages', icon: MessageSquare },
    ];

    const links = user.role === 'student' ? studentLinks : monitorLinks;

    return (
        <div className="flex h-screen w-64 flex-col border-r bg-white">
            <div className="flex h-16 items-center justify-center border-b px-6">
                <h1 className="text-xl font-bold text-gray-900">DriveMaster</h1>
            </div>

            <div className="flex flex-1 flex-col gap-1 p-4">
                {links.map((link) => {
                    const Icon = link.icon;
                    const isActive = pathname === link.href;
                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={clsx(
                                "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors",
                                isActive
                                    ? "bg-blue-50 text-blue-600"
                                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                            )}
                        >
                            <Icon size={20} />
                            {link.label}
                        </Link>
                    );
                })}
            </div>

            <div className="border-t p-4">
                <div className="mb-4 flex items-center gap-3 px-2">
                    <div className="h-8 w-8 rounded-full bg-gray-200 relative overflow-hidden">
                        <Image src={user.avatar} alt="User" fill className="object-cover" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-medium text-gray-900">{user.name}</span>
                        <span className="text-xs text-gray-500 capitalize">{user.role}</span>
                    </div>
                </div>
                <button
                    onClick={logout}
                    className="flex w-full items-center gap-3 rounded-lg px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                >
                    <LogOut size={20} />
                    Sign Out
                </button>
            </div>
        </div>
    );
}
