"use client";

import { useMock } from "@/lib/context/MockContext";
import Link from "next/link";
import { Users, CreditCard, Map, MessageSquare, ArrowUpRight } from "lucide-react";

export default function MonitorDashboard() {
    const { students, messages } = useMock();

    const activeStudents = students.length;
    const pendingPayments = students.filter(s => s.paymentStatus === 'pending' || s.paymentStatus === 'overdue').length;
    const unreadMessages = messages.filter(m => m.senderId === 'student').length; // Simplified

    const stats = [
        { label: 'Active Students', value: activeStudents, icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
        { label: 'Pending Payments', value: pendingPayments, icon: CreditCard, color: 'text-orange-600', bg: 'bg-orange-100' },
        { label: 'Unread Messages', value: unreadMessages, icon: MessageSquare, color: 'text-purple-600', bg: 'bg-purple-100' },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Monitor Dashboard</h1>
                <p className="text-gray-500">Overview of your driving school activities.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div key={stat.label} className="flex items-center gap-4 rounded-xl border bg-white p-6 shadow-sm">
                            <div className={`rounded-full p-4 ${stat.bg} ${stat.color}`}>
                                <Icon size={24} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Live Tracking Preview */}
                <div className="rounded-xl border bg-white p-6 shadow-sm">
                    <div className="mb-4 flex items-center justify-between">
                        <h3 className="font-semibold text-gray-900">Live Tracking</h3>
                        <Link href="/monitor/tracking" className="text-sm text-blue-600 hover:underline">
                            View Map
                        </Link>
                    </div>
                    <div className="flex h-48 items-center justify-center rounded-lg bg-gray-100">
                        <div className="text-center">
                            <Map size={48} className="mx-auto mb-2 text-gray-400" />
                            <p className="text-sm text-gray-500">1 Car Currently Active</p>
                            <Link href="/monitor/tracking" className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-blue-600">
                                Open Map <ArrowUpRight size={14} />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Recent Students */}
                <div className="rounded-xl border bg-white p-6 shadow-sm">
                    <div className="mb-4 flex items-center justify-between">
                        <h3 className="font-semibold text-gray-900">Recent Students</h3>
                        <Link href="/monitor/students" className="text-sm text-blue-600 hover:underline">
                            View All
                        </Link>
                    </div>
                    <div className="space-y-4">
                        {students.slice(0, 3).map((student) => (
                            <div key={student.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold">
                                        {student.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900">{student.name}</p>
                                        <p className="text-xs text-gray-500">Next: {new Date(student.nextLesson).toLocaleDateString()}</p>
                                    </div>
                                </div>
                                <span className={`rounded-full px-2 py-1 text-xs font-medium ${student.paymentStatus === 'paid' ? 'bg-green-100 text-green-700' :
                                        student.paymentStatus === 'pending' ? 'bg-orange-100 text-orange-700' :
                                            'bg-red-100 text-red-700'
                                    }`}>
                                    {student.paymentStatus.charAt(0).toUpperCase() + student.paymentStatus.slice(1)}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
