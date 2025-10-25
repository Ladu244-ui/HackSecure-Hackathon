"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
    const [form, setForm] = useState({ email: "", password: "" });

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Logging in:", form);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-white text-gray-900 px-4">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="w-full max-w-md bg-gray-50 rounded-2xl shadow-lg p-8 border border-gray-200"
            >
                <h2 className="text-2xl font-semibold text-center mb-2">Welcome Back</h2>
                <p className="text-gray-500 text-center mb-6">Login to your Secure Dashboard</p>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-sm font-medium mb-1">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-800 focus:outline-none"
                            placeholder="you@example.com"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Password</label>
                        <input
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-800 focus:outline-none"
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-gray-900 text-white py-2 rounded-lg hover:bg-gray-800 transition-colors duration-300"
                    >
                        Sign In
                    </button>
                </form>

                <div className="text-center mt-5 text-sm text-gray-500">
                    Don’t have an account?{" "}
                    <Link href="/dashboard" className="text-gray-900 font-semibold hover:underline">
                        Sign Up
                    </Link>
                </div>

                <div className="mt-6 text-center text-xs text-gray-400">
                    Secure Sandbox Verification Enabled
                </div>
            </motion.div>
        </div>
    );
}
