'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

const BACKEND_URL = 'http://localhost:4000'; // adjust if needed

const GetStartedMultiStep = () => {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [otpSent, setOtpSent] = useState(false);
    const [otp, setOtp] = useState('');
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        purpose: '',
        numUsers: 1,
        appType: 'Chatbot',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const requestOTP = async () => {
        if (!formData.email) return alert('Enter your email first');
        setLoading(true);
        try {
            const res = await fetch(`${BACKEND_URL}/request-otp`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: formData.email }),
            });
            const data = await res.json();
            if (res.ok) {
                setOtpSent(true);
                alert('OTP sent to your email');
            } else {
                alert(data.error || 'Failed to send OTP');
            }
        } catch (err) {
            alert('Network error while sending OTP');
        } finally {
            setLoading(false);
        }
    };

    const verifyOTP = async () => {
        if (!otp) return alert('Enter the OTP');
        setLoading(true);
        try {
            const res = await fetch(`${BACKEND_URL}/verify-otp`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: formData.email, otp }),
            });
            const data = await res.json();
            if (res.ok) {
                localStorage.setItem('token', data.token);
                alert('Email verified successfully');
                nextStep();
            } else {
                alert(data.error || 'Invalid OTP');
            }
        } catch {
            alert('Network error while verifying OTP');
        } finally {
            setLoading(false);
        }
    };

    const nextStep = () => setStep(prev => Math.min(prev + 1, 4));
    const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Account setup complete!');
        router.push('/dashboard');
    };

    return (
        <section className="w-full min-h-screen bg-black text-white flex flex-col items-center justify-center px-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-red-600 text-center">
                Create Your Guardrail Sentinel Account
            </h1>

            <div className="flex justify-center gap-2 mb-8">
                {[1, 2, 3, 4].map(num => (
                    <div key={num} className={`w-8 h-2 rounded-full ${step >= num ? 'bg-red-600' : 'bg-gray-700'}`} />
                ))}
            </div>

            <form
                className="w-full max-w-md bg-gray-900/70 p-8 rounded-3xl shadow-lg flex flex-col gap-4 transition-all"
                onSubmit={handleSubmit}
            >
                {step === 1 && (
                    <>
                        <input
                            type="text"
                            name="fullName"
                            placeholder="Full Name / Company"
                            value={formData.fullName}
                            onChange={handleChange}
                            className="px-4 py-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 outline-none"
                            required
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                            className="px-4 py-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 outline-none"
                            required
                        />
                        {!otpSent ? (
                            <button
                                type="button"
                                onClick={requestOTP}
                                className="rounded-[72px] px-6 py-3 bg-red-600 text-black hover:brightness-90 transition"
                                disabled={loading}
                            >
                                {loading ? 'Sending...' : 'Send OTP'}
                            </button>
                        ) : (
                            <>
                                <input
                                    type="text"
                                    placeholder="Enter OTP"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    className="px-4 py-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 outline-none"
                                />
                                <button
                                    type="button"
                                    onClick={verifyOTP}
                                    className="rounded-[72px] px-6 py-3 bg-green-600 text-black hover:brightness-90 transition"
                                    disabled={loading}
                                >
                                    {loading ? 'Verifying...' : 'Verify OTP'}
                                </button>
                            </>
                        )}
                    </>
                )}

                {step === 2 && (
                    <>
                        <textarea
                            name="purpose"
                            placeholder="Purpose of using Guardrail Sentinel"
                            value={formData.purpose}
                            onChange={handleChange}
                            className="px-4 py-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 outline-none resize-none h-24"
                            required
                        />
                        <input
                            type="number"
                            name="numUsers"
                            placeholder="Number of users"
                            value={formData.numUsers}
                            onChange={handleChange}
                            min={1}
                            className="px-4 py-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 outline-none"
                            required
                        />
                        <div className="flex flex-col gap-2 mt-2">
                            <span className="text-white/80">Type of application:</span>
                            <label className="flex items-center gap-2">
                                <input
                                    type="radio"
                                    name="appType"
                                    value="Chatbot"
                                    checked={formData.appType === 'Chatbot'}
                                    onChange={handleChange}
                                />
                                Chatbot
                            </label>
                            <label className="flex items-center gap-2">
                                <input
                                    type="radio"
                                    name="appType"
                                    value="RAG App"
                                    checked={formData.appType === 'RAG App'}
                                    onChange={handleChange}
                                />
                                RAG App
                            </label>
                        </div>
                    </>
                )}

                {step === 3 && (
                    <div className="flex flex-col gap-3">
                        <h3 className="text-red-600 font-bold text-lg">Review Your Information</h3>
                        <p><strong>Full Name / Company:</strong> {formData.fullName}</p>
                        <p><strong>Email:</strong> {formData.email}</p>
                        <p><strong>Purpose:</strong> {formData.purpose}</p>
                        <p><strong>Number of Users:</strong> {formData.numUsers}</p>
                        <p><strong>App Type:</strong> {formData.appType}</p>
                    </div>
                )}

                {step === 4 && (
                    <div className="text-center text-green-400">
                        <h3 className="text-2xl font-bold mb-2">✅ Secure Signup Complete</h3>
                        <p>Your account is now protected with email verification.</p>
                    </div>
                )}

                <div className="flex justify-between mt-4">
                    {step > 1 && step < 4 && (
                        <button
                            type="button"
                            onClick={prevStep}
                            className="rounded-[72px] px-6 py-3 border border-red-600 text-red-600 hover:bg-red-600 hover:text-black transition"
                        >
                            Back
                        </button>
                    )}
                    {step < 3 && otpSent && (
                        <button
                            type="button"
                            onClick={nextStep}
                            className="rounded-[72px] px-6 py-3 bg-red-600 text-black hover:brightness-90 transition ml-auto"
                        >
                            Next
                        </button>
                    )}
                    {step === 3 && (
                        <button
                            type="submit"
                            className="rounded-[72px] px-6 py-3 bg-red-600 text-black hover:brightness-90 transition ml-auto"
                        >
                            Submit
                        </button>
                    )}
                </div>
            </form>
        </section>
    );
};

export default GetStartedMultiStep;
