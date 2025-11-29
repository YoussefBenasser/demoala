"use client";

import { useMock } from "@/lib/context/MockContext";
import { Clock, CheckCircle } from "lucide-react";

export default function CoursesPage() {
    const { courses } = useMock();

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">My Courses</h1>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {courses.map((course) => (
                    <div key={course.id} className="flex flex-col rounded-xl border bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                        <div className="mb-4 flex-1">
                            <h3 className="mb-2 text-lg font-semibold text-gray-900">{course.title}</h3>
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                <Clock size={16} />
                                <span>{course.totalHours} Hours Total</span>
                            </div>
                            <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                                <CheckCircle size={16} />
                                <span>{course.completedHours} Hours Completed</span>
                            </div>
                        </div>

                        <div className="mt-4">
                            <div className="mb-2 flex justify-between text-sm">
                                <span className="text-gray-600">Progress</span>
                                <span className="font-medium text-gray-900">
                                    {Math.round((course.completedHours / course.totalHours) * 100)}%
                                </span>
                            </div>
                            <div className="h-2 w-full rounded-full bg-gray-100">
                                <div
                                    className="h-full rounded-full bg-blue-600"
                                    style={{ width: `${(course.completedHours / course.totalHours) * 100}%` }}
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
