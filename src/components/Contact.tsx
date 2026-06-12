import { Mail, ShieldCheck, Smartphone, Check, Award, Copy, Download, ExternalLink } from 'lucide-react';
import { useState } from 'react';

interface ContactProps {
  onScrollToSection: (sectionId: string) => void;
  onOpenPrivacy: () => void;
}

export default function Contact({ onScrollToSection, onOpenPrivacy }: ContactProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const emailVal = "mk9397143@gmail.com";
  const companyName = "Quantum Software Limited";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailVal);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-slate-900 text-white relative overflow-hidden">
      
      {/* Dynamic background lighting elements */}
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-indigo-500/10 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute top-0 right-10 w-[400px] h-[400px] bg-blue-500/5 rounded-full filter blur-3xl pointer-events-none" />

      {/* 1. Final High-Converting Install CTA Section */}
      <div id="download" className="max-w-7xl mx-auto px-6 pt-24 pb-16 relative z-10">
        
        <div className="bg-gradient-to-tr from-indigo-850 via-indigo-600 to-indigo-500 rounded-[36px] p-8 sm:p-12 md:p-16 text-center grid md:grid-cols-12 gap-8 items-center border border-indigo-400/20 shadow-2xl relative overflow-hidden">
          {/* Subtle glowing shape overlays */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full filter blur-xl" />
          
          <div className="md:col-span-8 text-left space-y-4">
            <span className="bg-white/10 border border-white/20 px-3.5 py-1 rounded-full text-[10px] font-black tracking-widest uppercase text-indigo-100">
              Elite Release v2.4 offline
            </span>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-none">
              Get Smart ToolBox Elite Today
            </h3>
            <p className="text-sm font-semibold text-indigo-100 max-w-xl leading-relaxed">
              Equip your Android handset with the ultimate utility toolbelt. Developed by {companyName}. Zero cloud trackers. No subscriptions. Completely offline, secure, and ready whenever you are.
            </p>
          </div>

          <div className="md:col-span-4 flex flex-col gap-3.5">
            {/* Google Play package trigger */}
            <a 
              href="https://play.google.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-white hover:bg-slate-50 text-slate-900 border border-slate-200/40 px-6 py-3.5 rounded-2xl flex items-center justify-center gap-3 font-semibold shadow-lg hover:shadow-xl transition hover:-translate-y-0.5"
            >
              <svg className="w-5 h-5 text-indigo-600" viewBox="0 0 24 24" fill="currentColor">
                <path d="M5.25 2.25c-.104 0-.205.008-.303.024l10.285 10.285 3.518-3.518-13.111-7.491c-.147-.084-.287-.1-.389-.1zm-1.127.568A1.493 1.493 0 0 0 4 3.75v16.5c0 .351.12.673.323.932L14.004 12 4.123 2.818zm11.13 10.114L4.968 23.217c.091.012.185.018.282.018.102 0 .243-.016.389-.1l13.112-7.491-3.518-3.518-.003.006zM15 12l4.636-4.636 1.832 1.047c.703.402.703 1.054 0 1.455l-1.832 1.047L15 12z"/>
              </svg>
              <div className="text-left leading-none">
                <span className="text-[9px] text-slate-500 font-bold block uppercase tracking-wider">Get on</span>
                <span className="text-sm font-black tracking-tight">Play Store</span>
              </div>
            </a>

            {/* Direct APK installation / APKPure redirect */}
            <a 
              href="https://apkpure.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-indigo-950/40 hover:bg-indigo-950/60 border border-indigo-500/30 text-indigo-200 px-6 py-3.5 rounded-2xl flex items-center justify-center gap-3 font-bold text-sm tracking-wide transition hover:-translate-y-0.5 shadow-md"
            >
              <Smartphone className="w-4 h-4 text-emerald-400" />
              <span>Install on APKPure</span>
            </a>
          </div>

        </div>

      </div>

      {/* 2. Developer Information and Contacts Bio row */}
      <div className="max-w-7xl mx-auto px-6 py-12 border-t border-slate-800 grid md:grid-cols-12 gap-10 items-start">
        
        {/* Bio info developer card */}
        <div className="md:col-span-6 space-y-4 text-left">
          <div className="flex items-center gap-2.5">
            <div className="p-1 rounded bg-indigo-500/15 border border-indigo-500/20 text-indigo-400 text-xs font-black tracking-widest uppercase">
              Parent Entity
            </div>
            <h4 className="font-extrabold text-slate-100 text-base">{companyName}</h4>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed font-semibold max-w-sm">
            Committed to forging responsive offline-first tools that eliminate standard bloated subscription systems under the high engineering standards of {companyName}. Designed defensively around high-fidelity on-device features.
          </p>
          
          <div className="flex gap-4 pt-1">
            <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Verified Corporate Developer</span>
            </span>
          </div>
        </div>

        {/* Right Contact Card element */}
        <div className="md:col-span-6 space-y-4">
          <h4 className="font-extrabold text-slate-100 text-base">Inquiries & Integration Support</h4>
          <p className="text-xs text-slate-400 leading-relaxed font-semibold max-w-md">
            Do you wish to request specialized system conversions, audit security practices, or submit feedback loops? Connect directly with {companyName}:
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            {/* Email send button */}
            <a 
              href={`mailto:${emailVal}`}
              className="bg-slate-800 hover:bg-slate-755 text-white border border-slate-700 font-bold text-xs px-5 py-3 rounded-xl flex items-center gap-2 transition"
            >
              <Mail className="w-4 h-4 text-indigo-400" />
              <span>{emailVal}</span>
            </a>

            {/* Faster clipboard copy trigger */}
            <button 
              onClick={handleCopyEmail}
              className="bg-slate-800/55 hover:bg-slate-800 text-slate-300 font-bold text-xs px-4 py-3 rounded-xl flex items-center gap-2 border border-slate-700/50 transition"
            >
              {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedEmail ? 'Copied to Clipboard' : 'Copy'}</span>
            </button>
          </div>
        </div>

      </div>

      {/* 3. Pure Copyright bottom bar */}
      <div className="bg-slate-950 py-6 text-center text-[10px] text-slate-500 font-mono">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <span>© {currentYear} {companyName}. All rights strictly reserved.</span>
          <div className="flex gap-4">
            <button 
              onClick={(e) => { e.preventDefault(); onOpenPrivacy(); }}
              className="hover:text-white transition font-bold"
            >
              Privacy Statement
            </button>
            <span>•</span>
            <button 
              onClick={(e) => { e.preventDefault(); onScrollToSection('features'); }}
              className="hover:text-white transition font-bold"
            >
              Features Map
            </button>
          </div>
        </div>
      </div>

    </footer>
  );
}
