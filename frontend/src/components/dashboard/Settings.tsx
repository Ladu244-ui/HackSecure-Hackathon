"use client";

import React, { useState } from "react";
import { Download, Lock, Trash2, Key } from "lucide-react";

export default function SettingsPage() {
    const [darkMode, setDarkMode] = useState(false);
    const [emailAlerts, setEmailAlerts] = useState(true);
    const [apiKey, setApiKey] = useState("");

    return (
        <div className="min-h-screen bg-white text-black p-8">
            <div className="max-w-3xl mx-auto space-y-8">
                <h1 className="text-3xl font-semibold tracking-tight">Settings</h1>

                <div className="bg-gray-50 p-6 rounded-3xl shadow-sm space-y-6">
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">
                            API Key
                        </label>
                        <div className="flex items-center gap-3">
                            <Key className="w-5 h-5 text-gray-500" />
                            <input
                                type="text"
                                value={apiKey}
                                onChange={(e) => setApiKey(e.target.value)}
                                placeholder="Enter your API key..."
                                className="flex-1 border border-gray-200 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-300"
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                        <div>
                            <p className="text-sm font-medium text-gray-800">Dark Mode</p>
                            <p className="text-xs text-gray-500">
                                Enable or disable dark interface theme
                            </p>
                        </div>
                        <button
                            onClick={() => setDarkMode(!darkMode)}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${darkMode ? "bg-gray-800" : "bg-gray-300"
                                }`}
                        >
                            <span
                                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${darkMode ? "translate-x-6" : "translate-x-1"
                                    }`}
                            />
                        </button>
                    </div>

                    <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                        <div>
                            <p className="text-sm font-medium text-gray-800">Email Alerts</p>
                            <p className="text-xs text-gray-500">
                                Receive updates and important notifications
                            </p>
                        </div>
                        <button
                            onClick={() => setEmailAlerts(!emailAlerts)}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${emailAlerts ? "bg-gray-800" : "bg-gray-300"
                                }`}
                        >
                            <span
                                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${emailAlerts ? "translate-x-6" : "translate-x-1"
                                    }`}
                            />
                        </button>
                    </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-3xl shadow-sm space-y-4">
                    <h2 className="text-lg font-semibold text-gray-800">Account Actions</h2>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <button
                            type="button"
                            className="flex items-center justify-center gap-2 bg-gray-100 text-gray-800 px-4 py-2 rounded-full hover:bg-gray-200 transition"
                        >
                            <Download className="w-4 h-4" />
                            Download Privacy Data
                        </button>

                        <button
                            type="button"
                            className="flex items-center justify-center gap-2 bg-gray-700 text-white px-4 py-2 rounded-full hover:brightness-95 transition"
                        >
                            <Lock className="w-4 h-4" />
                            Reset Password
                        </button>

                        <button
                            type="button"
                            className="flex items-center justify-center gap-2 bg-red-600 text-white px-4 py-2 rounded-full hover:bg-red-700 transition"
                        >
                            <Trash2 className="w-4 h-4" />
                            Delete Account
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
