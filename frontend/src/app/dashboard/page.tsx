"use client"

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Sidebar from "@/components/dashboard/Sidebar"
import Overview from "@/components/dashboard/Overview"
import ChatbotTests from "@/components/dashboard/ChatbotTests"
import Settings from "@/components/dashboard/Settings"
import Header from "@/components/dashboard/Header"
import ReportsList from "@/components/dashboard/ReportsList"

const SkeletonLoader: React.FC = () => (
    <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="space-y-4 p-6 animate-pulse"
    >
        <div className="h-6 w-1/3 bg-gray-200 rounded-lg" />
        <div className="h-4 w-2/3 bg-gray-200 rounded-lg" />
        <div className="h-48 w-full bg-gray-200 rounded-xl" />
        <div className="flex gap-3">
            <div className="h-24 w-1/2 bg-gray-200 rounded-xl" />
            <div className="h-24 w-1/2 bg-gray-200 rounded-xl" />
        </div>
        <div className="h-4 w-1/2 bg-gray-200 rounded-lg" />
    </motion.div>
)

const Dashboard: React.FC = () => {
    const [activeTab, setActiveTab] = useState("overview")
    const [loading, setLoading] = useState(false)

    const renderContent = () => {
        switch (activeTab) {
            case "overview":
                return <Overview />
            case "tests":
                return <ChatbotTests />
            case "reports":
                return <ReportsList />
            case "settings":
                return <Settings />
            default:
                return <Overview />
        }
    }

    useEffect(() => {
        setLoading(true)
        const timer = setTimeout(() => setLoading(false), 6000)
        return () => clearTimeout(timer)
    }, [activeTab])

    return (
        <div className="min-h-screen flex flex-col bg-white text-black">
            <Header />

            <div className="flex flex-1">
                <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

                <main
                    className="flex-1 p-6 overflow-y-auto bg-white scrollbar-hide"
                    style={{
                        WebkitOverflowScrolling: "touch",
                        height: "calc(100vh - 80px)",
                    }}
                >
                    <AnimatePresence mode="wait">
                        {loading ? (
                            <SkeletonLoader key="skeleton" />
                        ) : (
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -15 }}
                                transition={{ duration: 0.35 }}
                            >
                                {renderContent()}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </main>
            </div>
        </div>
    )
}

export default Dashboard
