import React from 'react';
import { ShieldCheck, ArrowLeft, Lock, FileText, Globe, RefreshCcw, Landmark, Mail, EyeOff, WifiOff } from 'lucide-react';

interface StandalonePrivacyPageProps {
  onClose: () => void;
}

export default function StandalonePrivacyPage({ onClose }: StandalonePrivacyPageProps) {
  const lastUpdated = "June 12, 2026";
  const companyName = "Quantum Software Limited";
  const contactEmail = "mk9397143@gmail.com";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Navigation Top Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between">
          <button 
            onClick={onClose} 
            className="flex items-center gap-2.5 text-slate-600 hover:text-indigo-600 transition font-bold text-sm bg-slate-100 hover:bg-slate-200/80 px-4 py-2 rounded-xl"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
          
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-600 to-indigo-500 flex items-center justify-center text-white font-black text-sm shadow">
              Q
            </div>
            <span className="font-bold text-slate-800 text-sm hidden sm:inline">Quantum Software Limited</span>
          </div>
        </div>
      </nav>

      {/* Hero Header Space */}
      <div className="pt-32 pb-16 bg-gradient-to-b from-indigo-50/50 to-slate-50 border-b border-slate-200/50">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 px-4 py-1.5 rounded-full select-none">
            <ShieldCheck className="w-4 h-4 text-indigo-600" />
            <span className="text-indigo-700 font-bold text-xs uppercase tracking-wider">Corporate Privacy Charter</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Comprehensive Privacy Policy
          </h1>
          <p className="text-base text-slate-500 font-medium">
            Smart ToolBox Elite by <span className="font-bold text-slate-800">{companyName}</span>
          </p>
          <div className="text-xs text-slate-400 font-mono pt-2">
            Effective Date: {lastUpdated} | Document ID: QSL-STBE-PP-2026-V2
          </div>
        </div>
      </div>

      {/* Main Legal Content */}
      <main className="max-w-4xl mx-auto px-6 py-16 grid md:grid-cols-12 gap-12 items-start">
        
        {/* Quick Nav Anchors Panel */}
        <div className="md:col-span-4 sticky top-24 hidden md:block space-y-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
          <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider text-indigo-600">Table of Contents</h4>
          <ul className="space-y-3 text-xs font-semibold text-slate-500">
            <li><a href="#section-1" className="hover:text-indigo-600 block transition">1. Scope & Execution Philosophy</a></li>
            <li><a href="#section-2" className="hover:text-indigo-600 block transition">2. Sandbox Isolation Guarantee</a></li>
            <li><a href="#section-3" className="hover:text-indigo-600 block transition">3. Third-Party Advertisement Partners</a></li>
            <li><a href="#section-4" className="hover:text-indigo-600 block transition">4. Requested Android Permissions</a></li>
            <li><a href="#section-5" className="hover:text-indigo-600 block transition">5. Cookie & Session Protocols</a></li>
            <li><a href="#section-6" className="hover:text-indigo-600 block transition">6. Children & Families Policy Compliance</a></li>
            <li><a href="#section-7" className="hover:text-indigo-600 block transition">7. European Union (GDPR) Protections</a></li>
            <li><a href="#section-8" className="hover:text-indigo-600 block transition">8. California Privacy Code (CCPA)</a></li>
            <li><a href="#section-9" className="hover:text-indigo-600 block transition">9. Contact & Inquiries Support</a></li>
          </ul>
        </div>

        {/* Detailed Modules */}
        <div className="md:col-span-8 space-y-12 text-sm text-slate-600 leading-relaxed font-semibold">
          
          {/* Executive Summary Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2 header-anchor">
              <Landmark className="w-5 h-5 text-indigo-600" />
              <span>Official Executive Statement</span>
            </h3>
            <p>
              Quantum Software Limited built the <strong>Smart ToolBox Elite</strong> application as an ad-supported complete suite of high-utility tools (including the PDF Converter, Passcode Forge, and Image Optimizer). This service is provided at no initial cost and is intended for immediate offline utilization.
            </p>
            <p>
              This document serves to clarify our data practices, permissions usage, and the safety measures we enforce to secure your files. By installing or continuing to interface with the app, you consent to the terms herein specified.
            </p>
          </div>

          {/* Section 1 */}
          <div id="section-1" className="space-y-3 scroll-mt-24">
            <h3 className="text-xl font-black text-slate-900">1. Scope & Execution Philosophy</h3>
            <p>
              Smart ToolBox Elite is structurally designed around an "offline-first" architecture. We believe that simple everyday workflows shouldn’t require you to expose personal spreadsheets, legal documents, passwords, or personal screenshots to remote third-party computer systems. 
            </p>
            <p>
              Every conversion, password generation, file reduction, dynamic calculator computation, and scratchpad note processes fully on your physical device memory partition. No remote database clusters or cloud backends participate in any operational steps of the utility suites.
            </p>
          </div>

          {/* Section 2 */}
          <div id="section-2" className="space-y-3 scroll-mt-24">
            <h3 className="text-xl font-black text-slate-900">2. Sandbox Local Isolation Guarantee</h3>
            <p>
              We maintain a rigorous zero-telemetry operational policy:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-xs">
              <li><strong>PDF to Text conversions:</strong> File bytes are loaded directly into the app sandbox. The on-device Optical Character Recognition engine parses character layout grids on the handset CPU, extracts parsed text block arrays, and commits them to clipboard strictly under active user gestures. No server streams are established.</li>
              <li><strong>Key Forge Credentials Generator:</strong> Strong generated entropy combinations utilize standard cryptographic secure pseudo-random number generators natively provided by the Android OS kernel (via SecureRandom interface). Generated credentials are printed to the display array and clear instantly from active clipboard lists on system reload or device restarts.</li>
              <li><strong>Image Optimizer Compressors:</strong> Image pixel decodes, layout transforms, quality scaling percentages, and output repackaging into file formats (.jpeg, .png, etc.) execute instantly in memory. High-performance calculations use internal C++ libraries compiled with the native APK build. We generate no persistent background database logs of your photos.</li>
              <li><strong>Companion Utilities and Scratch Notebooks:</strong> Calculations (BMI tracker, age differences, tips allocations, unit parameters) are transient. Scratch draft records are saved locally using internal shared storage options (SharedPreferences platform) on your device. These are never synced to any servers.</li>
            </ul>
          </div>

          {/* Section 3 */}
          <div id="section-3" className="space-y-3 scroll-mt-24">
            <h3 className="text-xl font-black text-slate-900">3. Third-Party Advertisement Partners</h3>
            <p>
              To keep the utility applet suite available globally, we display programmatic ads within the user interface. These layouts require integrations with external ad networks:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-xs">
              <li><strong>Google AdMob SDK:</strong> A programmatic system designed by Google. It collects dynamic metrics such as anonymous session lengths, dynamic interaction locations on custom banners, and unique system advertising identifiers (e.g., AD-ID logs) to limit repeating advertisements to the same users and block network frauds.</li>
              <li><strong>AppLovin Network SDK:</strong> AppLovin serves dynamic banners inside screen spaces when network channels are online. Similar to Google AdMob, they analyze general location regions, device models, and active operating system version ratings to match suitable ads.</li>
            </ul>
            <p>
              IMPORTANT: Standard ad integrations have no access rights to parse or read internal applet directories, sandboxed workspace elements, local filesystems, clipboard outputs, or generated passwords compiled inside Key Forge engines.
            </p>
          </div>

          {/* Section 4 */}
          <div id="section-4" className="space-y-3 scroll-mt-24">
            <h3 className="text-xl font-black text-slate-900">4. Requested Android Permissions</h3>
            <p>
              For seamless operations, Smart ToolBox Elite requests permission grants contextual to active choices:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-xs">
              <li><strong>READ_EXTERNAL_STORAGE & WRITE_EXTERNAL_STORAGE:</strong> Enables users to select local PDF documents, invoices, text logs, or bloated gallery screenshots to run through optimizer compress systems, and then write final corrected outputs directly back to the native User Download folder space.</li>
              <li><strong>INTERNET & ACCESS_NETWORK_STATE:</strong> Required exclusively by AdMob and AppLovin banner layouts to establish link handshakes with advertising nodes and fetch updated graphics layout structures when network services are available.</li>
              <li><strong>CAMERA:</strong> Contextually used by the PDF scanning module when the user requests capturing direct snapshots of documents to extract OCR text segments directly using the camera sensor instead of picking pre-saved documents.</li>
            </ul>
          </div>

          {/* Section 5 */}
          <div id="section-5" className="space-y-3 scroll-mt-24">
            <h3 className="text-xl font-black text-slate-900">5. Cookie & Session Protocols</h3>
            <p>
              This landing page, like many websites, may use basic browser-based cookies or local variables to keep theme switches or utility workspace inputs active across page reloads. The android applet does not use browser cookies. Advertising network containers may implement modern tracker rules or cached files internally to personalize ad relevance metrics under standard Google Play Privacy requirements.
            </p>
          </div>

          {/* Section 6 */}
          <div id="section-6" className="space-y-3 scroll-mt-24">
            <h3 className="text-xl font-black text-slate-900">6. Children & Families Policy Compliance (COPPA)</h3>
            <p>
              Smart ToolBox Elite is fully compliant with the Children's Online Privacy Protection Act (COPPA). We do not market services to children under 13, nor do we knowingly target, gather, log, store, or serialize identifying components from young users. 
            </p>
            <p>
              If a parent or legal coordinator realizes that a child has shared sensitive credentials or files through any of our channels, please contact mk9397143@gmail.com and we will act quickly to purge the logs.
            </p>
          </div>

          {/* Section 7 */}
          <div id="section-7" className="space-y-3 scroll-mt-24">
            <h3 className="text-xl font-black text-slate-900">7. European Union GDPR Protections</h3>
            <p>
              Under the General Data Protection Regulation (GDPR), users hailing from the European Economic Area (EEA) enjoy enhanced privacy rights:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-xs">
              <li><strong>Right to Restrict Processing:</strong> Since we serialize zero data in databases, you enjoy absolute control over local variables. Uninstalling the app permanently purges all active scratch notes and image caches immediately.</li>
              <li><strong>Consent Choice:</strong> Banners ask for programmatic consent limits prior to rendering. You can modify consent logs anytime through systems panels.</li>
            </ul>
          </div>

          {/* Section 8 */}
          <div id="section-8" className="space-y-3 scroll-mt-24">
            <h3 className="text-xl font-black text-slate-900">8. California Privacy Code (CCPA)</h3>
            <p>
              If you reside in the state of California, we state that Quantum Software Limited does not "Sell" your information to external brokers. Unique online identifiers collected by ad platforms are used purely to coordinate marketing layouts under standardized programmatic rules.
            </p>
          </div>

          {/* Section 9 */}
          <div id="section-9" className="space-y-1 scroll-mt-24">
            <h3 className="text-xl font-black text-slate-900">9. Contact & Inquiries Support</h3>
            <p>
              Quantum Software Limited works continuously to assure high-grade offline tools. Should you wish to inspect source algorithms, review technical OCR mechanics, or submit audit feedback reports, please direct all formal inquiries to:
            </p>
            <div className="bg-slate-100 p-5 rounded-2xl border border-slate-200 mt-4 space-y-2 font-mono text-xs text-slate-700">
              <div className="font-bold text-slate-900">QUANTUM SOFTWARE LIMITED</div>
              <div>Privacy Auditing Division</div>
              <div>Official Email: mk9397143@gmail.com</div>
              <div>Assigned Officer ID: QSL-STBE-2026</div>
            </div>
          </div>

          {/* Bottom Call to Action close */}
          <div className="pt-8 text-center border-t border-slate-200">
            <button 
              onClick={onClose}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm px-6 py-3 rounded-xl transition shadow"
            >
              Understand & Return to Home
            </button>
          </div>

        </div>

      </main>

      {/* Standalone footer */}
      <footer className="bg-slate-900 py-12 text-slate-400 text-xs border-t border-slate-800 text-center">
        <div className="max-w-6xl mx-auto px-6 space-y-4">
          <p>© 2026 Quantum Software Limited. Smart ToolBox Elite is a registered software project.</p>
          <div className="flex gap-4 justify-center text-[11px] font-mono text-slate-500">
            <span>Security Audited</span>
            <span>•</span>
            <span>COPPA Compliant</span>
            <span>•</span>
            <span>GDPR Ready</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
