"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { Loader2, Facebook, Mail, Lock, LogIn, Github, Chrome } from "lucide-react";

export default function LoginPage() {
    const [form, setForm] = useState({ email: "", password: "" });
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            console.log("Logging in:", form);
            setLoading(false);
        }, 2000);
    };

    const handleSocialLogin = (provider: string) => {
        console.log(`Logging in with ${provider}`);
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
                        <div className="relative">
                            <Mail className="absolute left-3 top-2.5 text-gray-400 h-5 w-5" />
                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                required
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-800 focus:outline-none"
                                placeholder="you@example.com"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-2.5 text-gray-400 h-5 w-5" />
                            <input
                                type="password"
                                name="password"
                                value={form.password}
                                onChange={handleChange}
                                required
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-800 focus:outline-none"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full flex items-center justify-center gap-2 bg-gray-900 text-white py-2 rounded-lg transition-all duration-300 ${loading ? "opacity-70 cursor-not-allowed" : "hover:bg-gray-800"
                            }`}
                    >
                        {loading ? (
                            <>
                                <Loader2 className="h-5 w-5 animate-spin" /> Signing In...
                            </>
                        ) : (
                            <>
                                <LogIn className="h-5 w-5" /> Sign In
                            </>
                        )}
                    </button>
                </form>

                <div className="flex items-center my-6">
                    <div className="flex-grow h-px bg-gray-300"></div>
                    <span className="px-3 text-gray-400 text-sm">or continue with</span>
                    <div className="flex-grow h-px bg-gray-300"></div>
                </div>

                <div className="flex justify-center gap-4">
                    <button
                        onClick={() => handleSocialLogin("Google")}
                        className="flex items-center gap-2 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-100 transition"
                    >
                        <Chrome className="h-5 w-5 text-gray-700" /> Google
                    </button>
                    <button
                        onClick={() => handleSocialLogin("Facebook")}
                        className="flex items-center gap-2 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-100 transition"
                    >
                        <Facebook className="h-5 w-5 text-blue-600" /> Facebook
                    </button>
                </div>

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
