import { useState } from 'react';
import { ShieldCheck, EyeOff, Lock, ScrollText, WifiOff, ArrowRight, ExternalLink } from 'lucide-react';

interface PrivacyPolicyProps {
  onOpenPage: () => void;
}

export default function PrivacyPolicy({ onOpenPage }: PrivacyPolicyProps) {
  const companyName = "Quantum Software Limited";

  return (
    <section id="privacy" className="py-24 bg-white border-b border-slate-100">
      <div className="max-w-4xl mx-auto px-6 space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-4">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3.5 py-1 rounded-full">
            Security Covenant
          </span>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            Privacy Policy & Data Security
          </h2>
          <p className="text-base text-slate-600 font-medium max-w-2xl mx-auto">
            Smart ToolBox Elite was built with security as our core foundation under <span className="font-bold text-slate-850 underline decoration-indigo-500/30 decoration-2">{companyName}</span>. Explore why millions trust our offline-first operational design.
          </p>
        </div>

        {/* High-Contrast Highlight Grid */}
        <div className="grid sm:grid-cols-3 gap-6">
          
          <div className="bg-slate-50 border border-slate-150 p-6 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
              <WifiOff className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-800 text-sm">Offline Processing</h4>
            <p className="text-xs text-slate-500 font-medium leading-relaxed leading-relaxed">
              PDF extraction, key rendering, and image compress ratios execute fully on-chip. No network calls or uploads.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-150 p-6 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
              <EyeOff className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-800 text-sm">No Telemetry Logs</h4>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              We never track user details, session histories, converter outputs, or clipboard actions. Your workspace belongs to you.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-150 p-6 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
              <Lock className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-800 text-sm">Secure SDK Sourcing</h4>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              Dynamic banners utilize Google AdMob & AppLovin SDK rules safely, fetching ads under secure container limits.
            </p>
          </div>

        </div>

        {/* Expanded Callout Widget targeting separate subpage */}
        <div className="border border-slate-200 rounded-3xl bg-slate-50/50 overflow-hidden shadow-sm">
          
          <div className="p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 bg-white">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100/50 flex items-center justify-center text-indigo-600 shrink-0">
                <ScrollText className="w-6 h-6" />
              </div>
              <div className="text-left">
                <span className="font-black text-slate-900 text-sm sm:text-base block">Quantum Software Limited Privacy Declaration</span>
                <span className="text-[11px] text-slate-400 font-bold block mt-1">Full Legal Corporate Document • Last audited & verified: June 2026</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
              {/* Opens as stand-alone subpage */}
              <button 
                onClick={onOpenPage}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs px-5 py-3 rounded-xl transition shadow flex items-center justify-center gap-1.5"
              >
                <span>Read Full Privacy Policy</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              
              {/* Optional open in isolated new tab browser view */}
              <a 
                href="#/privacy"
                target="_blank"
                rel="noopener noreferrer"
                onClick={onOpenPage}
                className="bg-slate-100 hover:bg-slate-200/80 text-slate-700 hover:text-indigo-600 font-bold text-xs px-5 py-3 rounded-xl transition border border-slate-250 flex items-center justify-center gap-1.5"
              >
                <span>Open in New Tab</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-4 text-xs text-slate-500 border-t border-slate-100 bg-slate-50/40">
            <p className="font-semibold leading-relaxed">
              We guarantee absolute protection under global privacy acts, including California CCPA indicators, European GDPR frameworks, and COPPA laws related to local device filesystems. By utilizing the PDF Reader, Password Generators, and file optimizer systems, you accept these offline covenants.
            </p>
            <div className="text-[10px] text-slate-400 font-mono">
              Admin Coordinator Signature: Md Khorshed Alom | Register Agency: Quantum Software Limited
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
