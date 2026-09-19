import React, { useState, useRef } from 'react';
import {
  Upload,
  ArrowRight,
  ShieldCheck,
  Compass,
  CheckCircle2,
  Sparkles,
  Plane,
  Trees,
  Layers,
  FileCheck2,
} from 'lucide-react';

interface HeroProps {
  onSelectPrompt: (promptText: string) => void;
  onOpenQuoteModal: () => void;
}

const SAMPLE_PROMPTS = [
  "I need a 50-acre DGPS topographical survey in Raniganj with 0.5m contour CAD drawings and drone orthomosaic by next week....",
  "Need geodetic DGPS runway & boundary survey similar to Sikkim Airport & Guwahati Airport standards....",
  "Require high-density drone LiDAR aerial photogrammetry and forest mapping / mining volume calculations....",
  "Looking for cadastral land boundary demarcation with BLRO approved georeferenced RTK coordinates in Paschim Bardhaman....",
];

export const Hero: React.FC<HeroProps> = ({ onSelectPrompt, onOpenQuoteModal }) => {
  const [selectedPromptIndex, setSelectedPromptIndex] = useState(0);
  const [customPrompt, setCustomPrompt] = useState(SAMPLE_PROMPTS[0]);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFileName(file.name);
      setTimeout(() => {
        alert(`Land Document / KML attached: ${file.name}. Click "GET INSTANT QUOTE" to proceed!`);
      }, 100);
    }
  };

  const handlePromptClick = (index: number) => {
    setSelectedPromptIndex(index);
    setCustomPrompt(SAMPLE_PROMPTS[index]);
  };

  const handleCtaClick = () => {
    onSelectPrompt(customPrompt);
    onOpenQuoteModal();
  };

  return (
    <section className="relative min-h-[92vh] lg:min-h-screen w-full overflow-hidden flex flex-col justify-between bg-[#070f1e] text-slate-100 font-manrope">
      {/* Background Video / Geospatial Aerial Layer (z-0) */}
      <div className="absolute inset-0 w-full h-full object-cover z-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-40 scale-105 filter saturate-125 brightness-90 transition-all duration-1000"
          poster="https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1920&q=80"
        >
          <source
            src="https://res.cloudinary.com/daklr2whx/video/upload/v1778602552/track-video_2_s9lp53.mp4"
            type="video/mp4"
          />
        </video>

        {/* Dynamic Drone HUD Grid Overlay */}
        <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
        
        {/* Radar Ambient Pulse Effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-cyan-500/10 pointer-events-none animate-ping opacity-20" />
      </div>

      {/* Top Gradient & Ambient Glow Overlays (z-1) */}
      <div
        className="absolute inset-x-0 top-0 h-[380px] pointer-events-none z-[1]"
        style={{
          background:
            'linear-gradient(180deg, rgba(7, 15, 30, 0.95) 0%, rgba(7, 15, 30, 0.6) 55%, rgba(7, 15, 30, 0) 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-[260px] pointer-events-none z-[1]"
        style={{
          background:
            'linear-gradient(0deg, rgba(5, 11, 20, 1) 0%, rgba(5, 11, 20, 0.75) 50%, rgba(5, 11, 20, 0) 100%)',
        }}
      />

      {/* Main Content Wrapper (z-2) */}
      <div className="relative z-[2] max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-12 pb-12 flex flex-col items-center text-center">
        
        {/* Floating Top Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs md:text-sm font-medium backdrop-blur-md mb-6 shadow-lg shadow-cyan-950/50">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          <span className="font-bold tracking-wide">PRAMODYA GROUP</span>
          <span className="text-slate-400">•</span>
          <span>10+ Years Govt. Contractor</span>
          <span className="text-slate-400">•</span>
          <span className="text-slate-300 font-normal">Raniganj, West Bengal</span>
        </div>

        {/* Main Headline */}
        <h1 className="font-sans text-[34px] sm:text-[48px] lg:text-[66px] font-bold text-white leading-[1.08] tracking-[-0.03em] max-w-[960px] mb-5">
          Precision Land Surveying &{' '}
          <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-300 bg-clip-text text-transparent">
            Aerial Drone Intelligence
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg md:text-xl font-normal text-slate-300 leading-relaxed max-w-[800px] mb-8">
          Sub-centimeter RTK DGPS accuracy, drone photogrammetry & LiDAR surveys. Trusted for high-profile projects like <strong className="text-cyan-300 font-semibold">Sikkim Airport</strong>, <strong className="text-cyan-300 font-semibold">Guwahati Airport</strong>, and extensive <strong className="text-emerald-400 font-semibold">Forest Mapping</strong>.
        </p>

        {/* Signature Liquid-Glass Prompt Card (Reference Aesthetic) */}
        <div className="relative w-full max-w-[760px] min-h-[220px] bg-white/[0.08] border-[2.5px] border-white/80 rounded-[38px] md:rounded-[44px] shadow-[0_20px_60px_rgba(0,0,0,0.5)] overflow-hidden backdrop-blur-[24px] p-6 md:p-8 flex flex-col justify-between text-left transition-all hover:border-white group mb-10">
          
          {/* Card Ambient Highlights */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

          {/* Prompt Header */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs uppercase tracking-widest text-cyan-300 font-semibold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              AI Survey Estimator & Inquiry Prompt
            </span>
            <span className="text-[11px] text-slate-400 hidden sm:inline-block">
              Click to edit or choose below
            </span>
          </div>

          {/* Editable Prompt Area */}
          <div className="relative w-full mb-4">
            <textarea
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              rows={3}
              className="w-full bg-transparent border-none outline-none font-sans text-lg md:text-[21px] font-medium text-amber-200/95 leading-relaxed placeholder:text-slate-400 resize-none selection:bg-amber-500/30 tracking-tight"
              placeholder="Describe your survey requirements (e.g. 50 acres DGPS survey in Raniganj...)"
            />
          </div>

          {/* Bottom Row: File Upload & Instant Quote CTA */}
          <div className="flex items-center justify-between pt-2 border-t border-white/15 gap-4">
            {/* Hidden file input */}
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.dwg,.dxf,.kml,.kmz,image/*"
              onChange={handleFileChange}
              className="hidden"
            />

            {/* Left Upload Button */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleUploadClick}
                className="w-12 h-12 bg-white/10 hover:bg-white/20 border border-white/60 hover:border-cyan-400 rounded-full cursor-pointer flex items-center justify-center backdrop-blur-[14px] transition-all hover:scale-105 active:scale-95 text-white shadow-md group/btn"
                aria-label="Upload Land Map / KML / Sketch"
                title="Upload Land Map, KML, or Blueprint"
              >
                <Upload className="w-5 h-5 text-cyan-300 group-hover/btn:text-white transition-colors" />
              </button>
              <div className="text-left">
                <p className="text-xs font-semibold text-white">
                  {uploadedFileName ? (
                    <span className="text-cyan-300 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> {uploadedFileName.slice(0, 18)}...
                    </span>
                  ) : (
                    'Attach KML / Land Map'
                  )}
                </p>
                <p className="text-[10px] text-slate-400">PDF, DWG, KML or Photo</p>
              </div>
            </div>

            {/* Right Action Button: Get Instant Quote */}
            <button
              onClick={handleCtaClick}
              className="h-12 md:h-14 px-6 md:px-8 bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white rounded-full shadow-lg shadow-blue-500/30 cursor-pointer flex items-center justify-center font-sans text-sm md:text-base font-bold uppercase tracking-wider transition-all hover:scale-[1.03] active:scale-95 gap-2"
            >
              <span>Get Instant Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick Suggestion Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-[850px] mb-8">
          <span className="text-xs text-slate-400 font-medium mr-1">Sample Prompts:</span>
          {SAMPLE_PROMPTS.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handlePromptClick(idx)}
              className={`text-xs px-3.5 py-1.5 rounded-full border transition-all cursor-pointer ${
                selectedPromptIndex === idx
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-sm'
                  : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:text-slate-200'
              }`}
            >
              {idx === 0
                ? '🌾 50-Acre DGPS Topo'
                : idx === 1
                ? '✈️ Sikkim & Guwahati Airport Spec'
                : idx === 2
                ? '🌲 Forest Mapping & Drone LiDAR'
                : '📜 BLRO Cadastral Demarcation'}
            </button>
          ))}
        </div>

        {/* Trust Badges Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-[1080px]">
          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="text-sm font-bold text-white">Govt. Contractor</p>
              <p className="text-xs text-slate-400">10+ Years in Raniganj</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
              <Plane className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="text-sm font-bold text-white">Airport Projects</p>
              <p className="text-xs text-slate-400">Sikkim & Guwahati</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
              <Trees className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="text-sm font-bold text-white">Forest Mapping</p>
              <p className="text-xs text-slate-400">LiDAR & GIS Demarcation</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="text-sm font-bold text-white">Sub-cm RTK</p>
              <p className="text-xs text-slate-400">Geodetic Precision</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
