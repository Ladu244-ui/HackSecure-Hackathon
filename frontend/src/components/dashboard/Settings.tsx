"use client";

import React from "react";

const Settings: React.FC = () => {
    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <div>
                <h2 className="text-4xl font-bold text-black mb-2">Settings</h2>
                <p className="text-gray-500 text-lg">Configure your dashboard and chatbot testing preferences</p>
            </div>

            <section className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8 space-y-6">
                <div className="flex flex-col gap-2">
                    <label className="text-gray-700 font-medium">Notification Emails</label>
                    <input
                        type="email"
                        placeholder="admin@domain.com"
                        className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-black"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-gray-700 font-medium">Test Frequency</label>
                    <select className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-black">
                        <option>Every 30 minutes</option>
                        <option>Every 1 hour</option>
                        <option>Every 6 hours</option>
                        <option>Daily</option>
                    </select>
                </div>

                <button className="bg-black text-white px-6 py-3 rounded-2xl font-semibold hover:brightness-90 transition-all">
                    Save Settings
                </button>
            </section>
        </div>
    );
};

export default Settings;
