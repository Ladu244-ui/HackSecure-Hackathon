"use client";

import React, { useState } from "react";
import Sidebar from "@/components/dashboard/Sidebar";
import Overview from "@/components/dashboard/Overview";
import ChatbotTests from "@/components/dashboard/ChatbotTests";
import Settings from "@/components/dashboard/Settings";
import Header from "@/components/dashboard/Header";
import ReportsList from "@/components/dashboard/ReportsList";

const Dashboard: React.FC = () => {
    const [activeTab, setActiveTab] = useState("overview");

    const renderContent = () => {
        switch (activeTab) {
            case "overview":
                return <Overview />;
            case "tests":
                return <ChatbotTests />;
            case "reports":
                return <ReportsList />;
            case "settings":
                return <Settings />;
            default:
                return <Overview />;
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-white">
            <Header />

            {/* Allow sidebar to stay fixed while content scrolls independently */}
            <div className="flex flex-1">
                <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

                <main
                    className="flex-1 p-6 overflow-y-auto bg-white scrollbar-hide"
                    style={{
                        WebkitOverflowScrolling: "touch",
                        height: "calc(100vh - 80px)", // Adjust based on header height
                    }}
                >
                    {renderContent()}
                </main>
            </div>
        </div>
    );
};

export default Dashboard;
