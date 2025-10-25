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
    {
      name: "HealthBot",
      model: "GPT-4",
      securityScore: 90,
      threatLevel: "Low",
      threatsFound: 2,
      logoSrc: "/found_logos/openai.webp"
    },
    {
      name: "EduBot",
      model: "Claude",
      securityScore: 55,
      threatLevel: "Medium",
      threatsFound: 8,
      logoSrc: "/found_logos/anthropic.png"
    },
    {
      name: "CommerceBot",
      model: "Mistral",
      securityScore: 30,
      threatLevel: "High",
      threatsFound: 15,
      logoSrc: "/found_logos/mistral.png"
    },
    {
      name: "FinanceBot",
      model: "LLaMA-2",
      securityScore: 72,
      threatLevel: "Low",
      threatsFound: 3,
      logoSrc: "/found_logos/meta.png"
    },
    {
      name: "GovBot",
      model: "Grok",
      securityScore: 45,
      threatLevel: "Medium",
      threatsFound: 12,
      logoSrc: "/found_logos/grok.webp"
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

  return (
    <div className="min-h-screen bg-white text-gray-900 antialiased">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-semibold">Guardrail</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#trusted" className="text-sm text-gray-600 hover:text-gray-900">Trusted LLMs</a>
            <a href="#sandbox" className="text-sm text-gray-600 hover:text-gray-900">Sandbox</a>
            <a href="#insights" className="text-sm text-gray-600 hover:text-gray-900">Threat Insights</a>
            <a href="#features" className="text-sm text-gray-600 hover:text-gray-900">Features</a>
            <Link href="/login">
              <button className="ml-2 px-4 py-2 bg-gray-900 text-white rounded-full text-sm">
                Get Started
              </button>
            </Link>
          </div>

          <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(true)} aria-label="Open menu">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 md:hidden"
          >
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

      <header className="pt-28 pb-16">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <motion.div initial="hidden" animate="show" variants={containerFade} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <motion.div variants={cardVariant} className="space-y-6">
              <div className="inline-flex items-center gap-3 px-3 py-1 rounded-full bg-gray-100 border border-gray-200 text-sm">
                <CheckCircle className="w-4 h-4 text-green-600" />
                Trusted by top AI teams
              </div>
              <motion.h1 variants={cardVariant} className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
                Protect Your AI. Verify Every Inference.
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

      <main className="max-w-7xl mx-auto px-6 md:px-12 pb-24">
        <section id="trusted" className="py-12">
          <motion.h2 initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className={sectionTitle}>
            Trusted LLMs
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-gray-600 max-w-2xl">
            Models currently monitored and sandbox-verified by Guardrail. Click any card to preview its latest threat insights and sandbox run history.
          </motion.p>

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={containerFade} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {llms.map((bot) => (
              <motion.div key={bot.name} variants={cardVariant} whileHover="hover" className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 relative rounded-lg overflow-hidden bg-gray-50 flex-shrink-0">
                    <Image src={bot.logoSrc} alt={bot.name} fill style={{ objectFit: "cover" }} sizes="56px" />
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-gray-900">{bot.name}</div>
                    <div className="text-sm text-gray-500">{bot.model}</div>
                  </div>
                  <div className="ml-auto text-right">
                    <div className="text-sm font-semibold text-gray-900">{bot.securityScore}%</div>
                    <div className={`text-xs font-medium ${bot.threatLevel === "Low" ? "text-green-600" : bot.threatLevel === "Medium" ? "text-yellow-600" : "text-red-600"}`}>
                      {bot.threatLevel}
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span>{bot.threatsFound} threats</span>
                  </div>
                  <div className="flex items-center gap-2 justify-end">
                    <Users className="w-4 h-4 text-gray-400" />
                    <span>monitored</span>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <a href="#insights" className="text-sm text-gray-700 underline">View insights</a>
                  <button className="px-3 py-1 text-sm bg-gray-100 rounded-full border border-gray-200">Details</button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        <section id="sandbox" className="py-18 mt-12">
          <motion.div initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className={sectionTitle}>Sandbox Verification</h2>
            <p className="text-gray-600 max-w-2xl">
              Run attacks, fuzz inputs, and validate model behavior in a fully isolated sandbox. Replay logs, compare deterministic outputs, and generate reproducible test cases for hardening models before deployment.
            </p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3">
                  <Layers className="w-6 h-6 text-gray-700" />
                  <div className="font-medium">Isolated Runs</div>
                </div>
                <p className="text-sm text-gray-600 mt-3">Execute model runs without external network access to guarantee reproducibility and safety.</p>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3">
                  <Zap className="w-6 h-6 text-gray-700" />
                  <div className="font-medium">Fuzz & Attack</div>
                </div>
                <p className="text-sm text-gray-600 mt-3">Automated adversarial input generation to surface prompt injection vectors and data poisoning paths.</p>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-6 h-6 text-gray-700" />
                  <div className="font-medium">Replay & Audit</div>
                </div>
                <p className="text-sm text-gray-600 mt-3">Full run logs, diffs, and audit trails for compliance and incident response.</p>
              </motion.div>
            </div>
          </motion.div>
        </section>

        <section id="insights" className="py-18 mt-12">
          <motion.div initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className={sectionTitle}>Threat Insights</h2>
            <p className="text-gray-600 max-w-2xl">
              High-fidelity analytics combining behavioral telemetry, anomaly scoring, and attack attribution to prioritize remediation and hardening.
            </p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-6 h-6 text-gray-700" />
                  <div className="font-medium">Anomaly Scoring</div>
                </div>
                <p className="text-sm text-gray-600 mt-3">Continuous scoring for unusual model outputs or pattern shifts.</p>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-6 h-6 text-gray-700" />
                  <div className="font-medium">Incident Prioritization</div>
                </div>
                <p className="text-sm text-gray-600 mt-3">Rank incidents by impact, exploitability, and business risk.</p>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3">
                  <Lock className="w-6 h-6 text-gray-700" />
                  <div className="font-medium">Remediation Planner</div>
                </div>
                <p className="text-sm text-gray-600 mt-3">Actionable steps and suggested configurations to reduce attack surface.</p>
              </motion.div>
            </div>
          </motion.div>
        </section>

        <section id="features" className="py-18 mt-12">
          <motion.div initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className={sectionTitle}>Security Overview</h2>
            <p className="text-gray-600 max-w-2xl">
              Unified visibility, fast detection, and automated containment across your deployed LLMs.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3">
                  <Activity className="w-5 h-5 text-gray-700" />
                  <div className="text-sm font-medium">Real-Time Detection</div>
                </div>
                <div className="mt-3 text-lg font-semibold">15ms</div>
                <div className="text-xs text-gray-500">Average detection latency</div>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-gray-700" />
                  <div className="text-sm font-medium">Uptime</div>
                </div>
                <div className="mt-3 text-lg font-semibold">99.9%</div>
                <div className="text-xs text-gray-500">Monitoring & availability</div>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3">
                  <DollarSign className="w-5 h-5 text-gray-700" />
                  <div className="text-sm font-medium">Cost Avoidance</div>
                </div>
                <div className="mt-3 text-lg font-semibold">$2.5M</div>
                <div className="text-xs text-gray-500">Average breach cost avoided</div>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-gray-700" />
                  <div className="text-sm font-medium">Teams Protected</div>
                </div>
                <div className="mt-3 text-lg font-semibold">150+</div>
                <div className="text-xs text-gray-500">Active deployments</div>
              </motion.div>
            </div>
          </motion.div>
        </section>
      </main>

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
