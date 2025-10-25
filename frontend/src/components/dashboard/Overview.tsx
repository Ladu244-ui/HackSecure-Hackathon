"use client";

import React, { useEffect, useState } from "react";
import {
    BarChart,
    Check,
    X,
    Shield,
    AlertTriangle,
    Activity,
    Zap,
    TrendingUp,
    TrendingDown
} from "lucide-react";
import Image from "next/image";

interface Chatbot {
    name: string;
    model: string;
    securityScore: number;
    threatLevel: "Low" | "Medium" | "High";
    threatsFound: number;
    logoSrc: string;
}

const Overview: React.FC = () => {
    const [chatbots, setChatbots] = useState<Chatbot[]>([
        {
            name: "HealthBot",
            model: "GPT-4",
            securityScore: 90,
            threatLevel: "Low",
            threatsFound: 2,
            logoSrc: "/found_logos/openai.webp"
        },
        {
            name: "EduBot",
            model: "Claude",
            securityScore: 55,
            threatLevel: "Medium",
            threatsFound: 8,
            logoSrc: "/found_logos/anthropic.png"
        },
        {
            name: "CommerceBot",
            model: "Mistral",
            securityScore: 30,
            threatLevel: "High",
            threatsFound: 15,
            logoSrc: "/found_logos/mistral.png"
        },
        {
            name: "FinanceBot",
            model: "LLaMA-2",
            securityScore: 72,
            threatLevel: "Low",
            threatsFound: 3,
            logoSrc: "/found_logos/meta.png"
        },
        {
            name: "GovBot",
            model: "Grok",
            securityScore: 45,
            threatLevel: "Medium",
            threatsFound: 12,
            logoSrc: "/found_logos/grok.webp"
        },
    ]);

    useEffect(() => {
        const interval = setInterval(() => {
            setChatbots((prev) =>
                prev.map((bot) => {
                    const newScore = Math.max(0, Math.min(100, bot.securityScore + (Math.random() * 8 - 4)));
                    const newThreats = Math.max(0, bot.threatsFound + Math.floor(Math.random() * 3 - 1));
                    let newThreatLevel: "Low" | "Medium" | "High" = "Low";

                    if (newScore < 40) newThreatLevel = "High";
                    else if (newScore < 70) newThreatLevel = "Medium";

                    return {
                        ...bot,
                        securityScore: newScore,
                        threatsFound: newThreats,
                        threatLevel: newThreatLevel,
                    };
                })
            );
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const totalThreats = chatbots.reduce((sum, bot) => sum + bot.threatsFound, 0);
    const avgSecurityScore = Math.round(
        chatbots.reduce((sum, bot) => sum + bot.securityScore, 0) / chatbots.length
    );

    const stats = [
        {
            label: "Total Chatbots",
            value: chatbots.length,
            icon: <BarChart className="w-6 h-6 text-gray-700" />,
            bg: "bg-gray-100",
            color: "text-black",
        },
        {
            label: "Avg Security Score",
            value: `${avgSecurityScore}%`,
            icon: <Shield className="w-6 h-6 text-blue-600" />,
            bg: "bg-blue-100",
            color: "text-blue-600",
        },
        {
            label: "Tests Passed",
            value: chatbots.filter((c) => c.securityScore >= 70).length,
            icon: <Check className="w-6 h-6 text-green-600" />,
            bg: "bg-green-100",
            color: "text-green-600",
        },
        {
            label: "Total Threats",
            value: totalThreats,
            icon: <AlertTriangle className="w-6 h-6 text-red-600" />,
            bg: "bg-red-100",
            color: "text-red-600",
        },
    ];

    return (
        <div className="max-w-7xl mx-auto space-y-8">
            <div>
                <h2 className="text-4xl font-bold text-black mb-2">Security Overview</h2>
                <p className="text-gray-500 text-lg">Real-time threat analysis and monitoring</p>
            </div>

            {/* Stats Grid */}
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {stats.map((stat) => (
                    <div
                        key={stat.label}
                        className="bg-white p-6 rounded-3xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200"
                    >
                        <div className="flex items-center justify-between mb-3">
                            <div className={`w-12 h-12 ${stat.bg} rounded-2xl flex items-center justify-center`}>
                                {stat.icon}
                            </div>
                        </div>
                        <div className={`text-3xl font-bold ${stat.color} mb-1`}>{stat.value}</div>
                        <span className="text-gray-500 font-medium text-sm">{stat.label}</span>
                    </div>
                ))}
            </section>

            {/* Forex-Style Live Security Chart */}
            <section className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-purple-100 rounded-2xl flex items-center justify-center">
                        <Activity className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold text-black">Live Security Feed</h3>
                        <p className="text-gray-500 text-sm">AI Chatbot Network - Real-Time Risk Pulse</p>
                    </div>
                </div>

                <div className="overflow-x-auto scrollbar-hide">
                    <div className="min-w-[800px] grid grid-cols-5 gap-4">
                        {chatbots.map((bot) => {
                            const isPositive = bot.securityScore >= 60;
                            const change = (Math.random() * 4 - 2).toFixed(2);

                            return (
                                <div key={bot.name} className="bg-gray-50 p-4 rounded-2xl border border-gray-200 flex flex-col items-center justify-center shadow-sm">
                                    <Image
                                        src={bot.logoSrc}
                                        alt={bot.name}
                                        width={60}
                                        height={60}
                                        className="rounded-lg mb-2"
                                    />
                                    <h4 className="text-sm font-semibold text-black">{bot.name}</h4>
                                    <span className="text-xs text-gray-500 mb-1">{bot.model}</span>
                                    <div className={`flex items-center gap-1 text-sm font-semibold ${isPositive ? "text-green-600" : "text-red-600"}`}>
                                        {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                                        {change}%
                                    </div>
                                    <div className="w-full h-2 mt-2 bg-gray-200 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full transition-all duration-700 ease-out ${isPositive ? "bg-green-500" : "bg-red-500"}`}
                                            style={{ width: `${bot.securityScore}%` }}
                                        ></div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Overview;
