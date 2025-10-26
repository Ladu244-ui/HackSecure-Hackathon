import React, { useState, useEffect } from "react";
import { Shield, AlertTriangle, CheckCircle, Eye, Lock, Zap, Activity, Bell } from "lucide-react";
import {
    PieChart, Pie, Cell, ResponsiveContainer,
    LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, Legend,
    BarChart, Bar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, RadarChart
} from "recharts";

const COLORS = ["#10B981", "#F59E0B", "#DC2626"];

const AdvancedOverview = () => {
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalPrompts: 0,
        safe: 0,
        suspicious: 0,
        malicious: 0,
        activeApps: 0,
        alertTrend: [],
        appAlerts: [],
        threatLevel: [],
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
                    { date: "Mon", threats: 12, blocked: 10, allowed: 2 },
                    { date: "Tue", threats: 18, blocked: 15, allowed: 3 },
                    { date: "Wed", threats: 8, blocked: 8, allowed: 0 },
                    { date: "Thu", threats: 20, blocked: 17, allowed: 3 },
                    { date: "Fri", threats: 15, blocked: 13, allowed: 2 },
                    { date: "Sat", threats: 9, blocked: 9, allowed: 0 },
                    { date: "Sun", threats: 11, blocked: 10, allowed: 1 },
                ],
                appAlerts: [
                    { app: "Chatbot A", critical: 3, high: 4, medium: 3 },
                    { app: "RAG App B", critical: 1, high: 2, medium: 2 },
                    { app: "Edge AI C", critical: 2, high: 3, medium: 3 },
                    { app: "Assistant D", critical: 1, high: 1, medium: 4 },
                ],
                threatLevel: [
                    { category: "Injection", value: 85 },
                    { category: "Jailbreak", value: 72 },
                    { category: "Data Leak", value: 65 },
                    { category: "Toxicity", value: 45 },
                    { category: "PII Exposure", value: 58 },
                ]
            });
            setLoading(false);
        }, 800);

        return () => clearTimeout(timer);
    }, []);

    const StatCard = ({ icon: Icon, label, value, color, trend }) => (
        <div className="relative bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-all">
            <div className="flex items-center justify-between mb-2">
                <div className={`p-3 rounded-xl bg-${color}-100`}>
                    <Icon className={`w-6 h-6 text-${color}-600`} strokeWidth={2.5} />
                </div>
                {trend !== undefined && (
                    <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${trend > 0 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                        <Zap className={`w-3 h-3 ${trend > 0 ? 'rotate-0' : 'rotate-180'}`} />
                        <span>{Math.abs(trend)}%</span>
                    </div>
                )}
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">
                {loading ? <div className="h-8 w-20 bg-gray-200 rounded animate-pulse" /> : value.toLocaleString()}
            </div>
            <div className="text-sm text-gray-500 font-medium">{label}</div>
        </div>
    );

    const ChartCard = ({ title, subtitle, children }) => (
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-all">
            <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-gray-400" strokeWidth={2} />
                    {title}
                </h3>
                {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
            </div>
            {children}
        </div>
    );

    const pieData = [
        { name: "Safe", value: stats.safe },
        { name: "Suspicious", value: stats.suspicious },
        { name: "Malicious", value: stats.malicious },
    ];

    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-gray-900 text-white px-3 py-2 rounded-lg shadow">
                    <p className="font-bold text-sm mb-1">{payload[0].payload.date || payload[0].payload.app || payload[0].payload.category}</p>
                    {payload.map((entry, i) => (
                        <p key={i} className="text-xs flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
                            {entry.name}: <span className="font-semibold">{entry.value}</span>
                        </p>
                    ))}
                </div>
            );
        }
        return null;
    };

    const safetyScore = Math.round((stats.safe / stats.totalPrompts) * 100) || 0;
    const threatRate = Math.round(((stats.malicious + stats.suspicious) / stats.totalPrompts) * 100) || 0;

    return (
        <div className="min-h-screen bg-white p-6">
            <div className="max-w-7xl mx-auto space-y-6">

                <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                            <Shield className="w-8 h-8 text-red-600" strokeWidth={2.5} />
                            Prompt Security Command Center
                        </h1>
                        <p className="text-gray-500 font-medium mt-1">Real-time AI threat detection and mitigation</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="bg-green-50 px-6 py-3 rounded-2xl border border-green-200 text-center">
                            <div className="text-xs font-bold text-green-600 uppercase">Safety Score</div>
                            <div className="text-2xl font-bold text-green-600">{safetyScore}%</div>
                        </div>
                        <div className="bg-red-50 px-6 py-3 rounded-2xl border border-red-200 text-center">
                            <div className="text-xs font-bold text-red-600 uppercase">Threat Rate</div>
                            <div className="text-2xl font-bold text-red-600">{threatRate}%</div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                    <StatCard icon={Eye} label="Total Prompts Analyzed" value={stats.totalPrompts} color="gray" trend={12} />
                    <StatCard icon={CheckCircle} label="Safe Prompts" value={stats.safe} color="green" trend={-5} />
                    <StatCard icon={AlertTriangle} label="Suspicious Activity" value={stats.suspicious} color="yellow" trend={8} />
                    <StatCard icon={Shield} label="Threats Blocked" value={stats.malicious} color="red" trend={15} />
                    <StatCard icon={Lock} label="Protected Apps" value={stats.activeApps} color="blue" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <ChartCard title="Threat Classification" subtitle="Last 24 hours">
                        {loading ? <div className="h-64 bg-gray-200 rounded-2xl animate-pulse" /> : (
                            <ResponsiveContainer width="100%" height={280}>
                                <PieChart>
                                    <Pie
                                        data={pieData}
                                        dataKey="value"
                                        nameKey="name"
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={90}
                                        paddingAngle={2}
                                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                        labelLine={false}
                                    >
                                        {pieData.map((entry, i) => <Cell key={i} fill={COLORS[i]} />)}
                                    </Pie>
                                    <Tooltip content={<CustomTooltip />} />
                                </PieChart>
                            </ResponsiveContainer>
                        )}
                    </ChartCard>

                    <ChartCard title="Threat Vector Analysis" subtitle="Detection accuracy by category">
                        {loading ? <div className="h-64 bg-gray-200 rounded-2xl animate-pulse" /> : (
                            <ResponsiveContainer width="100%" height={280}>
                                <RadarChart data={stats.threatLevel}>
                                    <PolarGrid stroke="#E5E7EB" />
                                    <PolarAngleAxis dataKey="category" tick={{ fill: '#6B7280', fontSize: 11, fontWeight: 600 }} />
                                    <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#6B7280' }} />
                                    <Radar name="Detection Rate" dataKey="value" stroke="#DC2626" fill="#DC2626" fillOpacity={0.5} strokeWidth={2} />
                                    <Tooltip content={<CustomTooltip />} />
                                </RadarChart>
                            </ResponsiveContainer>
                        )}
                    </ChartCard>

                    <ChartCard title="Threat Timeline" subtitle="7-day detection trend">
                        {loading ? <div className="h-64 bg-gray-200 rounded-2xl animate-pulse" /> : (
                            <ResponsiveContainer width="100%" height={280}>
                                <LineChart data={stats.alertTrend}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                                    <XAxis dataKey="date" stroke="#6B7280" style={{ fontSize: 12, fontWeight: 600 }} />
                                    <YAxis stroke="#6B7280" style={{ fontSize: 12, fontWeight: 600 }} />
                                    <Tooltip content={<CustomTooltip />} />
                                    <Legend wrapperStyle={{ fontSize: 12, fontWeight: 600 }} />
                                    <Line type="monotone" dataKey="threats" stroke="#DC2626" strokeWidth={3} dot={{ r: 5 }} activeDot={{ r: 7 }} name="Threats Detected" />
                                    <Line type="monotone" dataKey="blocked" stroke="#10B981" strokeWidth={3} dot={{ r: 5 }} activeDot={{ r: 7 }} name="Threats Blocked" />
                                </LineChart>
                            </ResponsiveContainer>
                        )}
                    </ChartCard>
                </div>

                <ChartCard title="Application Threat Profile" subtitle="Severity breakdown by protected application">
                    {loading ? <div className="h-72 bg-gray-200 rounded-2xl animate-pulse" /> : (
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={stats.appAlerts} barGap={8}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                                <XAxis dataKey="app" stroke="#6B7280" style={{ fontSize: 12, fontWeight: 600 }} />
                                <YAxis stroke="#6B7280" style={{ fontSize: 12, fontWeight: 600 }} />
                                <Tooltip content={<CustomTooltip />} />
                                <Legend wrapperStyle={{ fontSize: 12, fontWeight: 600 }} />
                                <Bar dataKey="critical" stackId="a" fill="#DC2626" radius={[8, 8, 0, 0]} />
                                <Bar dataKey="high" stackId="a" fill="#F59E0B" radius={[8, 8, 0, 0]} />
                                <Bar dataKey="medium" stackId="a" fill="#3B82F6" radius={[8, 8, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    )}
                </ChartCard>

            </div>
        </div>
    );
};

export default AdvancedOverview;
