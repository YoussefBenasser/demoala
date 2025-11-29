"use client";

import { useMock } from "@/lib/context/MockContext";
import dynamic from "next/dynamic";

const MapTracker = dynamic(() => import("@/components/monitor/MapTracker"), {
    ssr: false,
    loading: () => <div className="h-full w-full bg-gray-100 animate-pulse flex items-center justify-center">Loading Map...</div>
});

export default function TrackingPage() {
    const { carLocation } = useMock();

    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col">
            <h1 className="mb-4 text-2xl font-bold text-gray-900">Real-time Car Tracking</h1>
            <div className="flex-1 overflow-hidden rounded-xl border shadow-sm">
                <MapTracker location={carLocation} />
            </div>
        </div>
    );
}
