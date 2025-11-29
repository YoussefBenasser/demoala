"use client";

import { useMock } from "@/lib/context/MockContext";
import ProgressChart from "@/components/student/ProgressChart";
import { Calendar, Clock, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function StudentDashboard() {
    const { user, courses } = useMock();

    // Mock specific student data (since we are logged in as 's1' usually)
    const studentProgress = 75;
    const nextLesson = "Tomorrow, 10:00 AM";

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-900">Welcome back, {user?.name}!</h1>
                <span className="text-sm text-gray-500">{new Date().toLocaleDateString()}</span>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                {/* Progress Card */}
                <div className="rounded-xl border bg-white p-6 shadow-sm">
                    <h3 className="mb-4 font-semibold text-gray-900">Overall Progress</h3>
                    <ProgressChart progress={studentProgress} />
                </div>

                {/* Next Lesson Card */}
                <div className="rounded-xl border bg-white p-6 shadow-sm">
                    <h3 className="mb-4 font-semibold text-gray-900">Next Lesson</h3>
                    <div className="flex items-start gap-4">
                        <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
                            <Calendar size={24} />
                        </div>
                        <div>
                            <p className="font-medium text-gray-900">Highway Driving</p>
                            <p className="text-sm text-gray-500">{nextLesson}</p>
                            <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
                                <Clock size={16} />
                                <span>2 hours</span>
                            </div>
                        </div>
                    </div>
                    <button className="mt-6 w-full rounded-lg bg-blue-600 py-2 text-sm font-medium text-white hover:bg-blue-700">
                        View Details
                    </button>
                </div>

                {/* Quick Actions / Stats */}
                <div className="rounded-xl border bg-white p-6 shadow-sm">
                    <h3 className="mb-4 font-semibold text-gray-900">Overview</h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between rounded-lg bg-gray-50 p-3">
                            <span className="text-sm text-gray-600">Hours Driven</span>
                            <span className="font-semibold text-gray-900">14 / 20</span>
                        </div>
                        <div className="flex items-center justify-between rounded-lg bg-gray-50 p-3">
                            <span className="text-sm text-gray-600">Theory Tests</span>
                            <span className="font-semibold text-green-600">Passed</span>
                        </div>
                        <div className="flex items-center justify-between rounded-lg bg-gray-50 p-3">
                            <span className="text-sm text-gray-600">Payment Status</span>
                            <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-700">Paid</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Courses */}
            <div>
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-gray-900">Your Courses</h2>
                    <Link href="/student/courses" className="flex items-center gap-1 text-sm text-blue-600 hover:underline">
                        View All <ChevronRight size={16} />
                    </Link>
                </div>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {courses.slice(0, 3).map((course) => (
                        <div key={course.id} className="rounded-xl border bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
                            <div className="mb-3 flex items-center justify-between">
                                <h3 className="font-medium text-gray-900">{course.title}</h3>
                                <span className="text-xs text-gray-500">{course.totalHours}h</span>
                            </div>
                            <div className="mb-2 h-2 w-full rounded-full bg-gray-100">
                                <div
                                    className="h-full rounded-full bg-blue-600"
                                    style={{ width: `${(course.completedHours / course.totalHours) * 100}%` }}
                                />
                            </div>
                            <p className="text-xs text-gray-500">{course.completedHours} of {course.totalHours} hours completed</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
