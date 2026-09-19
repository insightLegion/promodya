import React from 'react';
import {
  Cpu,
  Satellite,
  Plane,
  Crosshair,
  MonitorCheck,
  ShieldAlert,
  Zap,
  CheckCircle,
} from 'lucide-react';

export const TechFleet: React.FC = () => {
  const instruments = [
    {
      name: 'Trimble & CHCNAV RTK DGPS Receivers',
      category: 'Geodetic GNSS',
      icon: Satellite,
      specs: '800+ Tracking Channels • GPS, GLONASS, Galileo, BeiDou, NavIC • 8mm Horizontal RTK Accuracy',
      desc: 'Our survey field teams deploy dual-frequency geodetic RTK receivers for establishing high-order geodetic control networks, cadastral pillars, and centimeter-perfect boundary baselines.',
      features: ['Real-Time Kinematic (RTK)', 'Long-range UHF & 4G Base/Rover', 'Sub-cm Repeatability'],
      tag: 'Millimeter Precision',
    },
    {
      name: 'DJI Matrice & Mavic 3 Enterprise RTK UAVs',
      category: 'Aerial Drone Fleet',
      icon: Plane,
      specs: '4/3 CMOS Mechanical Shutter • Centimeter-level RTK Positioning • 45-min Flight Endurance',
      desc: 'Equipped with full DGCA-compliant enterprise survey drones, high-resolution photogrammetric sensors, and LiDAR payloads for rapid large-scale topographical mapping.',
      features: ['1.2 cm/pixel GSD', 'Thermal & Multispectral capable', 'Automated Grid Missions'],
      tag: 'DGCA Certified UAV',
    },
    {
      name: 'Leica & Topcon 1" Precision Total Stations',
      category: 'Optical Surveying',
      icon: Crosshair,
      specs: '1-Second Angular Accuracy • 5000m Prism Range • Dual Axis Electronic Compensator',
      desc: 'Used for dense built-up zones, bridge structural alignments, railway track profiling, and steep mining quarry high-walls where line-of-sight precision is critical.',
      features: ['Reflectorless EDM 1000m', 'Laser Plummet & Auto-target', 'Cadastral Pinpoint Spot'],
      tag: '1-Second Angle Standard',
    },
    {
      name: 'GIS & Photogrammetry Processing Lab',
      category: 'Software & Cloud',
      icon: MonitorCheck,
      specs: 'Pix4Dmapper • Agisoft Metashape • AutoCAD Civil 3D • ArcGIS Pro • Global Mapper',
      desc: 'In-house high-performance GPU rendering workstations processing gigabytes of raw drone point clouds, generating contour elevation lines, Mouza geo-overlays, and 3D terrain meshes.',
      features: ['Full West Bengal Mouza Database', 'AutoCAD DWG/DXF Ready', 'Automated Volumetric Cut/Fill'],
      tag: 'Govt. Format Ready',
    },
  ];

  return (
    <section id="technology" className="py-24 bg-[#070f1e] relative">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Cpu className="w-3.5 h-3.5" />
            Cutting-Edge Instrument Fleet
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4">
            Advanced Geodetic & Aerial Technology
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl">
            We invest continuously in the world’s most advanced geospatial hardware and photogrammetry suites to ensure 100% data reliability for engineering and government approvals.
          </p>
        </div>

        {/* Instruments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {instruments.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white/[0.03] hover:bg-white/[0.05] border border-white/10 hover:border-cyan-400/40 rounded-3xl p-8 transition-all duration-300 flex flex-col justify-between shadow-2xl relative overflow-hidden group"
              >
                {/* Glow background */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/15 transition-all" />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 flex items-center justify-center text-cyan-300">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-bold tracking-widest text-cyan-400 block">
                          {item.category}
                        </span>
                        <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                          {item.name}
                        </h3>
                      </div>
                    </div>
                    <span className="text-[10px] px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono font-bold">
                      {item.tag}
                    </span>
                  </div>

                  {/* Specs Pill */}
                  <div className="p-3 rounded-xl bg-black/40 border border-white/10 text-xs font-mono text-amber-300/90 mb-4 flex items-center gap-2">
                    <Zap className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{item.specs}</span>
                  </div>

                  {/* Description */}
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>

                {/* Features list */}
                <div className="border-t border-white/10 pt-4 flex flex-wrap gap-2">
                  {item.features.map((feat, fIdx) => (
                    <span
                      key={fIdx}
                      className="inline-flex items-center gap-1.5 text-xs text-slate-300 bg-white/5 border border-white/5 px-3 py-1 rounded-lg"
                    >
                      <CheckCircle className="w-3 h-3 text-cyan-400" />
                      {feat}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
