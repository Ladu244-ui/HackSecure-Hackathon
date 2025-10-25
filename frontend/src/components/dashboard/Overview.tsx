"use client";

import React from "react";
import { BarChart, Check, X } from "lucide-react";

const Overview: React.FC = () => {
    const stats = [
        {
            label: "Total Chatbots",
            value: 12,
            icon: <BarChart className="w-7 h-7 text-gray-700" />,
            bg: "bg-gray-100",
            color: "text-black",
        },
        {
            label: "Tests Passed",
            value: 9,
            icon: <Check className="w-7 h-7 text-green-600" />,
            bg: "bg-green-100",
            color: "text-green-600",
        },
        {
            label: "Tests Failed",
            value: 3,
            icon: <X className="w-7 h-7 text-red-600" />,
            bg: "bg-red-100",
            color: "text-red-600",
        },
    ];

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <div>
                <h2 className="text-4xl font-bold text-black mb-2">Overview</h2>
                <p className="text-gray-500 text-lg">Monitor your chatbot performance</p>
            </div>

            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat) => (
                    <div
                        key={stat.label}
                        className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 hover:-translate-y-1"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-gray-600 font-medium text-lg">{stat.label}</span>
                            <div className={`w-14 h-14 ${stat.bg} rounded-3xl flex items-center justify-center`}>
                                {stat.icon}
                            </div>
                        </div>
                        <div className={`text-5xl font-bold ${stat.color}`}>{stat.value}</div>
                    </div>
                ))}
            </section>
        </div>
    );
};

export default Overview;
