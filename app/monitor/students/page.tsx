"use client";

import { useMock } from "@/lib/context/MockContext";
import { Search, MoreHorizontal } from "lucide-react";

export default function StudentsPage() {
    const { students } = useMock();

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-900">Students & Payments</h1>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search students..."
                        className="rounded-lg border border-gray-300 pl-10 pr-4 py-2 focus:border-blue-500 focus:outline-none"
                    />
                </div>
            </div>

            <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
                <table className="w-full text-left text-sm text-gray-500">
                    <thead className="bg-gray-50 text-xs uppercase text-gray-700">
                        <tr>
                            <th className="px-6 py-3">Name</th>
                            <th className="px-6 py-3">Progress</th>
                            <th className="px-6 py-3">Next Lesson</th>
                            <th className="px-6 py-3">Payment Status</th>
                            <th className="px-6 py-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {students.map((student) => (
                            <tr key={student.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900">{student.name}</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <div className="h-2 w-24 rounded-full bg-gray-200">
                                            <div className="h-full rounded-full bg-blue-600" style={{ width: `${student.progress}%` }} />
                                        </div>
                                        <span>{student.progress}%</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">{new Date(student.nextLesson).toLocaleString()}</td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${student.paymentStatus === 'paid' ? 'bg-green-100 text-green-800' :
                                            student.paymentStatus === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                'bg-red-100 text-red-800'
                                        }`}>
                                        {student.paymentStatus}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-gray-400 hover:text-gray-600 cursor-pointer">
                                    <MoreHorizontal size={20} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
