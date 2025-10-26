"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Shield, AlertTriangle, CheckCircle, Bell } from "lucide-react";
import {
    PieChart, Pie, Cell, ResponsiveContainer,
    LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
    BarChart, Bar, Legend
} from "recharts";

const COLORS = ["#34D399", "#FBBF24", "#EF4444"]; // Safe, Suspicious, Malicious

const AdvancedOverview: React.FC = () => {
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalPrompts: 0,
        safe: 0,
        suspicious: 0,
        malicious: 0,
        activeApps: 0,
        alertTrend: [],
        appAlerts: [],
    });

    useEffect(() => {
        const timer = setTimeout(() => {
            setStats({
                totalPrompts: 1240,
                safe: 900,
                suspicious: 250,
                malicious: 90,
                activeApps: 12,
                alertTrend: [
                    { date: "Mon", alerts: 12 },
                    { date: "Tue", alerts: 18 },
                    { date: "Wed", alerts: 8 },
                    { date: "Thu", alerts: 20 },
                    { date: "Fri", alerts: 15 },
                ],
                appAlerts: [
                    { app: "Chatbot A", alerts: 10 },
                    { app: "RAG App B", alerts: 5 },
                    { app: "Edge AI C", alerts: 8 },
                ]
            });
            setLoading(false);
        }, 1500);

        return () => clearTimeout(timer);
    }, []);

    const renderStatCard = (icon: JSX.Element, label: string, value: number, color?: string) => (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-2 flex-1"
        >
            <div className="flex items-center gap-2">
                {icon}
                <span className="text-gray-500 text-sm">{label}</span>
            </div>
            <span className={`text-2xl font-bold ${color || "text-black"}`}>{value}</span>
        </motion.div>
    );

    const pieData = [
        { name: "Safe", value: stats.safe },
        { name: "Suspicious", value: stats.suspicious },
        { name: "Malicious", value: stats.malicious },
    ];

    return (
        <div className="flex flex-col gap-6 w-full">

            {/* Top Stats Row */}
            <div className="flex flex-wrap gap-6">
                {renderStatCard(<Shield className="w-6 h-6 text-gray-700" />, "Total Prompts", stats.totalPrompts)}
                {renderStatCard(<CheckCircle className="w-6 h-6 text-green-500" />, "Safe Prompts", stats.safe, "text-green-500")}
                {renderStatCard(<Shield className="w-6 h-6 text-yellow-500" />, "Suspicious Prompts", stats.suspicious, "text-yellow-500")}
                {renderStatCard(<AlertTriangle className="w-6 h-6 text-red-500" />, "Malicious Prompts", stats.malicious, "text-red-500")}
                {renderStatCard(<Bell className="w-6 h-6 text-gray-700" />, "Active Apps", stats.activeApps)}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* Donut / Pie chart */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-800 font-semibold mb-4">Prompt Classification</h3>
                    {loading ? <div className="h-64 bg-gray-100 rounded-xl animate-pulse" /> : (
                        <ResponsiveContainer width="100%" height={250}>
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    dataKey="value"
                                    nameKey="name"
                                    innerRadius={50}
                                    outerRadius={80}
                                    paddingAngle={3}
                                    label
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    )}
                </div>

                {/* Line Chart for Alert Trend */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-800 font-semibold mb-4">Alerts Trend (Last 5 Days)</h3>
                    {loading ? <div className="h-64 bg-gray-100 rounded-xl animate-pulse" /> : (
                        <ResponsiveContainer width="100%" height={250}>
                            <LineChart data={stats.alertTrend}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="date" />
                                <YAxis />
                                <Tooltip />
                                <Line type="monotone" dataKey="alerts" stroke="#EF4444" strokeWidth={3} activeDot={{ r: 6 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    )}
                </div>

            </div>

            {/* Bar Chart for Alerts per App */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-gray-800 font-semibold mb-4">Alerts per Application</h3>
                {loading ? <div className="h-64 bg-gray-100 rounded-xl animate-pulse" /> : (
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={stats.appAlerts}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="app" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="alerts" fill="#EF4444" radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                )}
            </div>

        </div>
    );
};

export default AdvancedOverview;
