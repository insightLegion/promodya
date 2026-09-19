import React, { useState } from 'react';
import {
  Calculator,
  Compass,
  Plane,
  Layers,
  MapPin,
  Clock,
  IndianRupee,
  CheckCircle2,
  Send,
  Sparkles,
  PhoneCall,
  FileCheck,
  Trees,
} from 'lucide-react';

interface EstimatorProps {
  initialPrompt?: string;
  onOpenQuoteModal: (details?: any) => void;
}

export const Estimator: React.FC<EstimatorProps> = ({ onOpenQuoteModal }) => {
  const [surveyType, setSurveyType] = useState('dgps_topo');
  const [acres, setAcres] = useState(25);
  const [terrain, setTerrain] = useState('plain');
  const [deliverables, setDeliverables] = useState<string[]>([
    'dwg',
    'contour',
    'report',
  ]);
  const [clientLocation, setClientLocation] = useState('Raniganj / Paschim Bardhaman');

  const surveyTypeOptions = [
    { id: 'dgps_topo', name: 'DGPS Topographical & Contour Survey', basePerAcre: 450, minDays: 2, icon: Layers },
    { id: 'drone_uav', name: 'Drone Aerial Mapping & 3D Photogrammetry', basePerAcre: 550, minDays: 1, icon: Plane },
    { id: 'forest_lidar', name: 'Forest Mapping & Canopy LiDAR Survey', basePerAcre: 650, minDays: 3, icon: Trees },
    { id: 'cadastral', name: 'Cadastral & BLRO Boundary Demarcation', basePerAcre: 600, minDays: 2, icon: Compass },
  ];

  const terrainOptions = [
    { id: 'plain', name: 'Plain Open / Agricultural Land', multiplier: 1.0 },
    { id: 'undulated', name: 'Undulated / Semi-Hilly Terrain', multiplier: 1.2 },
    { id: 'dense', name: 'Dense Forest / Hill Slope', multiplier: 1.4 },
    { id: 'mining', name: 'Active Mining / Airport Runway', multiplier: 1.3 },
  ];

  const deliverableOptions = [
    { id: 'dwg', name: 'AutoCAD 2D/3D (.DWG & .DXF)', cost: 1500 },
    { id: 'contour', name: '0.5m Contour Topo Maps', cost: 2000 },
    { id: 'ortho', name: '4K Drone Orthomosaic GeoTIFF', cost: 3500 },
    { id: 'dem', name: 'Digital Elevation Model (DEM/DTM)', cost: 2500 },
    { id: 'report', name: 'Certified Report with Surveyor Seal', cost: 1500 },
    { id: 'blro', name: 'BLRO/DLRO Georeferencing Sheet', cost: 3000 },
  ];

  const toggleDeliverable = (id: string) => {
    if (deliverables.includes(id)) {
      setDeliverables(deliverables.filter((d) => d !== id));
    } else {
      setDeliverables([...deliverables, id]);
    }
  };

  // Calculations
  const selectedSurvey = surveyTypeOptions.find((s) => s.id === surveyType) || surveyTypeOptions[0];
  const selectedTerrain = terrainOptions.find((t) => t.id === terrain) || terrainOptions[0];

  const baseSurveyCost = acres * selectedSurvey.basePerAcre * selectedTerrain.multiplier;
  const deliverablesCost = deliverables.reduce((sum, dId) => {
    const item = deliverableOptions.find((o) => o.id === dId);
    return sum + (item ? item.cost : 0);
  }, 0);

  // Minimum base fee
  const estimatedTotal = Math.max(12000, Math.round((baseSurveyCost + deliverablesCost) / 500) * 500);
  const estimatedDays = Math.max(
    selectedSurvey.minDays,
    Math.ceil(acres / (surveyType === 'drone_uav' ? 80 : 25)) + 1
  );

  const handleWhatsAppSend = () => {
    const text = encodeURIComponent(
      `Hello Pramodya Group Raniganj!\n\n` +
      `I calculated a survey estimate on your website:\n` +
      `• Survey Type: ${selectedSurvey.name}\n` +
      `• Area: ${acres} Acres\n` +
      `• Terrain: ${selectedTerrain.name}\n` +
      `• Location: ${clientLocation}\n` +
      `• Deliverables: ${deliverables.join(', ')}\n` +
      `• Estimated Duration: ~${estimatedDays} Days\n` +
      `• Estimated Range: ₹${estimatedTotal.toLocaleString('en-IN')}\n\n` +
      `Please let me know when your survey team can visit the site for inspection.`
    );
    window.open(`https://wa.me/919475117744?text=${text}`, '_blank');
  };

  return (
    <section id="estimator" className="py-24 bg-[#050b14] relative overflow-hidden border-t border-white/10 font-manrope">
      {/* Glow */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Calculator className="w-3.5 h-3.5" />
            Transparent Pricing & Feasibility
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4">
            Interactive Survey Cost & Timeline Estimator
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl">
            Configure your land requirements below to get instant approximate estimates for DGPS, Drone, Topographical, Forest, or Cadastral surveys.
          </p>
        </div>

        {/* Estimator Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Form (7 Cols) */}
          <div className="lg:col-span-7 bg-white/[0.03] border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-xl shadow-2xl space-y-8">
            
            {/* Step 1: Survey Type */}
            <div>
              <label className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-3 block flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-cyan-500 text-black text-xs font-bold flex items-center justify-center">1</span>
                Select Survey Type
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {surveyTypeOptions.map((opt) => {
                  const Icon = opt.icon;
                  const isSelected = surveyType === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSurveyType(opt.id)}
                      className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'bg-cyan-500/15 border-cyan-400 text-white shadow-lg'
                          : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/10 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <Icon className={`w-5 h-5 ${isSelected ? 'text-cyan-400' : 'text-slate-400'}`} />
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-cyan-400" />}
                      </div>
                      <span className="text-sm font-semibold">{opt.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Land Acreage Slider */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-cyan-500 text-black text-xs font-bold flex items-center justify-center">2</span>
                  Total Land Area (in Acres)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="1"
                    max="1000"
                    value={acres}
                    onChange={(e) => setAcres(Math.max(1, Number(e.target.value)))}
                    className="w-20 px-3 py-1 bg-black/40 border border-white/20 rounded-xl text-center font-mono font-bold text-cyan-400 text-sm focus:outline-none focus:border-cyan-400"
                  />
                  <span className="text-xs text-slate-400">Acres (≈ {(acres * 3.025).toFixed(1)} Bigha)</span>
                </div>
              </div>
              <input
                type="range"
                min="1"
                max="200"
                value={acres}
                onChange={(e) => setAcres(Number(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-2 font-mono">
                <span>1 Acre (Plot)</span>
                <span>50 Acres</span>
                <span>100 Acres</span>
                <span>200+ Acres (Estate)</span>
              </div>
            </div>

            {/* Step 3: Terrain Type */}
            <div>
              <label className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-3 block flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-cyan-500 text-black text-xs font-bold flex items-center justify-center">3</span>
                Terrain & Surface Condition
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {terrainOptions.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTerrain(t.id)}
                    className={`p-3 rounded-xl border text-xs font-medium transition-all text-center ${
                      terrain === t.id
                        ? 'bg-blue-600/30 border-blue-400 text-white shadow-md'
                        : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Deliverables Checkboxes */}
            <div>
              <label className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-3 block flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-cyan-500 text-black text-xs font-bold flex items-center justify-center">4</span>
                Select Required Deliverables
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {deliverableOptions.map((item) => {
                  const isChecked = deliverables.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      onClick={() => toggleDeliverable(item.id)}
                      className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between text-xs ${
                        isChecked
                          ? 'bg-emerald-500/10 border-emerald-400/60 text-white'
                          : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-4 h-4 rounded flex items-center justify-center border ${
                            isChecked ? 'bg-emerald-500 border-emerald-400 text-black' : 'border-white/30'
                          }`}
                        >
                          {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                        </div>
                        <span>{item.name}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Project Location Input */}
            <div>
              <label className="text-xs font-semibold text-slate-300 mb-1.5 block">
                Project Site Location (Raniganj, Asansol, Durgapur, etc.)
              </label>
              <input
                type="text"
                value={clientLocation}
                onChange={(e) => setClientLocation(e.target.value)}
                placeholder="Enter Site Location..."
                className="w-full px-4 py-2.5 bg-black/40 border border-white/15 rounded-xl text-white text-sm focus:outline-none focus:border-cyan-400"
              />
            </div>

          </div>

          {/* Right Summary Card (5 Cols) */}
          <div className="lg:col-span-5 sticky top-24">
            <div className="bg-gradient-to-b from-[#0e1d38] to-[#070f1e] border-2 border-cyan-500/40 rounded-3xl p-6 md:p-8 backdrop-blur-2xl shadow-2xl relative overflow-hidden">
              
              {/* Header Badge */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <div>
                  <span className="text-xs uppercase tracking-widest text-cyan-400 font-bold block">
                    Estimated Survey Quote
                  </span>
                  <h3 className="text-lg font-bold text-white">Pramodya Group Feasibility</h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-mono font-bold">
                  Govt. Rates
                </span>
              </div>

              {/* Estimate Details */}
              <div className="space-y-4 mb-6 text-sm">
                <div className="flex justify-between text-slate-300 pb-2 border-b border-white/5">
                  <span>Survey Scope:</span>
                  <span className="text-white font-semibold text-right max-w-[180px]">{selectedSurvey.name}</span>
                </div>
                <div className="flex justify-between text-slate-300 pb-2 border-b border-white/5">
                  <span>Land Extent:</span>
                  <span className="text-cyan-300 font-bold">{acres} Acres</span>
                </div>
                <div className="flex justify-between text-slate-300 pb-2 border-b border-white/5">
                  <span>Terrain Complexity:</span>
                  <span className="text-white">{selectedTerrain.name}</span>
                </div>
                <div className="flex justify-between text-slate-300 pb-2 border-b border-white/5">
                  <span>Deliverables Count:</span>
                  <span className="text-emerald-400 font-bold">{deliverables.length} Formats Selected</span>
                </div>
              </div>

              {/* Timeline & Price Highlights */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-center">
                  <div className="flex items-center justify-center gap-1 text-cyan-400 text-xs font-bold mb-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Est. Timeline</span>
                  </div>
                  <p className="text-lg font-bold text-white font-mono">{estimatedDays} - {estimatedDays + 2} Days</p>
                  <p className="text-[10px] text-slate-400">Field + CAD Output</p>
                </div>

                <div className="p-3.5 rounded-2xl bg-cyan-950/40 border border-cyan-500/30 text-center">
                  <div className="flex items-center justify-center gap-1 text-amber-400 text-xs font-bold mb-1">
                    <IndianRupee className="w-3.5 h-3.5" />
                    <span>Approx Budget</span>
                  </div>
                  <p className="text-lg font-bold text-amber-300 font-mono">
                    ₹{estimatedTotal.toLocaleString('en-IN')}*
                  </p>
                  <p className="text-[10px] text-slate-400">*Excl. Govt. BLRO Fees</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={handleWhatsAppSend}
                  className="w-full py-3.5 px-6 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-black font-bold text-sm tracking-wide transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Estimate to WhatsApp (+91 94751 17744)</span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenQuoteModal({ surveyType, acres, terrain, estimatedTotal })}
                  className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-sm tracking-wide transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                >
                  <FileCheck className="w-4 h-4" />
                  <span>Request Official Sealed Quotation</span>
                </button>
              </div>

              {/* Trust Footer Note */}
              <div className="mt-5 pt-4 border-t border-white/10 flex items-center gap-2 text-[11px] text-slate-400 justify-center">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Zero hidden charges • Free site pre-inspection in Raniganj region</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
