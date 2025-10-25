'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'

const BACKEND_URL = 'http://localhost:4000'

const GetStartedMultiStep = () => {
    const router = useRouter()
    const [step, setStep] = useState(1)
    const [otpSent, setOtpSent] = useState(false)
    const [otp, setOtp] = useState('')
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        purpose: '',
        numUsers: 1,
        appType: 'Chatbot',
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const requestOTP = async () => {
        if (!formData.email) return alert('Enter your email first')
        setLoading(true)
        try {
            const res = await fetch(`${BACKEND_URL}/request-otp`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: formData.email }),
            })
            const data = await res.json()
            if (res.ok) {
                setOtpSent(true)
                alert('OTP sent to your email')
            } else alert(data.error || 'Failed to send OTP')
        } catch {
            alert('Network error while sending OTP')
        } finally {
            setLoading(false)
        }
    }

    const verifyOTP = async () => {
        if (!otp) return alert('Enter the OTP')
        setLoading(true)
        try {
            const res = await fetch(`${BACKEND_URL}/verify-otp`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: formData.email, otp }),
            })
            const data = await res.json()
            if (res.ok) {
                localStorage.setItem('token', data.token)
                alert('Email verified successfully')
                nextStep()
            } else alert(data.error || 'Invalid OTP')
        } catch {
            alert('Network error while verifying OTP')
        } finally {
            setLoading(false)
        }
    }

    const nextStep = () => setStep(prev => Math.min(prev + 1, 4))
    const prevStep = () => setStep(prev => Math.max(prev - 1, 1))

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        localStorage.setItem('token', 'fake-token')
        router.push('/dashboard')
    }

    return (
        <section className="w-full min-h-screen bg-white text-gray-900 flex flex-col items-center justify-center px-4 py-10">
            <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 text-center text-gray-900"
            >
                Create Your <span className="text-gray-700">Guardrail Sentinel</span> Account
            </motion.h1>

            <div className="flex justify-center gap-2 mb-10">
                {[1, 2, 3, 4].map(num => (
                    <motion.div
                        key={num}
                        initial={false}
                        animate={{ width: step >= num ? 40 : 20, backgroundColor: step >= num ? '#111' : '#d1d5db' }}
                        transition={{ duration: 0.4 }}
                        className="h-2 rounded-full"
                    />
                ))}
            </div>

            <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-md bg-gray-100 p-8 rounded-3xl shadow-2xl border border-gray-200 flex flex-col gap-5 backdrop-blur-md"
            >
                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.4 }}
                            className="flex flex-col gap-4"
                        >
                            <input
                                type="text"
                                name="fullName"
                                placeholder="Full Name / Company"
                                value={formData.fullName}
                                onChange={handleChange}
                                className="px-4 py-3 rounded-xl bg-white border border-gray-300 focus:ring-2 focus:ring-gray-700 outline-none transition"
                                required
                            />
                            <input
                                type="email"
                                name="email"
                                placeholder="Email"
                                value={formData.email}
                                onChange={handleChange}
                                className="px-4 py-3 rounded-xl bg-white border border-gray-300 focus:ring-2 focus:ring-gray-700 outline-none transition"
                                required
                            />
                            {!otpSent ? (
                                <button
                                    type="button"
                                    onClick={requestOTP}
                                    className="rounded-[72px] px-6 py-3 bg-gray-900 text-white font-semibold hover:bg-gray-700 transition"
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
                                        onChange={e => setOtp(e.target.value)}
                                        className="px-4 py-3 rounded-xl bg-white border border-gray-300 focus:ring-2 focus:ring-gray-700 outline-none transition"
                                    />
                                    <button
                                        type="button"
                                        onClick={verifyOTP}
                                        className="rounded-[72px] px-6 py-3 bg-green-600 text-white font-semibold hover:bg-green-700 transition"
                                        disabled={loading}
                                    >
                                        {loading ? 'Verifying...' : 'Verify OTP'}
                                    </button>
                                </>
                            )}
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.4 }}
                            className="flex flex-col gap-4"
                        >
                            <textarea
                                name="purpose"
                                placeholder="Purpose of using Guardrail Sentinel"
                                value={formData.purpose}
                                onChange={handleChange}
                                className="px-4 py-3 rounded-xl bg-white border border-gray-300 focus:ring-2 focus:ring-gray-700 outline-none h-24 resize-none transition"
                                required
                            />
                            <input
                                type="number"
                                name="numUsers"
                                placeholder="Number of users"
                                value={formData.numUsers}
                                onChange={handleChange}
                                min={1}
                                className="px-4 py-3 rounded-xl bg-white border border-gray-300 focus:ring-2 focus:ring-gray-700 outline-none transition"
                                required
                            />
                            <div className="flex flex-col gap-2">
                                <span className="text-gray-700 font-semibold">Type of application:</span>
                                <label className="flex items-center gap-2 text-gray-600">
                                    <input
                                        type="radio"
                                        name="appType"
                                        value="Chatbot"
                                        checked={formData.appType === 'Chatbot'}
                                        onChange={handleChange}
                                    />
                                    Chatbot
                                </label>
                                <label className="flex items-center gap-2 text-gray-600">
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
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.4 }}
                            className="flex flex-col gap-3"
                        >
                            <h3 className="text-gray-800 font-bold text-lg">Review Your Information</h3>
                            <p><strong>Name / Company:</strong> {formData.fullName}</p>
                            <p><strong>Email:</strong> {formData.email}</p>
                            <p><strong>Purpose:</strong> {formData.purpose}</p>
                            <p><strong>Users:</strong> {formData.numUsers}</p>
                            <p><strong>App Type:</strong> {formData.appType}</p>
                        </motion.div>
                    )}

                    {step === 4 && (
                        <motion.div
                            key="step4"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                            className="text-center text-green-600"
                        >
                            <h3 className="text-2xl font-bold mb-2">Secure Signup Complete</h3>
                            <p>Your account is now protected with email verification.</p>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="flex justify-between mt-6">
                    {step > 1 && step < 4 && (
                        <button
                            type="button"
                            onClick={prevStep}
                            className="rounded-[72px] px-6 py-3 border border-gray-400 text-gray-700 hover:bg-gray-200 transition"
                        >
                            Back
                        </button>
                    )}
                    {step < 3 && otpSent && (
                        <button
                            type="button"
                            onClick={nextStep}
                            className="rounded-[72px] px-6 py-3 bg-gray-900 text-white hover:bg-gray-700 transition ml-auto"
                        >
                            Next
                        </button>
                    )}
                    {step === 3 && (
                        <button
                            type="submit"
                            className="rounded-[72px] px-6 py-3 bg-gray-900 text-white hover:bg-gray-700 transition ml-auto"
                        >
                            Submit
                        </button>
                    )}
                </div>
            </motion.form>
        </section>
    )
}

export default GetStartedMultiStep
