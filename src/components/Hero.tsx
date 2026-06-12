import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Download, 
  ShieldCheck, 
  WifiOff, 
  Smartphone, 
  Sparkles,
  Search,
  Key,
  FileText,
  Clock,
  Activity,
  Zap,
  CheckCircle2,
  Lock,
  Menu,
  X
} from 'lucide-react';

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Hero({ onScrollToSection }: HeroProps) {
  const [activeScreen, setActiveScreen] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Rotate screen previews on the phone mockup
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveScreen((prev) => (prev + 1) % 3);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const screens = [
    {
      title: "Key Forge Safe",
      subtitle: "Randomized Strength",
      icon: <Key className="w-8 h-8 text-indigo-500" />,
      content: (
        <div className="space-y-4">
          <div className="bg-slate-900/90 rounded-xl p-3 border border-indigo-500/20 text-center font-mono text-sm tracking-wider text-emerald-400 font-semibold shadow-inner">
            Kj9#mP!9L2$xQ9v
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-[11px] text-slate-400 font-mono">
              <span>Entropy Strength</span>
              <span className="text-emerald-400 font-bold">Military Grade</span>
            </div>
            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-emerald-400 rounded-full" 
                initial={{ width: 0 }}
                animate={{ width: "95%" }}
                transition={{ duration: 1 }}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-300">
            <div className="flex items-center gap-1 bg-slate-800/60 p-1.5 rounded-lg">
              <CheckCircle2 className="w-3 h-3 text-indigo-400" />
              <span>Symbols ✅</span>
            </div>
            <div className="flex items-center gap-1 bg-slate-800/60 p-1.5 rounded-lg">
              <CheckCircle2 className="w-3 h-3 text-indigo-400" />
              <span>Uppercase ✅</span>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "PDF to Text Engine",
      subtitle: "Instant Document OCR",
      icon: <FileText className="w-8 h-8 text-indigo-500" />,
      content: (
        <div className="space-y-3">
          <div className="border border-dashed border-indigo-500/30 rounded-lg p-3 text-center bg-indigo-500/5 relative overflow-hidden">
            <motion.div 
              className="absolute left-0 right-0 h-0.5 bg-indigo-500/80 shadow-md shadow-indigo-500"
              animate={{ y: [0, 60, 0] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
            />
            <FileText className="w-6 h-6 text-slate-400 mx-auto mb-1 animate-pulse" />
            <span className="text-[10px] text-slate-400 block">Extracting Contract.pdf...</span>
          </div>
          <div className="bg-slate-900/80 p-2 rounded text-[10px] font-mono whitespace-nowrap overflow-hidden text-slate-300 border border-slate-700/50">
            {"[OCR RESULT]: Agreement made this..."}
          </div>
        </div>
      )
    },
    {
      title: "Image Optimizer",
      subtitle: "Lossless Smart Compress",
      icon: <Sparkles className="w-8 h-8 text-indigo-500" />,
      content: (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2 text-center text-[11px]">
            <div className="bg-slate-800/80 p-2 rounded-lg border border-slate-700">
              <span className="text-slate-400 font-mono block">Original</span>
              <span className="font-semibold text-rose-400 text-xs">4.8 MB</span>
            </div>
            <div className="bg-indigo-950/40 p-2 rounded-lg border border-indigo-900/40">
              <span className="text-indigo-300 font-mono block">Optimized</span>
              <span className="font-bold text-emerald-400 text-xs">840 KB</span>
            </div>
          </div>
          <div className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-lg p-2 text-center font-bold text-xs flex justify-center items-center gap-1">
            <Zap className="w-3 h-3 text-emerald-400" />
            <span>82.5% Smaller Size</span>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="relative overflow-hidden bg-slate-50 min-h-screen flex flex-col justify-between">
      {/* Dynamic Ambient Background Elements */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-400/10 rounded-full filter blur-3xl animate-pulse -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-[400px] h-[400px] bg-blue-300/10 rounded-full filter blur-3xl pointer-events-none" />

      {/* Header / Navbar */}
      <header className="relative z-50 w-full max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-500 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-indigo-600/30">
            Q
          </div>
          <div>
            <span className="font-bold text-slate-900 text-base sm:text-lg tracking-tight">Quantum Software Limited</span>
            <span className="text-indigo-600 font-extrabold text-[11px] block -mt-1 uppercase tracking-wider">Smart ToolBox Elite</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <button onClick={() => onScrollToSection('features')} className="hover:text-indigo-600 transition">Features</button>
          <button onClick={() => onScrollToSection('demo')} className="hover:text-indigo-600 transition">Interactive Demo</button>
          <button onClick={() => onScrollToSection('privacy')} className="hover:text-indigo-600 transition">Privacy Policy</button>
          <button onClick={() => onScrollToSection('contact')} className="hover:text-indigo-600 transition">Contact Info</button>
        </nav>

        {/* Action Button */}
        <div className="hidden md:flex items-center gap-3">
          <button 
            onClick={() => onScrollToSection('demo')} 
            className="text-indigo-600 hover:text-indigo-700 font-semibold text-sm px-4 py-2 rounded-lg transition"
          >
            Try Online Tools
          </button>
          <button 
            onClick={() => onScrollToSection('download')} 
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm px-5 py-2.5 rounded-xl shadow-md shadow-indigo-600/25 transition flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Install App</span>
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button 
          className="md:hidden p-2 text-slate-600 hover:text-slate-900"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-6 right-6 z-50 bg-white shadow-2xl rounded-2xl p-5 border border-slate-100 flex flex-col gap-4 md:hidden"
          >
            <button 
              onClick={() => { onScrollToSection('features'); setMobileMenuOpen(false); }} 
              className="text-left py-2 font-semibold text-slate-700 hover:text-indigo-600"
            >
              Key Features
            </button>
            <button 
              onClick={() => { onScrollToSection('demo'); setMobileMenuOpen(false); }} 
              className="text-left py-2 font-semibold text-slate-700 hover:text-indigo-600"
            >
              Interactive Playground
            </button>
            <button 
              onClick={() => { onScrollToSection('privacy'); setMobileMenuOpen(false); }} 
              className="text-left py-2 font-semibold text-slate-700 hover:text-indigo-600"
            >
              Privacy Policy
            </button>
            <button 
              onClick={() => { onScrollToSection('contact'); setMobileMenuOpen(false); }} 
              className="text-left py-2 font-semibold text-slate-700 hover:text-indigo-600"
            >
              Developer Contact
            </button>
            <div className="h-px bg-slate-100 my-1" />
            <button 
              onClick={() => { onScrollToSection('download'); setMobileMenuOpen(false); }} 
              className="bg-indigo-600 text-white font-bold py-3 rounded-xl shadow-lg flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Download Elite APK</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Body */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-6 pt-10 pb-16 md:pt-16 md:pb-24 grid md:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column Text details */}
        <div id="hero-left-content" className="md:col-span-7 space-y-8 text-center md:text-left">
          
          {/* Tag Pill */}
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100/80 px-4 py-1.5 rounded-full select-none justify-center md:justify-start">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            <span className="text-indigo-700 font-bold text-xs uppercase tracking-wider">Ultimate Utility Suite</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.2] tracking-tight">
            Smart ToolBox <br />
            <span className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-blue-600 bg-clip-text text-transparent">
              Elite by Quantum
            </span>
          </h1>

          {/* Paragraph */}
          <p className="text-lg text-slate-600 max-w-xl mx-auto md:mx-0 font-medium leading-relaxed">
            The ultimate suite of offline-first utilities for your daily workflow. Convert documents, generate secure credentials, target compression, and track micro-goals instantly and locally on your phone.
          </p>

          {/* Value Highlights */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-3 text-sm font-semibold text-slate-500">
            <div className="flex items-center gap-1.5">
              <WifiOff className="w-4 h-4 text-emerald-500" />
              <span>100% Offline (No Server Logs)</span>
            </div>
            <div className="hidden sm:block text-slate-300">•</div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>AdMob & AppLovin Audited</span>
            </div>
          </div>

          {/* Download Badges Row */}
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-2">
            
            {/* Google Play Button */}
            <a 
              href="https://play.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-slate-900 border border-slate-800 hover:bg-slate-950 text-white px-6 py-3 rounded-2xl flex items-center justify-center gap-3 shadow-xl hover:shadow-2xl transition hover:-translate-y-0.5"
            >
              <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M5.25 2.25c-.104 0-.205.008-.303.024l10.285 10.285 3.518-3.518-13.111-7.491c-.147-.084-.287-.1-.389-.1zm-1.127.568A1.493 1.493 0 0 0 4 3.75v16.5c0 .351.12.673.323.932L14.004 12 4.123 2.818zm11.13 10.114L4.968 23.217c.091.012.185.018.282.018.102 0 .243-.016.389-.1l13.112-7.491-3.518-3.518-.003.006zM15 12l4.636-4.636 1.832 1.047c.703.402.703 1.054 0 1.455l-1.832 1.047L15 12z"/>
              </svg>
              <div className="text-left leading-none">
                <span className="text-[10px] text-slate-400 font-medium block">GET IT ON</span>
                <span className="text-base font-bold tracking-tight">Google Play</span>
              </div>
            </a>

            {/* APKPure Button */}
            <a 
              href="https://apkpure.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-800 border-2 border-slate-200/80 px-6 py-3 rounded-2xl flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transition hover:-translate-y-0.5"
            >
              <Smartphone className="w-6 h-6 text-indigo-600" />
              <div className="text-left leading-none">
                <span className="text-[10px] text-slate-500 font-medium block font-bold">OPEN IN APKPURE</span>
                <span className="text-base font-bold tracking-tight text-slate-800">APKPure Website</span>
              </div>
            </a>
          </div>

        </div>

        {/* Right Column Screen Simulator */}
        <div id="hero-right-simulator" className="md:col-span-5 flex justify-center">
          <div className="relative">
            {/* Glowing Backdrop behind device mockup */}
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-blue-500/10 rounded-[48px] filter blur-xl scale-95" />

            {/* Simulated Android Device */}
            <div className="relative w-72 h-[580px] bg-slate-950 rounded-[42px] border-[8px] border-slate-800 shadow-2xl overflow-hidden flex flex-col justify-between">
              
              {/* Camera notch / Speaker */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-2xl z-30 flex items-center justify-center">
                <div className="w-12 h-1 bg-slate-900 rounded-full mb-1" />
                <div className="absolute right-6 top-[7px] w-2 h-2 rounded-full bg-slate-900" />
              </div>

              {/* Status bar */}
              <div className="relative z-20 px-6 pt-9 pb-2 flex justify-between items-center bg-slate-900/45 text-white text-[10px] font-mono">
                <span>05:24 AM ⌚</span>
                <div className="flex items-center gap-1.5">
                  <span className="text-emerald-400">Offline mode 🛡️</span>
                  <span>🔋 98%</span>
                </div>
              </div>

              {/* Dynamic Screen Slideshow */}
              <div className="flex-grow bg-slate-900 px-4 py-3 flex flex-col relative overflow-hidden text-white">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeScreen}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col h-full justify-between"
                  >
                    {/* App Bar inside Screen Mockup */}
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                      <div className="flex items-center gap-2">
                        <div className="p-1 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                          {screens[activeScreen].icon}
                        </div>
                        <div>
                          <h4 className="font-bold text-xs tracking-tight text-slate-100">{screens[activeScreen].title}</h4>
                          <span className="text-[9px] text-slate-400 leading-none block">{screens[activeScreen].subtitle}</span>
                        </div>
                      </div>
                      <span className="bg-indigo-500/15 text-indigo-300 px-1.5 py-0.5 rounded text-[8px] border border-indigo-500/20 uppercase font-black tracking-wider">Elite</span>
                    </div>

                    {/* Active Mockup Screen Body */}
                    <div className="flex-grow py-5 flex flex-col justify-center">
                      {screens[activeScreen].content}
                    </div>

                    {/* App bottom tab navigation inside phone mockup */}
                    <div className="border-t border-slate-800 pt-3.5 pb-2 grid grid-cols-3 gap-0.5 text-center text-[9px] text-slate-400">
                      <div className={`flex flex-col items-center gap-0.5 ${activeScreen === 0 ? 'text-indigo-400 font-bold' : ''}`}>
                        <Key className="w-3.5 h-3.5" />
                        <span>KeyForge</span>
                      </div>
                      <div className={`flex flex-col items-center gap-0.5 ${activeScreen === 1 ? 'text-indigo-400 font-bold' : ''}`}>
                        <FileText className="w-3.5 h-3.5" />
                        <span>PDF Text</span>
                      </div>
                      <div className={`flex flex-col items-center gap-0.5 ${activeScreen === 2 ? 'text-indigo-400 font-bold' : ''}`}>
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Optimizers</span>
                      </div>
                    </div>

                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Home swipe indicator bar */}
              <div className="h-6 bg-slate-950 flex justify-center items-center pb-1">
                <div className="w-28 h-1 bg-slate-700/80 rounded-full" />
              </div>

            </div>

            {/* Device tag badge */}
            <div className="absolute -bottom-4 -right-4 bg-white shadow-xl rounded-xl border border-slate-150 p-3 select-none flex items-center gap-2.5 max-w-[170px] z-30">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <div className="text-left">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold leading-none">Status</span>
                <span className="text-xs text-slate-800 font-bold leading-none">Production Ready</span>
              </div>
            </div>

          </div>
        </div>

      </main>

      {/* Hero Bottom wave pattern */}
      <div className="w-full bg-slate-100 flex justify-center py-6 border-b border-slate-200/50">
        <div className="max-w-7xl w-full px-6 flex flex-wrap justify-between items-center gap-6">
          <span className="text-xs font-bold text-slate-400 select-none uppercase tracking-widest">Proudly Offline-First App Set</span>
          <div className="flex flex-wrap gap-8 items-center text-slate-400 text-xs font-semibold">
            <span className="hover:text-indigo-600 transition flex items-center gap-1.5">⚡ Instant Processing</span>
            <span className="hover:text-indigo-600 transition flex items-center gap-1.5">🔒 Zero Cloud Uplinks</span>
            <span className="hover:text-indigo-600 transition flex items-center gap-1.5">🎯 Clean Performance</span>
          </div>
        </div>
      </div>

    </div>
  );
}
