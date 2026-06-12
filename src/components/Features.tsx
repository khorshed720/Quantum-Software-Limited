import { 
  FileText, 
  Key, 
  Sparkles, 
  Scale, 
  CalendarClock, 
  Activity, 
  Coins, 
  Notebook,
  ArrowRight
} from 'lucide-react';

interface FeaturesProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Features({ onScrollToSection }: FeaturesProps) {
  const primaryFeatures = [
    {
      id: "pdf",
      title: "PDF to Text Extractor",
      tagline: "Instant offline-first OCR Engine",
      description: "Extract high-accuracy text out of invoices, receipts, and scans on the fly. Functions completely on your local chipset without transmitting sensitive files to any cloud servers.",
      icon: <FileText className="w-6 h-6 text-indigo-600" />,
      color: "bg-indigo-50",
      borderColor: "border-indigo-150"
    },
    {
      id: "keyforge",
      title: "Key Forge Guard",
      tagline: "Entropy-guided credential generator",
      description: "Forge unbreakable randomized security codes, strong system passwords, or encryption keys. Customize formats, active uppercase/symbols, and review structural grade indices on the spot.",
      icon: <Key className="w-6 h-6 text-violet-600" />,
      color: "bg-violet-50",
      borderColor: "border-violet-150"
    },
    {
      id: "optimizer",
      title: "Image Optimizer Pro",
      tagline: "Lossless pixel-perfect reduction",
      description: "Shrink bloated storage photos or document screenshots down by up to 90% without losing visual detail. Perfect for preparing emails or fitting files into custom portal upload limits.",
      icon: <Sparkles className="w-6 h-6 text-emerald-600" />,
      color: "bg-emerald-50",
      borderColor: "border-emerald-150"
    }
  ];

  const companionFeatures = [
    {
      name: "Unit Converter",
      description: "Convert distance, weights, temps, and storage sizes seamlessly.",
      icon: <Scale className="w-5 h-5 text-indigo-500" />
    },
    {
      name: "BMI Calculator",
      description: "Gauge body mass metrics from simple imperial/metric entries.",
      icon: <Activity className="w-5 h-5 text-indigo-500" />
    },
    {
      name: "Age Calculator",
      description: "Compute precise multi-unit lifespan values and birthday timers.",
      icon: <CalendarClock className="w-5 h-5 text-indigo-500" />
    },
    {
      name: "Tip Splitter",
      description: "Calculate rounded splits and tip rates for dinner gatherings.",
      icon: <Coins className="w-5 h-5 text-indigo-500" />
    },
    {
      name: "Scratch Pad",
      description: "Dynamically auto-save notes and temporary scratchpad records locally.",
      icon: <Notebook className="w-5 h-5 text-indigo-500" />
    }
  ];

  return (
    <section id="features" className="py-24 bg-white border-b border-slate-100 relative">
      <div className="max-w-7xl mx-auto px-6 space-y-20">
        
        {/* Section Title */}
        <div className="max-w-2xl mx-auto text-center space-y-4">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3.5 py-1 rounded-full">
            Elite Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Comprehensive Utility Toolkit
          </h2>
          <p className="text-lg text-slate-600 font-medium">
            Smart ToolBox Elite by Quantum Software Limited eliminates clutter by combining all essential tools into a high-performance offline suite. Let's explore the core utilities.
          </p>
        </div>

        {/* Primary Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {primaryFeatures.map((feat) => (
            <div 
              id={`primary-feat-${feat.id}`}
              key={feat.id} 
              className="bg-slate-50 rounded-3xl p-8 border border-slate-200/60 hover:border-indigo-200 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden group"
            >
              {/* Decorative top accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-indigo-400/0 hover:via-indigo-500 group-hover:via-indigo-500/80 transition" />

              <div className="space-y-6">
                {/* Icon Container */}
                <div className={`w-12 h-12 rounded-2xl ${feat.color} flex items-center justify-center p-2.5 transition group-hover:scale-110 duration-300`}>
                  {feat.icon}
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition">{feat.title}</h3>
                  <span className="text-xs font-bold text-indigo-600/80 block uppercase tracking-wider">{feat.tagline}</span>
                  <p className="text-sm text-slate-600 font-medium leading-relaxed">{feat.description}</p>
                </div>
              </div>

              <div className="pt-8">
                <button 
                  onClick={() => onScrollToSection('demo')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors"
                >
                  <span>Test demo simulator</span>
                  <ArrowRight className="w-4 h-4 transition duration-300 group-hover:translate-x-1" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Nested Sub-Grid for Companion Features */}
        <div className="border border-slate-150 rounded-[32px] bg-slate-50/50 p-8 md:p-12 space-y-10">
          <div className="text-center md:text-left space-y-2">
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Extra convenience</span>
            <h3 className="text-2xl font-black text-slate-900">Essential Companion Utilities</h3>
            <p className="text-sm text-slate-500 font-medium max-w-xl">
              Equipped with a collection of secondary widgets to solve math, tracking, ratios, metrics, and instant scratch drafts.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {companionFeatures.map((companion) => (
              <div 
                id={`companion-feat-${companion.name.toLowerCase().replace(/ /g, '-')}`}
                key={companion.name} 
                className="bg-white rounded-2xl p-6 border border-slate-150 shadow-sm hover:border-indigo-100 hover:shadow-md transition duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-9 h-9 bg-slate-50 rounded-xl flex items-center justify-center border border-slate-100">
                    {companion.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">{companion.name}</h4>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed mt-1">{companion.description}</p>
                  </div>
                </div>
                <button 
                  onClick={() => onScrollToSection('demo')}
                  className="text-[11px] font-bold text-indigo-600 hover:underline hover:text-indigo-700 mt-4 text-left"
                >
                  Launch Demo
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
