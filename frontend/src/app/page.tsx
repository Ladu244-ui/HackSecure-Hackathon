"use client";
import Link from "next/link";
import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  Zap,
  Lock,
  Eye,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  ChevronRight,
  Menu,
  X,
  Clock,
  DollarSign,
  Users,
  Layers,
  Activity,
  Sparkles
} from "lucide-react";

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const body = document.body;
    const html = document.documentElement;
    if (mobileMenuOpen) {
      body.classList.add("overflow-hidden");
      html.classList.add("overflow-hidden");
    } else {
      body.classList.remove("overflow-hidden");
      html.classList.remove("overflow-hidden");
    }
    return () => {
      body.classList.remove("overflow-hidden");
      html.classList.remove("overflow-hidden");
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const resetOverflow = () => {
      document.body.style.overflow = "auto";
      document.documentElement.style.overflow = "auto";
    };
    resetOverflow();
    window.addEventListener("resize", resetOverflow);
    window.addEventListener("orientationchange", resetOverflow);
    return () => {
      window.removeEventListener("resize", resetOverflow);
      window.removeEventListener("orientationchange", resetOverflow);
      document.body.style.overflow = "auto";
      document.documentElement.style.overflow = "auto";
    };
  }, []);

  const llms = [
    { name: "HealthBot", model: "GPT-4", securityScore: 90, threatLevel: "Low", threatsFound: 2, logoSrc: "/found_logos/openai.webp" },
    { name: "EduBot", model: "Claude", securityScore: 55, threatLevel: "Medium", threatsFound: 8, logoSrc: "/found_logos/anthropic.png" },
    { name: "CommerceBot", model: "Mistral", securityScore: 30, threatLevel: "High", threatsFound: 15, logoSrc: "/found_logos/mistral.png" },
    { name: "FinanceBot", model: "LLaMA-2", securityScore: 72, threatLevel: "Low", threatsFound: 3, logoSrc: "/found_logos/meta.png" },
    { name: "GovBot", model: "Grok", securityScore: 45, threatLevel: "Medium", threatsFound: 12, logoSrc: "/found_logos/grok.webp" }
  ];
  const metrics = [
    {
      title: "Real-Time Detection",
      value: "15ms",
      subtitle: "Average detection latency",
      icon: Activity,
      trend: { direction: "up", value: "2%", label: "since last hour" },
      featured: true,
      image: "https://source.unsplash.com/random/400x300?cybersecurity",
      gradient: "from-black/20 via-black/10 to-black/20"
    },
    {
      title: "Uptime",
      value: "99.9%",
      subtitle: "Monitoring & availability",
      icon: CheckCircle,
      trend: { direction: "up", value: "0.5%", label: "since last week" },
      featured: false,
      image: "https://source.unsplash.com/random/400x300?server",
      gradient: "from-black/20 via-black/10 to-black/20"
    },
    {
      title: "Cost Avoidance",
      value: "R2.5M",
      subtitle: "Average breach cost avoided",
      icon: DollarSign,
      trend: { direction: "up", value: "1.2%", label: "since last month" },
      featured: false,
      image: "/rev.png",
      gradient: "from-black/20 via-black/10 to-black/20"
    },
    {
      title: "Teams Protected",
      value: "150+",
      subtitle: "Active deployments",
      icon: Users,
      trend: { direction: "up", value: "5%", label: "since last quarter" },
      featured: false,
      image: "https://source.unsplash.com/random/400x300?team",
      gradient: "from-black/20 via-black/10 to-black/20"
    }
  ];

  const containerFade = {
    hidden: { opacity: 0, y: 8 },
    show: { opacity: 1, y: 0, transition: { staggerChildren: 0.06, when: "beforeChildren" } }
  };

  const cardVariant = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 160, damping: 18 } },
    hover: { scale: 1.02, boxShadow: "0 10px 30px rgba(16,24,40,0.08)" }
  };

  const sectionTitle = "text-2xl md:text-3xl font-semibold text-gray-800";

  const words = [
    { text: "Detection", color: "text-red-500" },
    { text: "Prediction", color: "text-green-500" },
    { text: "Prevention", color: "text-blue-500" }
  ];

  const [currentWord, setCurrentWord] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900 antialiased">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="/favicon.ico" alt="logo" width={34} height={34} />
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#trusted" className="text-sm text-gray-600 hover:text-gray-900">Trusted LLMs</a>
            <a href="#sandbox" className="text-sm text-gray-600 hover:text-gray-900">Sandbox</a>
            <a href="#insights" className="text-sm text-gray-600 hover:text-gray-900">Threat Insights</a>
            <a href="#features" className="text-sm text-gray-600 hover:text-gray-900">Features</a>
            <Link href="/login">
              <button className="ml-2 px-4 py-2 bg-gray-900 text-white rounded-full text-sm">Get Started</button>
            </Link>
          </div>
          <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(true)} aria-label="Open menu">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 md:hidden">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.28 }}
              className="absolute right-0 top-0 h-full w-full max-w-xs bg-white border-l border-gray-100 shadow-lg"
              ref={menuRef}
            >
              <div className="px-6 py-4 flex items-center justify-between border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-900 rounded-md flex items-center justify-center">
                    <Shield className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-semibold">Guardrail</span>
                </div>
                <button className="p-2" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="px-6 py-6 space-y-4">
                <a href="#trusted" className="block text-gray-700 text-lg" onClick={() => setMobileMenuOpen(false)}>Trusted LLMs</a>
                <a href="#sandbox" className="block text-gray-700 text-lg" onClick={() => setMobileMenuOpen(false)}>Sandbox</a>
                <a href="#insights" className="block text-gray-700 text-lg" onClick={() => setMobileMenuOpen(false)}>Threat Insights</a>
                <a href="#features" className="block text-gray-700 text-lg" onClick={() => setMobileMenuOpen(false)}>Features</a>
                <button className="w-full mt-4 px-4 py-2 bg-gray-900 text-white rounded-full">Get Started</button>
              </div>
            </motion.div>
            <motion.div className="absolute inset-0 bg-black/20" onClick={() => setMobileMenuOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero */}
      <header className="pt-28 pb-16">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <motion.div initial="hidden" animate="show" variants={containerFade} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <motion.div variants={cardVariant} className="space-y-6">
              <div className="inline-flex items-center gap-3 px-3 py-1 rounded-full bg-gray-100 border border-gray-200 text-sm">
                <CheckCircle className="w-4 h-4 text-green-600" />
                Trusted by top AI teams
              </div>
              <motion.h1 variants={cardVariant} className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
                AI That Protects AI Systems through{" "}
                <span className={`${words[currentWord].color} transition-colors duration-500`}>
                  {words[currentWord].text}
                </span>
              </motion.h1>
              <motion.p variants={cardVariant} className="text-gray-600 max-w-xl">
                Guardrail continuously monitors deployed LLMs, runs sandboxed verification, surfaces threat insights, and enforces adaptive defenses.
              </motion.p>
              <motion.div variants={cardVariant} className="flex gap-4">
                <a href="/sandbox" className="inline-flex items-center gap-2 px-5 py-3 bg-gray-900 text-white rounded-full text-sm">
                  Launch Sandbox
                  <ChevronRight className="w-4 h-4" />
                </a>
                <a href="#trusted" className="inline-flex items-center gap-2 px-5 py-3 border border-gray-200 rounded-full text-sm text-gray-700">
                  View Trusted LLMs
                </a>
              </motion.div>
            </motion.div>
            <motion.div variants={cardVariant} className="relative">
              <motion.div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-100 shadow" whileHover={{ scale: 1.01 }}>
                <div className="grid grid-cols-2 gap-4">
                  {llms.slice(0, 4).map((bot) => (
                    <div key={bot.name} className="flex items-center gap-3 p-2 bg-white rounded-lg border border-gray-100">
                      <div className="w-12 h-12 relative rounded-full overflow-hidden bg-gray-50 flex items-center justify-center">
                        <Image src={bot.logoSrc} alt={bot.name} fill style={{ objectFit: "cover" }} sizes="48px" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{bot.name}</div>
                        <div className="text-xs text-gray-500">{bot.model}</div>
                      </div>
                      <div className="ml-auto text-sm font-semibold text-gray-800">{bot.securityScore}%</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </header>

      {/* Main Sections */}
      <main className="max-w-7xl mx-auto px-6 md:px-12 pb-24">

        <section id="key-values" className="py-20 mt-12 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            {/* Header */}
            <div className="text-center mb-12">
              <h2 className={sectionTitle}>Key Metrics</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Real-time overview of security and performance metrics for your deployed LLMs.
              </p>
              <p className="text-sm text-gray-500 mt-2">Last updated: {new Date().toLocaleTimeString()}</p>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {metrics.map((metric, index) => {
                const Icon = metric.icon;
                const isUp = metric.trend.direction === 'up';
                const TrendIcon = isUp ? TrendingUp : TrendingDown;

                return (
                  <div
                    key={index}
                    className={`group relative rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 cursor-pointer ${metric.featured ? 'lg:col-span-1 ring-2 ring-green-500/50' : ''
                      }`}
                    style={{ minHeight: '320px' }}
                  >
                    {/* Background Image with Overlay */}
                    <div className="absolute inset-0">
                      <img
                        src={metric.image}
                        alt={metric.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                      />
                      {/* Gradient Overlays for better readability */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${metric.gradient}`}></div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
                    </div>

                    {/* Content */}
                    <div className="relative h-full p-6 flex flex-col justify-between">
                      {/* Top Section - Icon & Title */}
                      <div>
                        <div className="inline-flex items-center gap-2 px-3 py-2 bg-white/95 backdrop-blur-md rounded-lg shadow-lg">
                          <Icon className="w-5 h-5 text-gray-800" />
                          <span className="text-sm font-semibold text-gray-800">{metric.title}</span>
                        </div>

                        {metric.featured && (
                          <div className="mt-2 inline-block">
                            <span className="text-xs font-medium px-2 py-1 bg-green-500 text-white rounded-full">
                              Featured
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Bottom Section - Metrics */}
                      <div>
                        <div className="bg-white/95 backdrop-blur-md rounded-xl p-4 shadow-lg">
                          <div className="text-4xl font-bold text-gray-900 mb-1">
                            {metric.value}
                          </div>
                          <div className="text-sm text-gray-600 mb-3">
                            {metric.subtitle}
                          </div>

                          {/* Trend Indicator */}
                          <div className={`flex items-center gap-1 text-xs font-medium ${isUp ? 'text-green-600' : 'text-blue-600'
                            }`}>
                            <TrendIcon className="w-4 h-4" />
                            <span>{metric.trend.value} {metric.trend.label}</span>
                          </div>
                        </div>

                        {/* View Details Button */}
                        <button
                          className="mt-3 w-full py-2 text-sm font-medium text-white bg-gray-900/80 hover:bg-gray-900 backdrop-blur-sm rounded-lg transition-colors"
                          aria-label={`View details for ${metric.title}`}
                        >
                          View Details
                        </button>
                      </div>
                    </div>

                    {/* Hover Effect Glow */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                      <div className="absolute inset-0 bg-gradient-to-t from-blue-500/20 to-transparent"></div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Additional Info */}
            <div className="mt-12 text-center">
              <p className="text-sm text-gray-500">
                Data refreshes every 30 seconds. Click any metric to view detailed analytics.
              </p>
            </div>
          </div>
        </section>

        {/* Sandbox */}
        <section id="sandbox" className="py-18 mt-12">
          <motion.div initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className={sectionTitle}>Sandbox Verification</h2>
            <p className="text-gray-600 max-w-2xl">
              Run attacks, fuzz inputs, and validate model behavior in a fully isolated sandbox. Replay logs, compare deterministic outputs, and generate reproducible test cases for hardening models before deployment.
            </p>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3"><Layers className="w-6 h-6 text-gray-700" /><div className="font-medium">Isolated Runs</div></div>
                <p className="text-sm text-gray-600 mt-3">Execute model runs without external network access to guarantee reproducibility and safety.</p>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3"><Zap className="w-6 h-6 text-gray-700" /><div className="font-medium">Fuzz & Attack</div></div>
                <p className="text-sm text-gray-600 mt-3">Automated adversarial input generation to surface prompt injection vectors and data poisoning paths.</p>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3"><Sparkles className="w-6 h-6 text-gray-700" /><div className="font-medium">Replay & Audit</div></div>
                <p className="text-sm text-gray-600 mt-3">Full run logs, diffs, and audit trails for compliance and incident response.</p>
              </motion.div>
            </div>
          </motion.div>
        </section>



        {/* Features */}
        <section id="features" className="py-18 mt-12">
          <motion.div initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className={sectionTitle}>Key Features</h2>
            <p className="text-gray-600 max-w-2xl">A comprehensive suite of tools to secure, test, and verify AI models in production and pre-deployment environments.</p>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { icon: Lock, title: "Adaptive Security", desc: "Auto-updates defense rules for each model." },
                { icon: Clock, title: "Continuous Monitoring", desc: "Track AI behavior over time for anomalies." },
                { icon: Users, title: "Collaborative Testing", desc: "Multi-user sandbox access and audit." },
                { icon: DollarSign, title: "Cost Optimization", desc: "Detects inefficient computation and advises." }
              ].map((f) => (
                <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm" key={f.title}>
                  <div className="flex items-center gap-3"><f.icon className="w-6 h-6 text-gray-700" /><div className="font-medium">{f.title}</div></div>
                  <p className="text-sm text-gray-600 mt-3">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Trusted LLMs */}
        <section id="trusted" className="py-18 mt-12">
          <motion.div initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className={sectionTitle}>Trusted LLMs</h2>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              {llms.map((bot) => (
                <motion.div key={bot.name} whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-center gap-4">
                  <div className="w-12 h-12 relative rounded-full overflow-hidden bg-gray-50 flex items-center justify-center">
                    <Image src={bot.logoSrc} alt={bot.name} fill style={{ objectFit: "cover" }} sizes="48px" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{bot.name}</div>
                    <div className="text-xs text-gray-500">{bot.model}</div>
                    <div className="text-sm font-semibold text-gray-800 mt-1">{bot.securityScore}% Secure</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-100 py-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-semibold">Guardrail</div>
              <div className="text-sm text-gray-500">AI security & verification</div>
            </div>
          </div>
          <div className="text-sm text-gray-500">© {new Date().getFullYear()} Guardrail. All rights reserved.</div>
          <div className="flex items-center gap-4 text-gray-500">
            <a href="#trusted" className="hover:text-gray-800"><CheckCircle className="w-5 h-5" /></a>
            <a href="#insights" className="hover:text-gray-800"><AlertTriangle className="w-5 h-5" /></a>
            <a href="#sandbox" className="hover:text-gray-800"><Shield className="w-5 h-5" /></a>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 10px; height: 10px; }
        ::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.08); border-radius: 999px; }
        ::-webkit-scrollbar-track { background: transparent; }
      `}</style>
    </div>
  );
}
