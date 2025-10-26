"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bell, User, Search, CheckCircle, AlertTriangle, Cpu } from "lucide-react";

const Header: React.FC = () => {
    const [loading, setLoading] = useState(true);
    const [showNotifications, setShowNotifications] = useState(false);
    const notificationCount = 3;

    const notifications = [
        { id: 1, type: "system", message: "New system update available." },
        { id: 2, type: "success", message: "Guardrail Sentinel scan completed successfully." },
        { id: 3, type: "alert", message: "AI verification passed for Project Aurora." },
    ];

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 1000);
        return () => clearTimeout(timer);
    }, []);

    const renderIcon = (type: string) => {
        switch (type) {
            case "system":
                return <Cpu className="w-5 h-5 text-gray-500" />;
            case "success":
                return <CheckCircle className="w-5 h-5 text-green-500" />;
            case "alert":
                return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
            default:
                return <Bell className="w-5 h-5 text-gray-400" />;
        }
    };

    if (loading) {
        return (
            <header className="w-full bg-white border-b border-gray-100 px-6 py-3 flex items-center justify-between shadow-sm animate-pulse">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-200 rounded-full" />
                    <div className="w-32 h-4 bg-gray-200 rounded-md" />
                </div>
                <div className="w-1/3 h-9 bg-gray-200 rounded-3xl" />
                <div className="flex items-center gap-5">
                    <div className="w-10 h-10 bg-gray-200 rounded-full" />
                    <div className="w-24 h-6 bg-gray-200 rounded-md" />
                </div>
            </header>
        );
    }

    return (
        <header className="relative w-full bg-white border-b border-gray-100 px-6 py-3 flex items-center justify-between shadow-sm">
            <Link href="/" className="flex items-center gap-2">
                <Image
                    src="/favicon.ico"
                    alt="Guardrail Sentinel Logo"
                    width={40}
                    height={40}
                    className="object-contain"
                    priority
                />
                <span className="font-semibold text-gray-800 text-lg tracking-tight">
                    Guardrail Sentinel
                </span>
            </Link>

            <div className="flex-1 mx-6 flex justify-center">
                <div className="relative w-full max-w-md">
                    <input
                        type="text"
                        placeholder="Search..."
                        className="w-full px-4 py-2 pl-10 rounded-3xl bg-gray-50 border border-gray-200 text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-300"
                    />
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>
            </div>

            <div className="flex items-center gap-5">
                <div className="relative">
                    <button
                        onClick={() => setShowNotifications(!showNotifications)}
                        className="relative p-2 rounded-full hover:bg-gray-100 transition-colors"
                    >
                        <Bell className="w-6 h-6 text-gray-700" />
                        {notificationCount > 0 && (
                            <span className="absolute -top-1.5 -right-1.5 flex items-center justify-center w-5 h-5 text-xs font-semibold bg-red-500 text-white rounded-full border-2 border-white">
                                {notificationCount}
                            </span>
                        )}
                    </button>

                    {showNotifications && (
                        <div className="absolute right-0 mt-3 w-80 bg-white border border-gray-100 shadow-lg rounded-lg overflow-hidden z-50">
                            <div className="px-4 py-2 border-b border-gray-100 font-medium text-gray-800">
                                Notifications
                            </div>
                            <ul className="max-h-64 overflow-y-auto">
                                {notifications.map((note) => (
                                    <li
                                        key={note.id}
                                        className="flex items-start gap-3 px-4 py-3 hover:bg-gray-50 border-b border-gray-100 last:border-none"
                                    >
                                        {renderIcon(note.type)}
                                        <p className="text-sm text-gray-700">{note.message}</p>
                                    </li>
                                ))}
                            </ul>
                            <div className="px-4 py-2 text-center text-sm text-gray-500 hover:text-gray-700 cursor-pointer">
                                View all
                            </div>
                        </div>
                    )}
                </div>

                <button className="flex items-center gap-2 p-2 rounded-full hover:bg-gray-100 transition-colors">
                    <User className="w-6 h-6 text-gray-700" />
                    <span className="text-gray-800 font-medium">Steve Jobs</span>
                </button>
            </div>
        </header>
    );
};

export default Header;
