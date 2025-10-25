"use client";

import React from "react";
import { Bell, User } from "lucide-react";

const Header = () => {
    return (
        <header className="flex justify-between items-center mb-10">
            {/* Page title */}
            <div>
                <h1 className="text-3xl font-bold text-black">Dashboard</h1>
                <p className="text-gray-500">Welcome back, monitor your chatbots</p>
            </div>

            {/* User actions */}
            <div className="flex items-center gap-4">
                <button className="relative p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition">
                    <Bell className="w-5 h-5 text-gray-600" />
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>

                <div className="flex items-center gap-2 bg-gray-100 rounded-full px-3 py-1">
                    <User className="w-5 h-5 text-gray-600" />
                    <span className="text-gray-700 font-medium text-sm">Saif</span>
                </div>
            </div>
        </header>
    );
};

export default Header;
