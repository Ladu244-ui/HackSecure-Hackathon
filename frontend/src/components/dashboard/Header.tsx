"use client";

import React from "react";
import { Bell, User, Search } from "lucide-react";

const Header: React.FC = () => {
    return (
        <header className="w-full bg-white px-6 py-3 flex items-center justify-between">
            {/* Left: App Name */}
            <div className="flex items-center gap-4">
                <span className="text-xl font-bold text-black">Guardrail</span>
            </div>

            {/* Center: Search */}
            <div className="flex-1 mx-6 flex justify-center">
                <div className="relative w-full max-w-md">
                    <input
                        type="text"
                        placeholder="Search..."
                        className="w-full px-4 py-2 pl-10 rounded-3xl bg-gray-50 border border-gray-200 text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-200"
                    />
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>
            </div>

            {/* Right: Notifications + Profile */}
            <div className="flex items-center gap-4">
                <button className="relative p-2 rounded-full hover:bg-gray-100 transition-colors">
                    <Bell className="w-6 h-6 text-gray-700" />
                    <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>
                </button>

                <button className="flex items-center gap-2 p-2 rounded-full hover:bg-gray-100 transition-colors">
                    <User className="w-6 h-6 text-gray-700" />
                    <span className="text-gray-700 font-medium">Steve Jobs</span>
                </button>
            </div>
        </header>
    );
};

export default Header;
