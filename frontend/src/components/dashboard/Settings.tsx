'use client';

import React, { useState, useEffect } from "react";
import { Download, Lock, Trash2, Key, ShieldCheck, Eye, Loader2 } from "lucide-react";

export default function SettingsPage() {
    const [darkMode, setDarkMode] = useState(false);
    const [emailAlerts, setEmailAlerts] = useState(true);
    const [apiKey, setApiKey] = useState("");
    const [twoFA, setTwoFA] = useState(false);
    const [showOTPModal, setShowOTPModal] = useState(false);
    const [otp, setOtp] = useState("");
    const [pendingTwoFA, setPendingTwoFA] = useState(false);
    const [loading, setLoading] = useState(false);

    const userEmail = "scofieldx911@gmail.com";

    const securityScore = [true, twoFA, true].filter(Boolean).length;
    const securityLevel = securityScore <= 1 ? "Low" : securityScore === 2 ? "Medium" : "High";
    const securityColor =
        securityScore <= 1
            ? "bg-red-400"
            : securityScore === 2
                ? "bg-yellow-400"
                : "bg-green-400";

    useEffect(() => {
        async function fetchStatus() {
            try {
                const res = await fetch(`http://localhost:4000/user-status?email=${userEmail}`);
                const data = await res.json();
                if (res.ok) setTwoFA(data.twoFAEnabled);
            } catch (err) {
                console.error(err);
            }
        }
        fetchStatus();
    }, []);

    const handleTwoFAToggle = async () => {
        if (!twoFA) {
            try {
                setLoading(true);
                const res = await fetch("http://localhost:4000/request-otp", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email: userEmail, purpose: "2fa" }),
                });
                const data = await res.json();
                if (res.ok) {
                    setShowOTPModal(true);
                    setPendingTwoFA(true);
                } else {
                    alert(data.error);
                }
            } catch (err) {
                console.error(err);
                alert("Error sending OTP");
            } finally {
                setLoading(false);
            }
        } else {
            try {
                setLoading(true);
                const res = await fetch("http://localhost:4000/disable-2fa", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email: userEmail }),
                });
                const data = await res.json();
                if (res.ok) setTwoFA(false);
                else alert(data.error);
            } catch (err) {
                console.error(err);
                alert("Error disabling 2FA");
            } finally {
                setLoading(false);
            }
        }
    };

    const handleVerifyOTP = async () => {
        if (!otp) return alert("Enter OTP");
        try {
            setLoading(true);
            const res = await fetch("http://localhost:4000/verify-otp", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: userEmail, otp }),
            });
            const data = await res.json();
            if (res.ok) {
                alert("Two-Factor Authentication enabled!");
                setTwoFA(true);
                setShowOTPModal(false);
                setOtp("");
                setPendingTwoFA(false);
            } else alert(data.error);
        } catch (err) {
            console.error(err);
            alert("Error verifying OTP");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white text-black p-8">
            <div className="max-w-3xl mx-auto space-y-8">
                <h1 className="text-3xl font-semibold tracking-tight">Settings</h1>

                {/* Preferences */}
                <div className="bg-gray-50 p-6 rounded-3xl shadow-sm space-y-6">
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">API Key</label>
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
                            <p className="text-xs text-gray-500">Enable or disable dark interface theme</p>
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
                            <p className="text-xs text-gray-500">Receive updates and important notifications</p>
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

                {/* Security Section */}
                <div className="bg-gray-50 p-6 rounded-3xl shadow-sm space-y-4">
                    <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                        <ShieldCheck className="w-5 h-5 text-gray-700" />
                        Security
                    </h2>

                    <div className="flex flex-col gap-4">
                        <div className="flex flex-col">
                            <p className="text-sm font-medium text-gray-800">Security Score</p>
                            <div className="w-full h-3 rounded-full bg-gray-300 overflow-hidden mt-1">
                                <div
                                    className={`h-3 ${securityColor} transition-all`}
                                    style={{ width: `${(securityScore / 3) * 100}%` }}
                                />
                            </div>
                            <p className="text-xs text-gray-500 mt-1">{securityLevel}</p>
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <ShieldCheck className="w-5 h-5 text-green-600" />
                                <p className="text-sm text-gray-800">HTTPS / Encrypted Connection</p>
                            </div>
                            <Eye className="w-5 h-5 text-gray-500" />
                        </div>

                        <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                            <div>
                                <p className="text-sm font-medium text-gray-800">Two-Factor Authentication</p>
                                <p className="text-xs text-gray-500">Adds an extra layer of account security</p>
                            </div>
                            <button
                                onClick={handleTwoFAToggle}
                                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${twoFA || pendingTwoFA ? "bg-gray-800" : "bg-gray-300"
                                    }`}
                            >
                                <span
                                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${twoFA || pendingTwoFA ? "translate-x-6" : "translate-x-1"
                                        }`}
                                />
                            </button>
                        </div>
                    </div>
                </div>

                {/* OTP Modal */}
                {showOTPModal && (
                    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-20 z-50">
                        <div className="bg-white p-6 rounded-2xl shadow-2xl max-w-sm w-full space-y-4 border border-gray-100">
                            <h3 className="text-lg font-semibold text-gray-900">Enter OTP</h3>
                            <p className="text-sm text-gray-500">
                                We have sent a 6-digit OTP to your email ({userEmail})
                            </p>
                            <input
                                type="text"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                placeholder="Enter OTP"
                                className="w-full border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400 text-center transition"
                            />
                            <div className="flex justify-end gap-2 mt-2">
                                <button
                                    className="px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 transition font-medium"
                                    onClick={() => {
                                        setShowOTPModal(false);
                                        setOtp("");
                                        setPendingTwoFA(false);
                                    }}
                                >
                                    Cancel
                                </button>
                                <button
                                    className="px-4 py-2 rounded-full bg-gray-900 text-white hover:bg-gray-800 transition font-medium flex items-center justify-center gap-2"
                                    onClick={handleVerifyOTP}
                                    disabled={loading}
                                >
                                    {loading && <Loader2 className="animate-spin w-4 h-4" />}
                                    Verify
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Account Actions */}
                <div className="bg-gray-50 p-6 rounded-3xl shadow-sm space-y-4">
                    <h2 className="text-lg font-semibold text-gray-800">Account Actions</h2>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button className="flex items-center justify-center gap-2 bg-gray-100 text-gray-800 px-4 py-2 rounded-full hover:bg-gray-200 transition">
                            <Download className="w-4 h-4" />
                            Download Privacy Data
                        </button>
                        <button className="flex items-center justify-center gap-2 bg-gray-700 text-white px-4 py-2 rounded-full hover:brightness-95 transition">
                            <Lock className="w-4 h-4" />
                            Reset Password
                        </button>
                        <button className="flex items-center justify-center gap-2 bg-red-600 text-white px-4 py-2 rounded-full hover:bg-red-700 transition">
                            <Trash2 className="w-4 h-4" />
                            Delete Account
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
