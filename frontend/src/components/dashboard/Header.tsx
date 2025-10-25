"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Bell, User, Search } from "lucide-react";

const Header: React.FC = () => {
    const notificationCount = 3;

    return (
        <header className="w-full bg-white border-b border-gray-100 px-6 py-3 flex items-center justify-between shadow-sm">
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
                <button className="relative p-2 rounded-full hover:bg-gray-100 transition-colors">
                    <Bell className="w-6 h-6 text-gray-700" />
                    {notificationCount > 0 && (
                        <span className="absolute -top-1.5 -right-1.5 flex items-center justify-center w-5 h-5 text-xs font-semibold bg-red-500 text-white rounded-full border-2 border-white">
                            {notificationCount}
                        </span>
                    )}
                </button>

                <button className="flex items-center gap-2 p-2 rounded-full hover:bg-gray-100 transition-colors">
                    <User className="w-6 h-6 text-gray-700" />
                    <span className="text-gray-800 font-medium">Steve Jobs</span>
                </button>
            </div>
        </header>
    );
};

export default Header;
