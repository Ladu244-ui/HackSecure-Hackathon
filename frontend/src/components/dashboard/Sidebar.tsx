"use client";

import React, { useState } from "react";
import { BarChart, Logs, Settings, FileText } from "lucide-react";

interface SidebarProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
    const [expanded, setExpanded] = useState(false);

    const buttons = [
        { name: "overview", label: "Overview", icon: BarChart },
        { name: "tests", label: "Chatbot Tests", icon: Logs },
        { name: "reports", label: "Reports", icon: FileText },
        { name: "settings", label: "Settings", icon: Settings },
    ];

    return (
        <aside
            className={`bg-white flex flex-col gap-3 p-4 transition-all duration-300 ${expanded ? "w-72" : "w-20"
                }`}
            onMouseEnter={() => setExpanded(true)}
            onMouseLeave={() => setExpanded(false)}
        >
            <div
                className={`mb-6 transition-opacity duration-300 ${expanded ? "opacity-100" : "opacity-0"
                    }`}
            >
                <h1 className="text-2xl font-semibold text-black">Dashboard</h1>
            </div>

            {buttons.map((btn) => {
                const Icon = btn.icon;
                const isActive = activeTab === btn.name;

                return (
                    <button
                        key={btn.name}
                        onClick={() => setActiveTab(btn.name)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 ${expanded ? "justify-start" : "justify-center"
                            } ${isActive ? "bg-black text-white shadow-lg" : "bg-white text-gray-700 hover:bg-gray-100 shadow-sm"}`}
                    >
                        <Icon className="w-5 h-5" />
                        {expanded && <span className="font-medium">{btn.label}</span>}
                    </button>
                );
            })}
        </aside>
    );
};

export default Sidebar;
