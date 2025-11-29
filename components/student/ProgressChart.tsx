"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const COLORS = ['#2563eb', '#e5e7eb'];

export default function ProgressChart({ progress }: { progress: number }) {
    const chartData = [
        { name: 'Completed', value: progress },
        { name: 'Remaining', value: 100 - progress },
    ];

    return (
        <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        fill="#8884d8"
                        paddingAngle={5}
                        dataKey="value"
                    >
                        {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip />
                </PieChart>
            </ResponsiveContainer>
            <div className="text-center">
                <span className="text-3xl font-bold text-blue-600">{progress}%</span>
                <p className="text-sm text-gray-500">Course Completed</p>
            </div>
        </div>
    );
}
