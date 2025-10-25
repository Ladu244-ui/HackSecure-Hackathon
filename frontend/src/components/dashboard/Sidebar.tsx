"use client";

import React, { useState } from "react";
import { BarChart, Logs, Settings, ChevronLeft, ChevronRight } from "lucide-react";

interface SidebarProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
    const [collapsed, setCollapsed] = useState(false);

    const buttons = [
        { name: "overview", label: "Overview", icon: BarChart },
        { name: "tests", label: "Chatbot Tests", icon: Logs },
        { name: "settings", label: "Settings", icon: Settings },
    ];

    return (
        <aside
            className={`bg-gray-50 p-4 border-r border-gray-200 flex flex-col transition-all ${collapsed ? "w-20" : "w-72"
                }`}
        >
            <div className="flex items-center justify-between mb-6 px-2">
                {!collapsed && <h1 className="text-2xl font-semibold text-black">Dashboard</h1>}
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="p-1 rounded hover:bg-gray-200 transition-all"
                >
                    {collapsed ? <ChevronRight className="w-5 h-5 text-black" /> : <ChevronLeft className="w-5 h-5 text-black" />}
                </button>
            </div>

            <div className="flex flex-col gap-3">
                {buttons.map((btn) => {
                    const Icon = btn.icon;
                    const isActive = activeTab === btn.name;
                    return (
                        <button
                            key={btn.name}
                            onClick={() => setActiveTab(btn.name)}
                            className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all ${isActive
                                    ? "bg-black text-white shadow-lg"
                                    : "bg-white text-gray-700 hover:bg-gray-100 shadow-sm"
                                }`}
                        >
                            <Icon className="w-5 h-5" />
                            {!collapsed && <span className="font-medium">{btn.label}</span>}
                        </button>
                    );
                })}
            </div>
        </aside>
    );
};

export default Sidebar;
