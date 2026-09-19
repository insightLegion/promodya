import React from 'react';
import {
  Award,
  ShieldCheck,
  Zap,
  FileCheck2,
  Users,
  Plane,
  Trees,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

export const WhyUs: React.FC = () => {
  const points = [
    {
      icon: ShieldCheck,
      title: 'Govt. Approved Contractor',
      desc: 'Officially registered government survey contractor with 10+ years of unblemished performance across West Bengal state departments and municipal bodies.',
    },
    {
      icon: Plane,
      title: 'Aviation & Airport Expertise',
      desc: 'Proven credentials executing high-precision geodetic and obstacle limitation surveys for landmark projects like Sikkim Airport and Guwahati Airport.',
    },
    {
      icon: Trees,
      title: 'Forest & LiDAR Specialization',
      desc: 'Deep capabilities in dense canopy penetration, forest department boundary demarcations, environmental impact zones, and GIS spatial data generation.',
    },
    {
      icon: Zap,
      title: 'Rapid 24-Hour Deployment',
      desc: 'Headquartered in Raniganj, West Bengal, our specialized field survey teams mobilize to any site across Paschim Bardhaman, Durgapur, Asansol, and pan-Bengal within 24 hours.',
    },
    {
      icon: FileCheck2,
      title: '100% BLRO / DLRO Approval',
      desc: 'Our land demarcation drawings, Khatian/Dag reports, and boundary pillar layouts comply 100% with West Bengal Land & Land Reforms guidelines.',
    },
    {
      icon: Users,
      title: 'DGCA Certified UAV Pilots',
      desc: 'Our aerial drone operations are conducted by licensed, DGCA-certified remote pilots adhering strictly to civil aviation safety regulations.',
    },
  ];

  return (
    <section id="why-us" className="py-24 bg-[#070f1e] relative font-manrope">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5" />
            The Pramodya Standard
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4">
            Why Government Agencies & Private Developers Choose Us
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl">
            A decade of precision engineering, advanced RTK drone fleet, and landmark project deliveries across India.
          </p>
        </div>

        {/* 6-Grid Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {points.map((pt, idx) => {
            const Icon = pt.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-cyan-400/40 transition-all duration-300 flex flex-col justify-between group shadow-xl"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 group-hover:bg-cyan-500 group-hover:text-black transition-all">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {pt.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {pt.desc}
                  </p>
                </div>
                <div className="pt-6 mt-4 border-t border-white/5 flex items-center gap-2 text-xs text-cyan-400 font-medium">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Certified Accuracy Standard</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
