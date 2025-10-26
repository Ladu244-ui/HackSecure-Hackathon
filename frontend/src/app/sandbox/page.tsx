'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { Loader2, Mail, User, Lock, Facebook, Chrome } from 'lucide-react'

const BACKEND_URL = 'https://node-mail-seven.vercel.app'

export default function GetStartedMultiStep() {
    const router = useRouter()
    const [step, setStep] = useState(1)
    const [otpSent, setOtpSent] = useState(false)
    const [otp, setOtp] = useState('')
    const [loading, setLoading] = useState(false)
    const [twoFAEnabled, setTwoFAEnabled] = useState(false)
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        purpose: '',
        numUsers: 1,
        appType: 'Chatbot'
    })

    useEffect(() => {
        if (!formData.email) return
        const fetchStatus = async () => {
            try {
                const res = await fetch(`${BACKEND_URL}/user-status?email=${formData.email}`)
                const data = await res.json()
                if (res.ok) setTwoFAEnabled(data.twoFAEnabled)
            } catch { }
        }
        fetchStatus()
    }, [formData.email])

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
                body: JSON.stringify({ email: formData.email, purpose: 'signup' })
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
                body: JSON.stringify({ email: formData.email, otp })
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

    const toggleTwoFA = async () => {
        if (!twoFAEnabled) {
            try {
                const res = await fetch(`${BACKEND_URL}/request-otp`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email: formData.email, purpose: '2fa' })
                })
                const data = await res.json()
                if (res.ok) alert('OTP sent to enable 2FA')
            } catch { }
        } else {
            try {
                const res = await fetch(`${BACKEND_URL}/disable-2fa`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email: formData.email })
                })
                if (res.ok) setTwoFAEnabled(false)
            } catch { }
        }
    }

    const nextStep = () => setStep(prev => Math.min(prev + 1, 4))
    const prevStep = () => setStep(prev => Math.max(prev - 1, 1))

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setTimeout(() => {
            localStorage.setItem('token', 'fake-token')
            router.push('/dashboard')
            setLoading(false)
        }, 1500)
    }

    const handleSocialLogin = (provider: string) => {
        alert(`Signing up with ${provider}`)
    }

    return (
        <section className="w-full min-h-screen bg-white text-gray-900 flex flex-col items-center justify-center px-4 py-10">
            <motion.h1
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-center text-black"
            >
                Create <span className="text-gray-700">Guardrail</span> Account
            </motion.h1>

            <div className="flex justify-center gap-2 mb-10">
                {[1, 2, 3, 4].map(num => (
                    <motion.div
                        key={num}
                        initial={false}
                        animate={{
                            width: step >= num ? 40 : 20,
                            backgroundColor: step >= num ? '#111' : '#d1d5db'
                        }}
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
                            <div className="relative">
                                <User className="absolute left-3 top-3.5 text-gray-400" size={18} />
                                <input
                                    type="text"
                                    name="fullName"
                                    placeholder="Full Name / Company"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    className="pl-10 pr-4 py-3 rounded-xl bg-white border border-gray-300 focus:ring-2 focus:ring-gray-700 outline-none w-full transition"
                                    required
                                />
                            </div>

                            <div className="relative">
                                <Mail className="absolute left-3 top-3.5 text-gray-400" size={18} />
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="pl-10 pr-4 py-3 rounded-xl bg-white border border-gray-300 focus:ring-2 focus:ring-gray-700 outline-none w-full transition"
                                    required
                                />
                            </div>

                            {!otpSent ? (
                                <button
                                    type="button"
                                    onClick={requestOTP}
                                    className="rounded-[72px] px-6 py-3 bg-gray-900 text-white font-semibold hover:bg-gray-700 transition flex items-center justify-center"
                                    disabled={loading}
                                >
                                    {loading ? <Loader2 className="animate-spin" size={20} /> : 'Send OTP'}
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
                                        className="rounded-[72px] px-6 py-3 bg-green-600 text-white font-semibold hover:bg-green-700 transition flex items-center justify-center"
                                        disabled={loading}
                                    >
                                        {loading ? <Loader2 className="animate-spin" size={20} /> : 'Verify OTP'}
                                    </button>
                                </>
                            )}

                            <div className="flex items-center justify-center gap-4 mt-4">
                                <button
                                    type="button"
                                    onClick={() => handleSocialLogin('Google')}
                                    className="flex items-center gap-2 border border-gray-300 px-4 py-2 rounded-full hover:bg-gray-200 transition"
                                >
                                    <Chrome size={18} /> Google
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleSocialLogin('Facebook')}
                                    className="flex items-center gap-2 border border-gray-300 px-4 py-2 rounded-full hover:bg-gray-200 transition"
                                >
                                    <Facebook size={18} /> Facebook
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.4 }}
                            className="flex flex-col gap-4 bg-white p-5 rounded-2xl shadow-sm border border-gray-100 max-w-md mx-auto w-full"
                        >
                            <h3 className="text-lg font-semibold text-black text-center mb-1">
                                Setup Your Guardrail Sentinel
                            </h3>

                            <div className="flex flex-col gap-1">
                                <span className="text-gray-800 font-medium text-sm">Purpose of Use</span>
                                <select
                                    name="purpose"
                                    value={formData.purpose}
                                    onChange={handleChange}
                                    className="px-3 py-2 rounded-lg bg-gray-50 border border-gray-300 focus:ring-2 focus:ring-gray-800 outline-none transition w-full text-sm"
                                    required
                                >
                                    <option value="">Select purpose</option>
                                    <option value="Security Monitoring">Security Monitoring</option>
                                    <option value="Data Guardrail">Data Guardrail</option>
                                    <option value="Compliance Automation">Compliance Automation</option>
                                    <option value="LLM Safety Layer">LLM Safety Layer</option>
                                </select>
                            </div>

                            <div className="flex flex-col gap-1">
                                <span className="text-gray-800 font-medium text-sm">Expected Users</span>
                                <input
                                    type="range"
                                    name="numUsers"
                                    min={1}
                                    max={1000}
                                    step={10}
                                    value={formData.numUsers}
                                    onChange={handleChange}
                                    className="w-full accent-gray-800"
                                />
                                <span className="text-xs text-gray-600 text-right">≈ {formData.numUsers} users</span>
                            </div>

                            <div className="flex flex-col gap-2">
                                <span className="text-gray-800 font-medium text-sm">Application Type</span>
                                <div className="grid grid-cols-2 gap-2">
                                    {['Chatbot', 'RAG App', 'Agentic Workflow', 'Edge AI'].map((type) => (
                                        <button
                                            key={type}
                                            type="button"
                                            onClick={() => handleChange({ target: { name: 'appType', value: type } })}
                                            className={`p-2.5 rounded-lg border text-xs font-medium transition ${formData.appType === type
                                                ? 'bg-gray-900 text-white border-gray-900'
                                                : 'bg-gray-50 text-gray-700 border-gray-300 hover:bg-gray-100'
                                                }`}
                                        >
                                            {type}
                                        </button>
                                    ))}
                                </div>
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
                            className="flex flex-col gap-5 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm max-w-md mx-auto w-full"
                        >
                            <h3 className="text-base font-semibold text-black text-center">Review Setup</h3>
                            <div className="space-y-2 text-black text-sm">
                                <p><strong>Purpose:</strong> {formData.purpose}</p>
                                <p><strong>Users:</strong> {formData.numUsers}</p>
                                <p><strong>App Type:</strong> {formData.appType}</p>
                                <p><strong>Two-Factor Enabled:</strong> {twoFAEnabled ? 'Yes' : 'No'}</p>
                            </div>
                            <button
                                type="button"
                                onClick={toggleTwoFA}
                                className="rounded-full px-6 py-2 bg-gray-900 text-white hover:bg-gray-700 transition w-full mt-2"
                            >
                                {twoFAEnabled ? 'Disable 2FA' : 'Enable 2FA'}
                            </button>
                        </motion.div>
                    )}

                    {step === 4 && (
                        <motion.div
                            key="step4"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                            className="flex flex-col items-center text-center bg-white p-6 rounded-2xl border border-gray-200 shadow-sm max-w-md mx-auto w-full"
                        >
                            <h3 className="text-xl font-semibold text-black mb-1">Setup Complete</h3>
                            <p className="text-sm text-gray-800">Your Guardrail Sentinel is ready for deployment and verification.</p>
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
                            className="rounded-[72px] px-6 py-3 bg-gray-900 text-white hover:bg-gray-700 transition ml-auto flex items-center justify-center"
                            disabled={loading}
                        >
                            {loading ? <Loader2 className="animate-spin" size={20} /> : 'Submit'}
                        </button>
                    )}
                </div>
            </motion.form>
        </section>
    )
}
