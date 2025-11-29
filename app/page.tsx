"use client";

import { useMock } from "@/lib/context/MockContext";
import { useRouter } from "next/navigation";
import { Car, GraduationCap, ShieldCheck } from "lucide-react";

export default function Home() {
  const { login } = useMock();
  const router = useRouter();

  const handleLogin = (role: 'student' | 'monitor') => {
    login(role);
    router.push(role === 'student' ? '/student/dashboard' : '/monitor/dashboard');
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-blue-50 to-white p-4">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg">
          <Car size={40} />
        </div>
        <h1 className="text-4xl font-bold text-gray-900">DriveMaster School</h1>
        <p className="mt-2 text-lg text-gray-600">Select your portal to continue</p>
      </div>

      <div className="grid w-full max-w-3xl gap-6 md:grid-cols-2">
        {/* Student Card */}
        <button
          onClick={() => handleLogin('student')}
          className="group relative flex flex-col items-center rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all hover:border-blue-500 hover:shadow-md"
        >
          <div className="mb-4 rounded-full bg-blue-100 p-4 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
            <GraduationCap size={32} />
          </div>
          <h2 className="mb-2 text-2xl font-semibold text-gray-900">Student Portal</h2>
          <p className="text-center text-gray-500">
            Access your courses, track progress, and chat with your monitor.
          </p>
        </button>

        {/* Monitor Card */}
        <button
          onClick={() => handleLogin('monitor')}
          className="group relative flex flex-col items-center rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all hover:border-green-500 hover:shadow-md"
        >
          <div className="mb-4 rounded-full bg-green-100 p-4 text-green-600 transition-colors group-hover:bg-green-600 group-hover:text-white">
            <ShieldCheck size={32} />
          </div>
          <h2 className="mb-2 text-2xl font-semibold text-gray-900">Monitor Portal</h2>
          <p className="text-center text-gray-500">
            Manage students, check payments, and track vehicles in real-time.
          </p>
        </button>
      </div>
    </main>
  );
}
