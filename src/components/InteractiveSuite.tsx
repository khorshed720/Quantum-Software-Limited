import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  Key, 
  Sparkles, 
  Scale, 
  Activity, 
  CalendarClock, 
  Coins, 
  Notebook,
  Copy,
  Check,
  RefreshCw,
  Upload,
  Sliders,
  Sparkle,
  Search,
  CheckCircle2,
  Trash2,
  Plus
} from 'lucide-react';
import { ScratchNote, UtilityTab, CompanionSubTab } from '../types';

export default function InteractiveSuite() {
  const [activeTab, setActiveTab] = useState<UtilityTab>('pdf');
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // Copy helper
  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(id);
    setTimeout(() => setCopiedText(null), 2000);
  };

  // ------------------------------------------------------------------------
  // 1. PDF TO TEXT COMPONENT STATE & LOGIC
  // ------------------------------------------------------------------------
  const [pdfProgress, setPdfProgress] = useState<number>(-1); // -1 means idle
  const [ocrResult, setOcrResult] = useState<string>('');
  const [pdfSearchQuery, setPdfSearchQuery] = useState<string>('');
  const [uploadedFileName, setUploadedFileName] = useState<string>('');

  const sampleDocs = {
    license: {
      fileName: "Smart_Toolbox_Elite_EULA.pdf",
      text: `SMART TOOLBOX ELITE - END USER LICENSE AGREEMENT (EULA)\n\nLast updated: June 2026\n\n1. SCOPE OF LICENSE: This elite license authorizes the user to execute all offline utilities, including PDF to Text, Key Forge, and Image Optimizer, exclusively on their host handset.\n\n2. PRIVACY COVENANT: Zero client telemetry. Smart ToolBox Elite is an offline-first installation. No user data, metadata, or conversion caches are stored or forwarded to remote instances.\n\n3. THIRD-PARTY SDK ACTIONS: Integrated AdMob/AppLovin services run under container constraints to show dynamic ads only when network channels are online.`
    },
    receipt: {
      fileName: "Airport_Retail_Scan_1094.pdf",
      text: `AIRPORT DUTY FREE RETAIL CHNL\nStore #4882 - Terminal B\nDate: 2026-06-12 05:24\n\nITEMS ORDERED:\n1. Premium Leather Travel Case ........ $49.99 [G]\n2. Universal Charge Splitter ........ $24.50 [G]\n3. Packaged Snack Set ................ $12.00 [F]\n\nSUBTOTAL: $86.49\nVAT (15%): $12.97\nTOTAL AMOUNT DUE: $99.46\nPAID VIA CELLULAR PAY: $99.46\n\nThank you for scanning with Smart ToolBox Elite OCR!`
    }
  };

  const triggerOcr = (type: 'license' | 'receipt' | 'custom', customContent?: string, customName?: string) => {
    setPdfProgress(0);
    setOcrResult('');
    
    const interval = setInterval(() => {
      setPdfProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          if (type === 'license') {
            setOcrResult(sampleDocs.license.text);
            setUploadedFileName(sampleDocs.license.fileName);
          } else if (type === 'receipt') {
            setOcrResult(sampleDocs.receipt.text);
            setUploadedFileName(sampleDocs.receipt.fileName);
          } else {
            setOcrResult(customContent || 'Parsed Text Block Output From Uploaded PDF.');
            setUploadedFileName(customName || 'custom_document_scan.pdf');
          }
          return 100;
        }
        return prev + 20;
      });
    }, 250);
  };

  const handlePdfUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (file.type === 'text/plain') {
      const reader = new FileReader();
      reader.onload = (event) => {
        triggerOcr('custom', event.target?.result as string, file.name);
      };
      reader.readAsText(file);
    } else {
      triggerOcr('custom', `SUCCESSFULLY EXTRACTED OFFLINE CONTENT FROM:\n${file.name}\n\nFile Size: ${(file.size / 1024).toFixed(1)} KB\nLast Modified: ${new Date(file.lastModified).toLocaleDateString()}\n\nNote: In the full Android app, the OCR engine analyzes layout columns, removes noise, and extracts rich paragraphs from encrypted multi-page PDF documents.`, file.name);
    }
  };

  // ------------------------------------------------------------------------
  // 2. KEY FORGE PASSWORD GENERATOR STATE & LOGIC
  // ------------------------------------------------------------------------
  const [pwLength, setPwLength] = useState<number>(16);
  const [includeUpper, setIncludeUpper] = useState<boolean>(true);
  const [includeLower, setIncludeLower] = useState<boolean>(true);
  const [includeNumbers, setIncludeNumbers] = useState<boolean>(true);
  const [includeSymbols, setIncludeSymbols] = useState<boolean>(true);
  const [generatedPassword, setGeneratedPassword] = useState<string>('');

  const generatePassword = () => {
    let charset = '';
    if (includeUpper) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (includeLower) charset += 'abcdefghijklmnopqrstuvwxyz';
    if (includeNumbers) charset += '0123456789';
    if (includeSymbols) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?';

    if (!charset) {
      setGeneratedPassword('Please check at least one group!');
      return;
    }

    let result = '';
    const lengthToUse = pwLength;
    for (let i = 0; i < lengthToUse; i++) {
      const srcObj = new Uint32Array(1);
      window.crypto.getRandomValues(srcObj);
      const randomIndex = srcObj[0] % charset.length;
      result += charset[randomIndex];
    }
    setGeneratedPassword(result);
  };

  useEffect(() => {
    if (activeTab === 'keyforge' && !generatedPassword) {
      generatePassword();
    }
  }, [activeTab, pwLength, includeUpper, includeLower, includeNumbers, includeSymbols]);

  const getPasswordStrength = () => {
    if (pwLength < 9) return { rating: 'Weak', color: 'bg-rose-500', barWidth: 'w-1/4', textClass: 'text-rose-500' };
    if (pwLength < 14) return { rating: 'Medium Strength', color: 'bg-amber-400', barWidth: 'w-2/4', textClass: 'text-amber-500' };
    if (pwLength < 19) return { rating: 'Strong Securitas', color: 'bg-indigo-500', barWidth: 'w-3/4', textClass: 'text-indigo-500' };
    return { rating: 'Military-Grade AES Entropy', color: 'bg-emerald-500', barWidth: 'w-full', textClass: 'text-emerald-500' };
  };

  // ------------------------------------------------------------------------
  // 3. IMAGE OPTIMIZER STATE & LOGIC
  // ------------------------------------------------------------------------
  const [rawImage, setRawImage] = useState<string | null>(null);
  const [compressLevel, setCompressLevel] = useState<'high' | 'balanced' | 'ultra'>('balanced');
  const [compressingState, setCompressingState] = useState<string>('idle'); // idle, working, done
  const [optMetrics, setOptMetrics] = useState({ original: 0, optimized: 0, percent: 0 });
  const [splitPosition, setSplitPosition] = useState<number>(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const samplePhotos = {
    landscape: {
      label: "Nature Scene",
      size: 5048120, // 4.8MB
      url: "https://picsum.photos/seed/view/800/600"
    },
    document: {
      label: "Office Scan Receipt",
      size: 3840200, // 3.6MB
      url: "https://picsum.photos/seed/document/800/600?blur=1"
    }
  };

  const handleLoadSamplePhoto = (type: 'landscape' | 'document') => {
    setRawImage(samplePhotos[type].url);
    setCompressingState('idle');
  };

  const runImageOptimization = () => {
    if (!rawImage) return;
    setCompressingState('working');
    
    setTimeout(() => {
      const initialSize = rawImage === samplePhotos.landscape.url ? samplePhotos.landscape.size : 3200150;
      let ratio = 0.55; // Balanced
      if (compressLevel === 'high') ratio = 0.28; // Web optimised
      if (compressLevel === 'ultra') ratio = 0.11; // Extreme
      
      const compressedSize = Math.round(initialSize * ratio);
      const savedPercent = Math.round((1 - ratio) * 100);

      setOptMetrics({
        original: initialSize,
        optimized: compressedSize,
        percent: savedPercent
      });
      setCompressingState('done');
    }, 1800);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      setRawImage(event.target?.result as string);
      setCompressingState('idle');
    };
    reader.readAsDataURL(file);
  };

  // Drag handles for Before / After visual comparison
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSplitPosition(position);
  };

  // ------------------------------------------------------------------------
  // 4. COMPANION UTILITIES STATE & LOGIC
  // ------------------------------------------------------------------------
  const [subTab, setSubTab] = useState<CompanionSubTab>('unit');

  // A. Unit Converter
  const [unitType, setUnitType] = useState<'length' | 'weight' | 'data'>('length');
  const [unitValue, setUnitValue] = useState<number>(1);
  const [fromUnit, setFromUnit] = useState<string>('m');
  const [toUnit, setToUnit] = useState<string>('km');
  const [convertedUnit, setConvertedUnit] = useState<number>(0);

  const performConversion = () => {
    let result = unitValue;
    if (unitType === 'length') {
      // Base: meter
      let meters = unitValue;
      if (fromUnit === 'km') meters = unitValue * 1000;
      if (fromUnit === 'mile') meters = unitValue * 1609.34;
      if (fromUnit === 'foot') meters = unitValue * 0.3048;

      if (toUnit === 'm') result = meters;
      if (toUnit === 'km') result = meters / 1000;
      if (toUnit === 'mile') result = meters / 1609.34;
      if (toUnit === 'foot') result = meters / 0.3048;
    } else if (unitType === 'weight') {
      // Base: kg
      let kgs = unitValue;
      if (fromUnit === 'g') kgs = unitValue / 1000;
      if (fromUnit === 'lbs') kgs = unitValue * 0.453592;
      if (fromUnit === 'oz') kgs = unitValue * 0.0283495;

      if (toUnit === 'kg') result = kgs;
      if (toUnit === 'g') result = kgs * 1000;
      if (toUnit === 'lbs') result = kgs / 0.453592;
      if (toUnit === 'oz') result = kgs / 0.0283495;
    } else {
      // Base: MB
      let mbs = unitValue;
      if (fromUnit === 'B') mbs = unitValue / (1024 * 1024);
      if (fromUnit === 'KB') mbs = unitValue / 1024;
      if (fromUnit === 'GB') mbs = unitValue * 1024;
      if (fromUnit === 'TB') mbs = unitValue * 1024 * 1024;

      if (toUnit === 'B') result = mbs * 1024 * 1024;
      if (toUnit === 'KB') result = mbs * 1024;
      if (toUnit === 'MB') result = mbs;
      if (toUnit === 'GB') result = mbs / 1024;
      if (toUnit === 'TB') result = mbs / (1024 * 1024);
    }
    setConvertedUnit(Number(result.toFixed(6)));
  };

  useEffect(() => {
    performConversion();
  }, [unitType, unitValue, fromUnit, toUnit]);

  // Adjust options automatically when unit type edits
  useEffect(() => {
    if (unitType === 'length') {
      setFromUnit('m');
      setToUnit('km');
    } else if (unitType === 'weight') {
      setFromUnit('kg');
      setToUnit('lbs');
    } else {
      setFromUnit('MB');
      setToUnit('GB');
    }
  }, [unitType]);

  // B. BMI Tracker
  const [bmiWeight, setBmiWeight] = useState<number>(70);
  const [bmiHeight, setBmiHeight] = useState<number>(175);
  const [bmiResult, setBmiResult] = useState<{ score: number; label: string; text: string; color: string }>({ score: 0, label: '', text: '', color: '' });

  useEffect(() => {
    const w = bmiWeight;
    const h = bmiHeight / 100; // in meters
    if (w <= 0 || h <= 0) return;
    const bmi = Number((w / (h * h)).toFixed(1));

    let label = 'Normal';
    let text = 'You have a healthy, standard body weight score. Keep moving!';
    let color = 'text-emerald-500 bg-emerald-50 border-emerald-100';

    if (bmi < 18.5) {
      label = 'Underweight';
      text = 'Your health index points to low BMI markers. Balance with robust meals.';
      color = 'text-blue-500 bg-blue-50 border-blue-100';
    } else if (bmi >= 25 && bmi < 29.9) {
      label = 'Overweight';
      text = 'Slightly elevated BMI levels. Combine with aerobic daily walks.';
      color = 'text-amber-500 bg-amber-50 border-amber-100';
    } else if (bmi >= 30) {
      label = 'Obese';
      text = 'High cardiovascular stress marker. We advise active physician feedback.';
      color = 'text-rose-500 bg-rose-50 border-rose-100';
    }

    setBmiResult({ score: bmi, label, text, color });
  }, [bmiWeight, bmiHeight]);

  // C. Age Calculator
  const [birthDate, setBirthDate] = useState<string>('1998-05-15');
  const [ageReport, setAgeReport] = useState<{ years: number; months: number; days: number; totalDays: number; countdown: number } | null>(null);

  useEffect(() => {
    if (!birthDate) return;
    const birth = new Date(birthDate);
    const today = new Date();
    
    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    const diffTime = Math.abs(today.getTime() - birth.getTime());
    const totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    // Next Birthday Countdown
    const nextBirthday = new Date(birth);
    nextBirthday.setFullYear(today.getFullYear());
    if (nextBirthday.getTime() < today.getTime()) {
      nextBirthday.setFullYear(today.getFullYear() + 1);
    }
    const diffTimer = nextBirthday.getTime() - today.getTime();
    const countdown = Math.ceil(diffTimer / (1000 * 60 * 60 * 24));

    setAgeReport({ years, months, days, totalDays, countdown });
  }, [birthDate]);

  // D. Tip Splitter
  const [billAmount, setBillAmount] = useState<number>(120);
  const [tipPercent, setTipPercent] = useState<number>(15);
  const [splitPeople, setSplitPeople] = useState<number>(4);

  const calculatedTip = billAmount * (tipPercent / 100);
  const totalWithTip = billAmount + calculatedTip;
  const payPerPerson = totalWithTip / splitPeople;

  // E. Scratch Notes (Persistant via Local Storage)
  const [notes, setNotes] = useState<ScratchNote[]>(() => {
    const saved = localStorage.getItem('toolbox_elite_notes');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // empty initial list
      }
    }
    return [
      { id: '1', content: 'Buy groceries and milk', color: 'indigo', updatedAt: '05:24 AM' },
      { id: '2', content: 'Design meeting on Monday', color: 'amber', updatedAt: '04:12 AM' }
    ];
  });
  const [newNoteText, setNewNoteText] = useState<string>('');
  const [newNoteColor, setNewNoteColor] = useState<string>('indigo');

  useEffect(() => {
    localStorage.setItem('toolbox_elite_notes', JSON.stringify(notes));
  }, [notes]);

  const handleAddNote = () => {
    if (!newNoteText.trim()) return;
    const now = new Date();
    const formattedTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const note: ScratchNote = {
      id: Date.now().toString(),
      content: newNoteText,
      color: newNoteColor,
      updatedAt: formattedTime
    };
    setNotes([note, ...notes]);
    setNewNoteText('');
  };

  const handleDeleteNote = (id: string) => {
    setNotes(notes.filter(n => n.id !== id));
  };


  return (
    <section id="demo" className="py-24 bg-slate-100 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        
        {/* Main Section Header */}
        <div className="max-w-2xl mx-auto text-center space-y-4">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest bg-white/80 backdrop-blur border border-slate-200 px-4 py-1 rounded-full shadow-sm">
            Live Simulator Hub
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Try the Utilities Live
          </h2>
          <p className="text-base text-slate-600 font-medium">
            Test our robust utilities right on your browser. This web sandbox mirrors the high-performance offline engine running natively inside the Smart ToolBox Elite Android APK.
          </p>
        </div>

        {/* Outer Tab Container Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left panel selectors */}
          <div className="lg:col-span-3 flex lg:flex-col overflow-x-auto lg:overflow-visible gap-2 p-1 bg-white/50 backdrop-blur rounded-2xl border border-slate-200/60 shadow-sm scrollbar-none">
            
            <button 
              onClick={() => setActiveTab('pdf')}
              className={`flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-xl whitespace-nowrap transition-all ${
                activeTab === 'pdf' 
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20' 
                  : 'text-slate-600 hover:text-indigo-600 hover:bg-white'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>📄 PDF to Text</span>
            </button>

            <button 
              onClick={() => setActiveTab('keyforge')}
              className={`flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-xl whitespace-nowrap transition-all ${
                activeTab === 'keyforge' 
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20' 
                  : 'text-slate-600 hover:text-indigo-600 hover:bg-white'
              }`}
            >
              <Key className="w-4 h-4" />
              <span>🔑 Key Forge</span>
            </button>

            <button 
              onClick={() => setActiveTab('optimizer')}
              className={`flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-xl whitespace-nowrap transition-all ${
                activeTab === 'optimizer' 
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20' 
                  : 'text-slate-600 hover:text-indigo-600 hover:bg-white'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>🖼️ Image Optimizer</span>
            </button>

            <button 
              onClick={() => setActiveTab('companions')}
              className={`flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-xl whitespace-nowrap transition-all ${
                activeTab === 'companions' 
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20' 
                  : 'text-slate-600 hover:text-indigo-600 hover:bg-white'
              }`}
            >
              <Sliders className="w-4 h-4" />
              <span>🛠️ Companion Set</span>
            </button>

          </div>

          {/* Right utility dashboard workspace */}
          <div className="lg:col-span-9 bg-white border border-slate-200/80 rounded-[32px] p-6 sm:p-8 shadow-xl relative min-h-[480px]">
            
            <AnimatePresence mode="wait">
              
              {/* -------------------------------------------------------------
                  1. PDF TO TEXT INTERACTIVE DEMO VIEW
              ------------------------------------------------------------- */}
              {activeTab === 'pdf' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                    <div>
                      <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                        <span>PDF to Text Instant OCR Engine</span>
                        <span className="text-[10px] uppercase font-black tracking-wider px-2 py-0.5 rounded bg-emerald-50 text-emerald-600 border border-emerald-100">100% Offline</span>
                      </h3>
                      <p className="text-xs text-slate-500 font-medium">Extract high-fidelity text columns from scans locally.</p>
                    </div>
                    {/* Direct Upload input */}
                    <label className="bg-slate-50 hover:bg-slate-100 border border-slate-200/80 px-4 py-2 rounded-xl text-xs font-bold text-slate-700 cursor-pointer flex items-center justify-center gap-2 shadow-sm transition">
                      <Upload className="w-3.5 h-3.5 text-indigo-500" />
                      <span>Upload Custom Text/PDF</span>
                      <input type="file" accept=".pdf,.txt,.docx,.png,.jpg" className="hidden" onChange={handlePdfUpload} />
                    </label>
                  </div>

                  {/* Sample selection triggers */}
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Or select an Elite dynamic document:</span>
                    <div className="flex flex-wrap gap-2.5">
                      <button 
                        onClick={() => triggerOcr('license')} 
                        className="bg-indigo-50/60 hover:bg-indigo-50 border border-indigo-100 text-indigo-700 px-3.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-2"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Elite_EULA_Contract.pdf</span>
                      </button>
                      <button 
                        onClick={() => triggerOcr('receipt')} 
                        className="bg-violet-50/60 hover:bg-violet-50 border border-violet-100 text-violet-700 px-3.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-2"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Retail_DutyFree_Bill.pdf</span>
                      </button>
                    </div>
                  </div>

                  {/* Processing / Result Block */}
                  <div className="grid md:grid-cols-12 gap-6 pt-2">
                    
                    {/* Left: Input upload state */}
                    <div className="md:col-span-4 border border-slate-150 rounded-2xl p-5 bg-slate-50/50 flex flex-col justify-center items-center text-center space-y-4 min-h-[220px]">
                      {pdfProgress === -1 ? (
                        <>
                          <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 border border-indigo-100">
                            <Upload className="w-5 h-5 animate-pulse" />
                          </div>
                          <div>
                            <h4 className="font-bold text-slate-700 text-sm">Awaiting Scan</h4>
                            <p className="text-[11px] text-slate-400 font-medium leading-relaxed max-w-[170px] mt-1">Select a sample text block above or upload an offline file to parse.</p>
                          </div>
                        </>
                      ) : pdfProgress < 100 ? (
                        <div className="space-y-4 w-full">
                          {/* Rich circular scanning bar */}
                          <div className="w-14 h-14 rounded-full bg-indigo-50 flex items-center justify-center border-2 border-indigo-100 border-t-indigo-500 animate-spin mx-auto" />
                          <div>
                            <span className="text-xs font-bold text-indigo-600 block">{pdfProgress}% Completed</span>
                            <span className="text-[10px] text-slate-400 font-semibold block uppercase tracking-wider mt-1">Reading Column Pixels...</span>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center mx-auto">
                            <CheckCircle2 className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="text-xs font-bold text-slate-700 block max-w-[150px] truncate">{uploadedFileName}</span>
                            <span className="text-[10px] text-emerald-500 font-bold block bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full inline-block mt-2">Parsed Successfully</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Right: Output OCR Results Panel */}
                    <div className="md:col-span-8 space-y-3 flex flex-col justify-between">
                      <div className="space-y-2">
                        {/* Search and control row */}
                        <div className="flex items-center gap-2 bg-slate-50 border border-slate-150 rounded-xl px-3 py-2">
                          <Search className="w-4 h-4 text-slate-400" />
                          <input 
                            type="text" 
                            placeholder="Type to highlight words..." 
                            value={pdfSearchQuery}
                            onChange={(e) => setPdfSearchQuery(e.target.value)}
                            className="bg-transparent border-none outline-none text-xs w-full text-slate-700 font-medium" 
                          />
                        </div>

                        {/* OCR text display box */}
                        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 font-mono text-xs text-slate-200 h-[190px] overflow-y-auto leading-relaxed relative scrollbar-none">
                          {ocrResult ? (
                            pdfSearchQuery ? (
                              <div className="whitespace-pre-wrap">
                                {ocrResult.split(new RegExp(`(${pdfSearchQuery})`, 'gi')).map((part, i) => 
                                  part.toLowerCase() === pdfSearchQuery.toLowerCase() 
                                    ? <mark key={i} className="bg-amber-400 text-slate-900 font-black px-0.5 rounded">{part}</mark> 
                                    : part
                                )}
                              </div>
                            ) : (
                              <div className="whitespace-pre-wrap">{ocrResult}</div>
                            )
                          ) : (
                            <span className="text-slate-500 italic block text-center pt-16">Waiting for OCR input. The parsed textual array results will write out here...</span>
                          )}
                        </div>
                      </div>

                      {/* Bottom Copy toolbars */}
                      {ocrResult && (
                        <div className="flex items-center justify-between text-xs font-semibold text-slate-500 pt-1">
                          <span className="font-mono text-[10px]">{ocrResult.split(/\s+/).length} Words • {ocrResult.length} Characters</span>
                          <button 
                            onClick={() => handleCopy(ocrResult, 'pdf_output')}
                            className="bg-slate-50 border border-slate-200 hover:bg-slate-100 font-bold text-xs text-slate-700 px-4 py-2 rounded-xl flex items-center gap-2 shadow-sm transition"
                          >
                            {copiedText === 'pdf_output' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 text-indigo-500" />}
                            <span>{copiedText === 'pdf_output' ? 'Copied' : 'Copy Result'}</span>
                          </button>
                        </div>
                      )}

                    </div>

                  </div>
                </motion.div>
              )}

              {/* -------------------------------------------------------------
                  2. KEY FORGE SECURE GENERATOR VIEW
              ------------------------------------------------------------- */}
              {activeTab === 'keyforge' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                    <div>
                      <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                        <span>Key Forge Guard Credential Factory</span>
                        <span className="text-[10px] uppercase font-black tracking-wider px-2 py-0.5 rounded bg-indigo-50 text-indigo-600 border border-indigo-100">AES Compliant</span>
                      </h3>
                      <p className="text-xs text-slate-500 font-medium">Generate extreme randomized passwords locally on device memory.</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-12 gap-8 items-start">
                    
                    {/* Password settings sidebar */}
                    <div className="md:col-span-5 space-y-5 bg-slate-50/50 border border-slate-150 p-5 rounded-2xl">
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-bold text-slate-700">
                          <span>Forged Length</span>
                          <span className="text-indigo-600 font-mono text-sm">{pwLength} characters</span>
                        </div>
                        <input 
                          type="range" 
                          min="8" 
                          max="44" 
                          value={pwLength} 
                          onChange={(e) => setPwLength(Number(e.target.value))}
                          className="w-full accent-indigo-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer" 
                        />
                      </div>

                      <div className="space-y-3">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Character Parameters</span>
                        
                        <label className="flex items-center gap-3 text-xs font-semibold text-slate-700 cursor-pointer select-none">
                          <input 
                            type="checkbox" 
                            checked={includeUpper} 
                            onChange={(e) => setIncludeUpper(e.target.checked)}
                            className="w-4 h-4 accent-indigo-600 rounded" 
                          />
                          <span>A-Z Capital Letters</span>
                        </label>

                        <label className="flex items-center gap-3 text-xs font-semibold text-slate-700 cursor-pointer select-none">
                          <input 
                            type="checkbox" 
                            checked={includeLower} 
                            onChange={(e) => setIncludeLower(e.target.checked)}
                            className="w-4 h-4 accent-indigo-600 rounded" 
                          />
                          <span>a-z Lowercase Letters</span>
                        </label>

                        <label className="flex items-center gap-3 text-xs font-semibold text-slate-700 cursor-pointer select-none">
                          <input 
                            type="checkbox" 
                            checked={includeNumbers} 
                            onChange={(e) => setIncludeNumbers(e.target.checked)}
                            className="w-4 h-4 accent-indigo-600 rounded" 
                          />
                          <span>0-9 Numeric Digits</span>
                        </label>

                        <label className="flex items-center gap-3 text-xs font-semibold text-slate-700 cursor-pointer select-none">
                          <input 
                            type="checkbox" 
                            checked={includeSymbols} 
                            onChange={(e) => setIncludeSymbols(e.target.checked)}
                            className="w-4 h-4 accent-indigo-600 rounded" 
                          />
                          <span>Complex Special Symbols</span>
                        </label>

                      </div>

                    </div>

                    {/* Password outputs column */}
                    <div className="md:col-span-7 space-y-6">
                      
                      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center justify-between shadow-inner relative overflow-hidden group">
                        
                        {/* Display forged code */}
                        <div className="font-mono text-sm sm:text-lg text-emerald-400 font-semibold tracking-wide truncate pr-8 select-all">
                          {generatedPassword}
                        </div>

                        {/* Fast click control triggers */}
                        <div className="flex gap-1.5 relative z-10 bg-slate-900/90 pl-2">
                          <button 
                            onClick={generatePassword}
                            title="Regenerate"
                            className="p-2 hover:bg-slate-800 rounded-xl text-slate-400 hover:text-white transition"
                          >
                            <RefreshCw className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleCopy(generatedPassword, 'generated_pw')}
                            title="Copy Code"
                            className="p-2 hover:bg-slate-800 rounded-xl text-slate-400 hover:text-white transition"
                          >
                            {copiedText === 'generated_pw' ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                          </button>
                        </div>

                      </div>

                      {/* Password Strength analysis indicators */}
                      <div className="space-y-3 bg-slate-50 border border-slate-150 p-4 rounded-xl">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-semibold text-slate-500">Security Index Rating</span>
                          <span className={`${getPasswordStrength().textClass} font-bold`}>{getPasswordStrength().rating}</span>
                        </div>
                        <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                          <div className={`h-full transition-all duration-300 ${getPasswordStrength().color} ${getPasswordStrength().barWidth} rounded-full`} />
                        </div>
                        <p className="text-[10px] text-slate-400 leading-relaxed font-medium">
                          Entropy strength scales exponentially with character length. Passwords with at least 15 characters containing mixed numbers, cases, and symbols offer standard AES levels of encryption support.
                        </p>
                      </div>

                    </div>

                  </div>
                </motion.div>
              )}

              {/* -------------------------------------------------------------
                  3. IMAGE OPTIMIZER INTERACTIVE DEMO VIEW
              ------------------------------------------------------------- */}
              {activeTab === 'optimizer' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                    <div>
                      <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                        <span>Image Optimizer Compressor Sandbox</span>
                        <span className="text-[10px] uppercase font-black tracking-wider px-2 py-0.5 rounded bg-emerald-50 text-emerald-600 border border-emerald-100">Instant</span>
                      </h3>
                      <p className="text-xs text-slate-500 font-medium font-semibold">Lossless reduction model keeps details sharp while saving storage space.</p>
                    </div>

                    <label className="bg-slate-50 hover:bg-slate-100 border border-slate-200/80 px-4 py-2 rounded-xl text-xs font-bold text-slate-700 cursor-pointer flex items-center justify-center gap-2 shadow-sm transition">
                      <Upload className="w-3.5 h-3.5 text-indigo-500" />
                      <span>Upload Custom Photo</span>
                      <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                    </label>
                  </div>

                  {/* Sample visual options */}
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Or preload high-res asset examples:</span>
                    <div className="flex flex-wrap gap-2">
                      <button 
                        onClick={() => handleLoadSamplePhoto('landscape')} 
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-2 ${
                          rawImage === samplePhotos.landscape.url 
                            ? 'bg-indigo-600 text-white' 
                            : 'bg-slate-50 hover:bg-slate-150 border border-slate-200 text-slate-700'
                        }`}
                      >
                        🏞️ Nature Scene (4.8 MB)
                      </button>
                      <button 
                        onClick={() => handleLoadSamplePhoto('document')} 
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-2 ${
                          rawImage === samplePhotos.document.url 
                            ? 'bg-indigo-600 text-white' 
                            : 'bg-slate-50 hover:bg-slate-150 border border-slate-200 text-slate-700'
                        }`}
                      >
                        📄 Document Scan (3.6 MB)
                      </button>
                    </div>
                  </div>

                  {rawImage ? (
                    <div className="grid md:grid-cols-12 gap-8 items-start">
                      
                      {/* Left: Compression Controls */}
                      <div className="md:col-span-4 space-y-4">
                        <div className="bg-slate-50 border border-slate-150 rounded-2xl p-4 space-y-4">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Optimization Preset</span>
                          
                          <div className="space-y-2">
                            <label className="flex items-center gap-3 text-xs font-semibold text-slate-700 cursor-pointer select-none">
                              <input 
                                type="radio" 
                                name="compLevel" 
                                checked={compressLevel === 'high'} 
                                onChange={() => setCompressLevel('high')}
                                className="w-4 h-4 accent-indigo-600" 
                              />
                              <span>Web Adaptive (Saves ~70%)</span>
                            </label>

                            <label className="flex items-center gap-3 text-xs font-semibold text-slate-700 cursor-pointer select-none">
                              <input 
                                type="radio" 
                                name="compLevel" 
                                checked={compressLevel === 'balanced'} 
                                onChange={() => setCompressLevel('balanced')}
                                className="w-4 h-4 accent-indigo-600" 
                              />
                              <span>Balanced Lossless (Saves ~50%)</span>
                            </label>

                            <label className="flex items-center gap-3 text-xs font-semibold text-slate-700 cursor-pointer select-none">
                              <input 
                                type="radio" 
                                name="compLevel" 
                                checked={compressLevel === 'ultra'} 
                                onChange={() => setCompressLevel('ultra')}
                                className="w-4 h-4 accent-indigo-600" 
                              />
                              <span>Extreme Compression (Saves ~88%)</span>
                            </label>
                          </div>

                          <button 
                            onClick={runImageOptimization}
                            disabled={compressingState === 'working'}
                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-3 rounded-xl transition shadow flex items-center justify-center gap-2"
                          >
                            {compressingState === 'working' ? (
                              <>
                                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                                <span>Optimizing Pixels...</span>
                              </>
                            ) : (
                              <>
                                <Sparkle className="w-3.5 h-3.5" />
                                <span>Optimize Now</span>
                              </>
                            )}
                          </button>
                        </div>

                        {compressingState === 'done' && (
                          <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 text-center space-y-2">
                            <span className="text-[9px] uppercase font-black tracking-wider text-emerald-600 block">Reduction Success</span>
                            <div className="font-extrabold text-2xl text-emerald-600">{optMetrics.percent}% Saved</div>
                            <div className="text-[11px] font-mono text-slate-500 font-semibold leading-relaxed">
                              {(optMetrics.original / (1024 * 1024)).toFixed(2)}MB → {(optMetrics.optimized / (1024 * 1024)).toFixed(2)}MB
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Right: Visual comparison slider or split view */}
                      <div className="md:col-span-8 space-y-4">
                        <div 
                          ref={containerRef}
                          onMouseMove={handleMouseMove}
                          className="relative h-64 w-full bg-slate-950 rounded-2xl overflow-hidden cursor-ew-resize border border-slate-200 select-none shadow-inner"
                        >
                          {/* After Column (Full background) */}
                          <img 
                            src={rawImage}
                            alt="Optimized output mockup" 
                            referrerPolicy="no-referrer"
                            className="absolute inset-0 h-full w-full object-cover filter contrast-[0.9] saturate-[0.85] blur-[0.5px]"
                          />
                          <div className="absolute right-4 bottom-4 bg-emerald-500 text-white px-2.5 py-1 rounded text-[10px] font-black tracking-wider z-20">
                            OPTIMIZED
                          </div>

                          {/* Before Column (Cropped overlay) */}
                          <div 
                            className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-white/95 z-10 shadow-lg"
                            style={{ width: `${splitPosition}%` }}
                          >
                            <img 
                              src={rawImage}
                              alt="Original rich resolution" 
                              referrerPolicy="no-referrer"
                              className="absolute inset-y-0 left-0 h-[256px] w-[580px] max-w-none object-cover"
                              style={{ width: containerRef.current?.getBoundingClientRect().width }}
                            />
                            <div className="absolute left-4 bottom-4 bg-slate-900/80 text-white px-2.5 py-1 rounded text-[10px] font-black tracking-wider shadow">
                              ORIGINAL
                            </div>
                          </div>

                          {/* Center Handle Bar slider dot */}
                          <div 
                            className="absolute top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white shadow-xl border border-slate-300 pointer-events-none z-30 flex items-center justify-center text-slate-500 font-bold font-mono text-xs select-none"
                            style={{ left: `calc(${splitPosition}% - 16px)` }}
                          >
                            ↔
                          </div>

                        </div>
                        <p className="text-[11px] text-slate-400 font-medium text-center italic">
                          Hover and slide cursor across the photo to contrast original fidelity vs compressed payload.
                        </p>
                      </div>

                    </div>
                  ) : (
                    <div className="border-4 border-dashed border-slate-150 rounded-[32px] p-12 text-center space-y-4 flex flex-col items-center justify-center min-h-[300px] bg-slate-50/20">
                      <div className="w-14 h-14 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400">
                        <Sparkles className="w-6 h-6 animate-pulse" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-700">Image Comparison Sandbox</h4>
                        <p className="text-xs text-slate-400 font-medium max-w-sm mx-auto mt-1 leading-relaxed">
                          Drag and drop your own photo file or select a high-fidelity preset block above to test image compression.
                        </p>
                      </div>
                    </div>
                  )}

                </motion.div>
              )}

              {/* -------------------------------------------------------------
                  4. COMPANION UTILITIES VIEW
              ------------------------------------------------------------- */}
              {activeTab === 'companions' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  {/* Companion sub-navigation tabs */}
                  <div className="flex overflow-x-auto gap-2 border-b border-slate-100 pb-4 scrollbar-none">
                    <button 
                      onClick={() => setSubTab('unit')}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap ${
                        subTab === 'unit' 
                          ? 'bg-indigo-50 text-indigo-700 font-extrabold border border-indigo-100' 
                          : 'text-slate-500 hover:text-indigo-600 hover:bg-slate-50'
                      }`}
                    >
                      <Scale className="w-3.5 h-3.5" />
                      <span>Unit Converter</span>
                    </button>
                    <button 
                      onClick={() => setSubTab('bmi')}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap ${
                        subTab === 'bmi' 
                          ? 'bg-indigo-50 text-indigo-700 font-extrabold border border-indigo-100' 
                          : 'text-slate-500 hover:text-indigo-600 hover:bg-slate-50'
                      }`}
                    >
                      <Activity className="w-3.5 h-3.5" />
                      <span>BMI Tracker</span>
                    </button>
                    <button 
                      onClick={() => setSubTab('age')}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap ${
                        subTab === 'age' 
                          ? 'bg-indigo-50 text-indigo-700 font-extrabold border border-indigo-100' 
                          : 'text-slate-500 hover:text-indigo-600 hover:bg-slate-50'
                      }`}
                    >
                      <CalendarClock className="w-3.5 h-3.5" />
                      <span>Age Calculator</span>
                    </button>
                    <button 
                      onClick={() => setSubTab('tip')}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap ${
                        subTab === 'tip' 
                          ? 'bg-indigo-50 text-indigo-700 font-extrabold border border-indigo-100' 
                          : 'text-slate-500 hover:text-indigo-600 hover:bg-slate-50'
                      }`}
                    >
                      <Coins className="w-3.5 h-3.5" />
                      <span>Tip Splitter</span>
                    </button>
                    <button 
                      onClick={() => setSubTab('notes')}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap ${
                        subTab === 'notes' 
                          ? 'bg-indigo-50 text-indigo-700 font-extrabold border border-indigo-100' 
                          : 'text-slate-500 hover:text-indigo-600 hover:bg-slate-50'
                      }`}
                    >
                      <Notebook className="w-3.5 h-3.5" />
                      <span>Scratch Notes</span>
                    </button>
                  </div>

                  {/* 4.A UNIT CONVERTER */}
                  {subTab === 'unit' && (
                    <div className="space-y-6">
                      <div className="flex gap-2">
                        <button 
                          onClick={() => setUnitType('length')}
                          className={`px-3.5 py-1 rounded text-xs font-bold transition ${unitType === 'length' ? 'bg-indigo-600 text-white' : 'bg-slate-50 text-slate-700'}`}
                        >
                          📏 Distance
                        </button>
                        <button 
                          onClick={() => setUnitType('weight')}
                          className={`px-3.5 py-1 rounded text-xs font-bold transition ${unitType === 'weight' ? 'bg-indigo-600 text-white' : 'bg-slate-50 text-slate-700'}`}
                        >
                          ⚖️ Weight
                        </button>
                        <button 
                          onClick={() => setUnitType('data')}
                          className={`px-3.5 py-1 rounded text-xs font-bold transition ${unitType === 'data' ? 'bg-indigo-600 text-white' : 'bg-slate-50 text-slate-700'}`}
                        >
                          💾 Storage Data
                        </button>
                      </div>

                      <div className="grid sm:grid-cols-12 gap-6 items-center bg-slate-50/50 p-6 rounded-2xl border border-slate-150">
                        {/* Input block */}
                        <div className="sm:col-span-4 space-y-1.5">
                          <label className="text-xs font-bold text-slate-500 block">From Value</label>
                          <input 
                            type="number" 
                            value={unitValue} 
                            onChange={(e) => setUnitValue(Number(e.target.value))}
                            className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm bg-white font-bold text-slate-800 outline-indigo-600" 
                          />
                        </div>

                        {/* Dropdowns selectors */}
                        <div className="sm:col-span-3 space-y-1.5">
                          <label className="text-xs font-bold text-slate-500 block">Convert From</label>
                          <select 
                            value={fromUnit} 
                            onChange={(e) => setFromUnit(e.target.value)}
                            className="w-full border border-slate-200 rounded-xl px-2 py-2 text-sm bg-white font-semibold text-slate-700 cursor-pointer outline-none"
                          >
                            {unitType === 'length' && (
                              <>
                                <option value="m">Meters (m)</option>
                                <option value="km">Kilometers (km)</option>
                                <option value="mile">Miles (mi)</option>
                                <option value="foot">Feet (ft)</option>
                              </>
                            )}
                            {unitType === 'weight' && (
                              <>
                                <option value="kg">Kilograms (kg)</option>
                                <option value="g">Grams (g)</option>
                                <option value="lbs">Pounds (lb)</option>
                                <option value="oz">Ounces (oz)</option>
                              </>
                            )}
                            {unitType === 'data' && (
                              <>
                                <option value="B">Bytes (B)</option>
                                <option value="KB">Kilobytes (KB)</option>
                                <option value="MB">Megabytes (MB)</option>
                                <option value="GB">Gigabytes (GB)</option>
                                <option value="TB">Terabytes (TB)</option>
                              </>
                            )}
                          </select>
                        </div>

                        <span className="sm:col-span-1 text-center font-bold text-slate-400 text-sm">➔</span>

                        <div className="sm:col-span-4 space-y-1.5">
                          <label className="text-xs font-bold text-slate-500 block">Convert To</label>
                          <select 
                            value={toUnit} 
                            onChange={(e) => setToUnit(e.target.value)}
                            className="w-full border border-slate-200 rounded-xl px-2 py-2 text-sm bg-white font-semibold text-slate-700 cursor-pointer outline-none"
                          >
                            {unitType === 'length' && (
                              <>
                                <option value="m">Meters (m)</option>
                                <option value="km">Kilometers (km)</option>
                                <option value="mile">Miles (mi)</option>
                                <option value="foot">Feet (ft)</option>
                              </>
                            )}
                            {unitType === 'weight' && (
                              <>
                                <option value="kg">Kilograms (kg)</option>
                                <option value="g">Grams (g)</option>
                                <option value="lbs">Pounds (lb)</option>
                                <option value="oz">Ounces (oz)</option>
                              </>
                            )}
                            {unitType === 'data' && (
                              <>
                                <option value="B">Bytes (B)</option>
                                <option value="KB">Kilobytes (KB)</option>
                                <option value="MB">Megabytes (MB)</option>
                                <option value="GB">Gigabytes (GB)</option>
                                <option value="TB">Terabytes (TB)</option>
                              </>
                            )}
                          </select>
                        </div>

                      </div>

                      {/* Result panel */}
                      <div className="bg-slate-900 text-white rounded-2xl p-5 border border-slate-800 flex justify-between items-center">
                        <div>
                          <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Converted Equivalent</span>
                          <span className="font-mono text-xl sm:text-2xl font-black text-emerald-400">{convertedUnit}</span>
                          <span className="text-slate-200 font-bold text-sm ml-2">{toUnit}</span>
                        </div>
                        <button 
                          onClick={() => handleCopy(convertedUnit.toString(), 'unit_conv')}
                          className="bg-slate-800 hover:bg-slate-705 p-3 rounded-xl text-slate-300 hover:text-white transition"
                        >
                          {copiedText === 'unit_conv' ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* 4.B BMI TRACKER */}
                  {subTab === 'bmi' && (
                    <div className="space-y-6">
                      <div className="grid sm:grid-cols-2 gap-6 bg-slate-50/50 border border-slate-150 p-6 rounded-2xl">
                        
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-700 flex justify-between">
                            <span>Weight (kg)</span>
                            <span className="text-indigo-600 font-bold">{bmiWeight} kg</span>
                          </label>
                          <input 
                            type="range" 
                            min="30" 
                            max="150" 
                            value={bmiWeight} 
                            onChange={(e) => setBmiWeight(Number(e.target.value))}
                            className="w-full accent-indigo-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer" 
                          />
                        </div>

                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-700 flex justify-between">
                            <span>Height (cm)</span>
                            <span className="text-indigo-600 font-bold">{bmiHeight} cm</span>
                          </label>
                          <input 
                            type="range" 
                            min="100" 
                            max="220" 
                            value={bmiHeight} 
                            onChange={(e) => setBmiHeight(Number(e.target.value))}
                            className="w-full accent-indigo-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer" 
                          />
                        </div>

                      </div>

                      {/* Gauge result and feedback statements */}
                      <div className={`border rounded-[24px] p-6 flex flex-col sm:flex-row items-center gap-6 justify-between transition-all ${bmiResult.color}`}>
                        <div className="space-y-2 text-center sm:text-left">
                          <div className="font-extrabold text-3xl">{bmiResult.score}</div>
                          <span className="text-sm font-extrabold block uppercase tracking-wider">{bmiResult.label} Range</span>
                          <p className="text-xs max-w-sm leading-relaxed font-semibold opacity-90">{bmiResult.text}</p>
                        </div>

                        {/* Visual scale scale gauge */}
                        <div className="flex gap-1 items-end h-8 w-32 border-b border-slate-300">
                          <div className={`h-2 flex-grow rounded ${bmiResult.score < 18.5 ? 'bg-blue-500' : 'bg-blue-200'}`} />
                          <div className={`h-4 flex-grow rounded ${bmiResult.score >= 18.5 && bmiResult.score < 25 ? 'bg-emerald-500' : 'bg-emerald-200'}`} />
                          <div className={`h-6 flex-grow rounded ${bmiResult.score >= 25 && bmiResult.score < 30 ? 'bg-amber-500' : 'bg-amber-200'}`} />
                          <div className={`h-8 flex-grow rounded ${bmiResult.score >= 30 ? 'bg-rose-500' : 'bg-rose-200'}`} />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 4.C AGE CALCULATOR */}
                  {subTab === 'age' && (
                    <div className="space-y-6">
                      <div className="bg-slate-50/50 border border-slate-150 p-5 rounded-2xl space-y-2 max-w-md">
                        <label className="text-xs font-bold text-slate-700 block">Select Birth Date</label>
                        <input 
                          type="date" 
                          value={birthDate} 
                          onChange={(e) => setBirthDate(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm font-bold text-slate-800 outline-indigo-600" 
                        />
                      </div>

                      {ageReport ? (
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="bg-slate-900 text-white rounded-2xl p-5 border border-slate-800 space-y-1">
                            <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Exact Lifespan Age</span>
                            <div className="text-xl sm:text-2xl font-black text-indigo-400">
                              {ageReport.years} <span className="text-xs text-slate-300">Years</span> • {ageReport.months} <span className="text-xs text-slate-300">Months</span> • {ageReport.days} <span className="text-xs text-slate-300">Days</span>
                            </div>
                            <span className="text-[10px] text-slate-500 block">Total lifespan of {ageReport.totalDays} full days</span>
                          </div>

                          <div className="bg-indigo-50 border border-indigo-150 rounded-2xl p-5 space-y-1 flex items-center justify-between">
                            <div>
                              <span className="text-[9px] text-indigo-500 font-extrabold block uppercase tracking-widest">Next Birthday Countdown</span>
                              <div className="text-2xl font-extrabold text-indigo-900">{ageReport.countdown} Days Left</div>
                            </div>
                            <CalendarClock className="w-8 h-8 text-indigo-400 animate-pulse" />
                          </div>
                        </div>
                      ) : (
                        <p className="text-xs text-slate-400 italic">Select a date block above to read age calculations.</p>
                      )}
                    </div>
                  )}

                  {/* 4.D TIP SPLITTER */}
                  {subTab === 'tip' && (
                    <div className="space-y-6">
                      <div className="grid sm:grid-cols-3 gap-6 bg-slate-50/50 border border-slate-150 p-6 rounded-2xl">
                        
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-755 block">Bill Total ($)</label>
                          <input 
                            type="number" 
                            min="1"
                            value={billAmount} 
                            onChange={(e) => setBillAmount(Number(e.target.value))}
                            className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm font-bold text-slate-850 outline-indigo-600" 
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-755 block">Tip Rate ({tipPercent}%)</label>
                          <input 
                            type="number" 
                            min="0"
                            max="100"
                            value={tipPercent} 
                            onChange={(e) => setTipPercent(Number(e.target.value))}
                            className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm font-bold text-slate-850 outline-indigo-600" 
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-755 block">Split Friends</label>
                          <input 
                            type="number" 
                            min="1"
                            value={splitPeople} 
                            onChange={(e) => setSplitPeople(Number(e.target.value))}
                            className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm font-bold text-slate-850 outline-indigo-600" 
                          />
                        </div>

                      </div>

                      <div className="grid sm:grid-cols-3 gap-4 text-center">
                        <div className="bg-slate-50 border border-slate-150 p-4 rounded-xl">
                          <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Tip Total</span>
                          <span className="text-xl font-bold text-slate-800">${calculatedTip.toFixed(2)}</span>
                        </div>
                        <div className="bg-slate-50 border border-slate-150 p-4 rounded-xl">
                          <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Total Bill</span>
                          <span className="text-xl font-bold text-slate-800">${totalWithTip.toFixed(2)}</span>
                        </div>
                        <div className="bg-indigo-600 text-white p-4 rounded-xl shadow-md">
                          <span className="text-[10px] text-indigo-200 font-bold block uppercase tracking-wider">Each Share</span>
                          <span className="text-2xl font-black text-emerald-300">${payPerPerson.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 4.E PERSISTENT SCRATCH NOTES */}
                  {subTab === 'notes' && (
                    <div className="space-y-6">
                      
                      {/* Writing row */}
                      <div className="flex gap-2.5 items-center">
                        <input 
                          type="text" 
                          placeholder="Draft an offline-first reminder note here..." 
                          value={newNoteText}
                          onChange={(e) => setNewNoteText(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && handleAddNote()}
                          className="flex-grow border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-bold text-slate-750 outline-indigo-600 bg-white shadow-sm" 
                        />
                        
                        {/* Note color bubble selection */}
                        <div className="flex gap-1.5">
                          {['indigo', 'amber', 'rose', 'emerald'].map((c) => (
                            <button 
                              key={c}
                              onClick={() => setNewNoteColor(c)}
                              className={`w-5 h-5 rounded-full border border-slate-300 relative transition-transform hover:scale-115 ${
                                c === 'indigo' ? 'bg-indigo-400' :
                                c === 'amber' ? 'bg-amber-400' :
                                c === 'rose' ? 'bg-rose-400' : 'bg-emerald-400'
                              }`}
                            >
                              {newNoteColor === c && <div className="absolute inset-1 rounded-full bg-white" />}
                            </button>
                          ))}
                        </div>

                        <button 
                          onClick={handleAddNote}
                          className="bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl transition shadow flex items-center gap-1.5"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add</span>
                        </button>
                      </div>

                      {/* Scratch Board Grid list */}
                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {notes.length > 0 ? (
                          notes.map((n) => (
                            <div 
                              id={`note-item-${n.id}`}
                              key={n.id}
                              className={`rounded-2xl p-4 border flex flex-col justify-between min-h-[110px] shadow-sm relative group transition hover:shadow-md ${
                                n.color === 'indigo' ? 'bg-indigo-50/60 border-indigo-100 text-indigo-950' :
                                n.color === 'amber' ? 'bg-amber-50/60 border-amber-100 text-amber-950' :
                                n.color === 'rose' ? 'bg-rose-50/60 border-rose-100 text-rose-950' :
                                'bg-emerald-50/50 border-emerald-100 text-emerald-950'
                              }`}
                            >
                              <p className="text-xs font-bold leading-relaxed">{n.content}</p>
                              
                              <div className="flex items-center justify-between border-t border-slate-200/40 pt-2.5 mt-3">
                                <span className="text-[9px] font-mono opacity-60">Saved {n.updatedAt}</span>
                                <button 
                                  onClick={() => handleDeleteNote(n.id)}
                                  className="text-slate-400 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="sm:col-span-3 text-center py-10">
                            <span className="text-xs text-slate-400 italic">No notes found. Create some above!</span>
                          </div>
                        )}
                      </div>

                    </div>
                  )}

                </motion.div>
              )}

            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
