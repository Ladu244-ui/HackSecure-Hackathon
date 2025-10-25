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
  const [scrollDir, setScrollDir] = useState<'up' | 'down'>('up');
  const [scrollY, setScrollY] = useState(0);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let lastScroll = window.scrollY;

    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setScrollDir(currentScroll > lastScroll ? 'down' : 'up');
      setScrollY(currentScroll);
      lastScroll = currentScroll;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const shrink = scrollY > 50;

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
    { name: "GovBot", model: "Grok", securityScore: 45, threatLevel: "Medium", threatsFound: 12, logoSrc: "/found_logos/grok.webp" },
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
  const strengths = [
    { title: "Encryption", image: "/value_section/encryp.png" },
    { title: "Sandbox", image: "/value_section/sandbox.png" },
    { title: "Confidence", image: "/value_section/confiden.png" },
    { title: "Real-Time Analysis", video: "/value_section/" },
    { title: "Reinforcement Learning", image: "/value_section/Reinforcement_learning_diagram.svg" }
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

      <AnimatePresence>
        {scrollDir === 'up' && (
          <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            exit={{ y: -100 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className={`fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm`}
            style={{ height: shrink ? 56 : 80 }}
          >
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-full">
              <div className="flex items-center gap-3">
                <Image src="/favicon.ico" alt="logo" width={34} height={34} />
              </div>
              <div className="hidden md:flex items-center gap-8">
                <a href="#trusted" className="text-sm text-gray-600 hover:text-gray-900">API</a>
                <a href="#trusted" className="text-sm text-gray-600 hover:text-gray-900">Docs</a>
                <a href="#sandbox" className="text-sm text-gray-600 hover:text-gray-900">Support</a>
                <Link href="/login">
                  <button className="ml-2 px-4 py-2 bg-gray-900 text-white rounded-full text-sm">Get Started</button>
                </Link>
              </div>
              <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(true)} aria-label="Open menu">
                <Menu className="w-6 h-6" />
              </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 md:hidden">
                  <motion.div
                    initial={{ x: "100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "100%" }}
                    transition={{ type: "tween", duration: 0.28 }}
                    className="absolute right-0 top-0 h-full w-full max-w-xs bg-white "
                    ref={menuRef}
                  >
                    <div className="px-6 py-4 flex items-center justify-between border-b border-gray-100">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gray-900 rounded-md flex items-center justify-center">
                          <Image src="/favicon.ico" alt="logo" width={16} height={16} />
                        </div>
                        <span className="font-semibold">Guardrail</span>
                      </div>
                      <button className="p-2" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="px-6 py-6 space-y-4">
                      <a href="#trusted" className="block text-gray-700 text-lg" onClick={() => setMobileMenuOpen(false)}>API</a>
                      <a href="#trusted" className="block text-gray-700 text-lg" onClick={() => setMobileMenuOpen(false)}>Docs</a>
                      <a href="#sandbox" className="block text-gray-700 text-lg" onClick={() => setMobileMenuOpen(false)}>Support</a>
                      <button className="w-full mt-4 px-4 py-2 bg-gray-900 text-white rounded-full">Get Started</button>
                    </div>
                  </motion.div>
                  <motion.div className="absolute inset-0 bg-black/20" onClick={() => setMobileMenuOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.nav>
        )}
      </AnimatePresence>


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

        <section id="key-values" className="py-20 bg-gray-100 rounded-3xl md:rounded-[60px] px-4 md:px-12">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">Key Metrics</h2>
              <p className="text-gray-600 max-w-2xl mx-auto mt-2">
                Real-time overview of security and performance metrics for your deployed LLMs.
              </p>
              <p className="text-sm text-gray-500 mt-1">Last updated: {new Date().toLocaleTimeString()}</p>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {metrics.map((metric, index) => {
                const Icon = metric.icon;
                const isUp = metric.trend.direction === 'up';
                const TrendIcon = isUp ? TrendingUp : TrendingDown;

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="bg-white rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-gray-100 rounded-lg">
                        <Icon className="w-6 h-6 text-gray-700" />
                      </div>
                      <span className="font-semibold text-gray-800">{metric.title}</span>
                    </div>
                    <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">{metric.value}</div>
                    <div className="text-sm text-gray-500 mb-3">{metric.subtitle}</div>
                    <div className={`flex items-center gap-1 text-sm font-medium ${isUp ? 'text-green-600' : 'text-blue-600'}`}>
                      <TrendIcon className="w-4 h-4" />
                      <span>{metric.trend.value} {metric.trend.label}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>


        <section id="why-guardrail" className="relative py-28 bg-white overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative z-10 text-center px-6"
          >
            {/* Gradient Title */}
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-500 via-pink-500 to-purple-500">
              Why Guardrail is Different
            </h1>
            {/* Soft Animated Line */}
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="mx-auto mt-10 w-64 h-[3px] rounded-full bg-gradient-to-r from-pink-400 via-blue-400 to-purple-400"
            />
          </motion.div>
        </section>

        <section id="encryption" className="py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative w-full min-h-[340px] md:min-h-[500px] flex items-center justify-center rounded-3xl overflow-hidden"
          >
            <img
              src="/value_section/encryp.png"
              alt="Encryption"
              className="absolute inset-0 w-full h-full object-cover object-center filter brightness-100 transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/30"></div>
            <div className="relative z-10 max-w-6xl text-center px-6 md:px-12 text-white">
              <div className="inline-flex items-center gap-3 px-5 py-3 bg-black/50 backdrop-blur-md rounded-full mb-6 text-lg md:text-xl">
                <Shield className="w-7 h-7" />
                <span className="font-semibold">Encryption</span>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="sandbox" className="py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex flex-col md:flex-row items-center justify-between gap-10 rounded-3xl overflow-hidden"
          >
            <div className="flex-1 text-left px-6 md:px-12">
              <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
                Sandbox in Cybersecurity
              </h2>
              <p className="text-lg md:text-xl text-gray-700 max-w-xl mb-4">
                Guardrail isolates every AI interaction inside a secure sandboxed environment
                a digital containment layer where untrusted inputs are executed, analyzed, and
                verified before touching production systems.
              </p>
            </div>

            <div className="flex-1 flex justify-center">
              <motion.img
                src="/value_section/sandbox.png"
                alt="Sandbox"
                className="w-full max-w-xl h-auto object-contain rounded-3xl transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
            </div>
          </motion.div>
        </section>

        <section id="reinforcement-learning" className="py-24 bg-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 md:px-12"
          >
            <div className="w-full md:w-1/2 flex justify-center">
              <img
                src="/value_section/Reinforcement_learning_diagram.svg"
                alt="Reinforcement Learning"
                className="w-full max-w-[500px] h-auto object-contain transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
            </div>

            <div className="w-full md:w-1/2 mt-12 md:mt-0 md:pl-12 text-center md:text-left">
              <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
                Reinforcement Learning that Evolves with Every Threat
              </h2>
              <p className="text-lg md:text-xl text-gray-700 max-w-xl mb-4">
                Guardrail continuously learns from evolving attack vectors, adapting defense
                mechanisms in real time. By applying reinforcement learning.
              </p>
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
