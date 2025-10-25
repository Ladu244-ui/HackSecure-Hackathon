"use client";

import React from "react";
import { BarChart, Check, X } from "lucide-react";

const Overview: React.FC = () => {
    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <div>
                <h2 className="text-4xl font-bold text-black mb-2">Overview</h2>
                <p className="text-gray-500 text-lg">Monitor your chatbot performance</p>
            </div>

            {/* Stats Cards */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-gray-600 font-medium text-lg">Total Chatbots</span>
                        <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center">
                            <BarChart className="w-6 h-6 text-gray-700" />
                        </div>
                    </div>
                    <div className="text-5xl font-bold text-black">12</div>
                </div>

                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-gray-600 font-medium text-lg">Tests Passed</span>
                        <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
                            <Check className="w-6 h-6 text-green-600" />
                        </div>
                    </div>
                    <div className="text-5xl font-bold text-green-600">9</div>
                </div>

                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-gray-600 font-medium text-lg">Tests Failed</span>
                        <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center">
                            <X className="w-6 h-6 text-red-600" />
                        </div>
                    </div>
                    <div className="text-5xl font-bold text-red-600">3</div>
                </div>
            </section>
        </div>
    );
};

export default Overview;
