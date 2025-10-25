"use client";

import React from "react";
import { Check, X, AlertTriangle } from "lucide-react";

const ChatbotTests: React.FC = () => {
    const logs = [
        { name: "HealthBot", status: "Passed", color: "green", time: "2025-10-24 14:23" },
        { name: "EduBot", status: "Failed", color: "red", time: "2025-10-24 14:12" },
        { name: "CommerceBot", status: "Warning", color: "yellow", time: "2025-10-24 13:59" },
    ];

    const getStatusIcon = (color: string) => {
        switch (color) {
            case "green":
                return <Check className="w-4 h-4 text-green-600" />;
            case "red":
                return <X className="w-4 h-4 text-red-600" />;
            case "yellow":
                return <AlertTriangle className="w-4 h-4 text-yellow-600" />;
            default:
                return null;
        }
    };

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <div>
                <h2 className="text-4xl font-bold text-black mb-2">Chatbot Tests</h2>
                <p className="text-gray-500 text-lg">Latest results for your chatbot validations</p>
            </div>

            <section className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-8 border-b border-gray-200">
                    <h3 className="text-2xl font-bold text-black">Recent Logs</h3>
                    <p className="text-gray-500 mt-1">Detailed test results for each chatbot</p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-200">
                                <th className="text-left p-6 text-sm font-semibold text-gray-700 uppercase tracking-wide">
                                    Chatbot
                                </th>
                                <th className="text-left p-6 text-sm font-semibold text-gray-700 uppercase tracking-wide">
                                    Status
                                </th>
                                <th className="text-left p-6 text-sm font-semibold text-gray-700 uppercase tracking-wide">
                                    Timestamp
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {logs.map((log, idx) => (
                                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                                    <td className="p-6">
                                        <span className="font-medium text-black">{log.name}</span>
                                    </td>
                                    <td className="p-6">
                                        <div className="flex items-center gap-2">
                                            <div className={`w-8 h-8 ${log.color}-100 rounded-full flex items-center justify-center`}>
                                                {getStatusIcon(log.color)}
                                            </div>
                                            <span
                                                className={`font-medium ${log.color === "green"
                                                        ? "text-green-600"
                                                        : log.color === "red"
                                                            ? "text-red-600"
                                                            : "text-yellow-600"
                                                    }`}
                                            >
                                                {log.status}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="p-6 text-gray-600">{log.time}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
};

export default ChatbotTests;
