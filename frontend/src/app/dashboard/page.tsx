"use client";

import React, { useState } from "react";
import Sidebar from "@/components/dashboard/Sidebar";
import Overview from "@/components/dashboard/Overview";
import ChatbotTests from "@/components/dashboard/ChatbotTests";
import Settings from "@/components/dashboard/Settings";
import Header from "@/components/dashboard/Header";

const Dashboard: React.FC = () => {
    const [activeTab, setActiveTab] = useState("overview");

    const renderContent = () => {
        switch (activeTab) {
            case "overview":
                return <Overview />;
            case "tests":
                return <ChatbotTests />;
            case "settings":
                return <Settings />;
            default:
                return <Overview />;
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-white">
            {/* Header spans top */}
            <Header />

            {/* Sidebar + Main Content */}
            <div className="flex flex-1 overflow-hidden">
                <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
                <main className="flex-1 p-6 overflow-auto bg-white">
                    {renderContent()}
                </main>
            </div>
        </div>
    );
};

export default Dashboard;
