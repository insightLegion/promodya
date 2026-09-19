import React from 'react';
import {
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Award,
  ArrowUp,
  Compass,
  Plane,
  Trees,
} from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#03070f] text-slate-400 text-xs border-t border-white/10 pt-16 pb-12 relative overflow-hidden font-manrope">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Col 1: Brand & Bio (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-white/95 rounded-xl p-1.5 shadow-md inline-flex items-center justify-center">
                <img
                  src="/pramodya.png"
                  alt="Pramodya Group"
                  className="h-10 w-auto object-contain"
                />
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-white block">
                  PRAMODYA <span className="text-cyan-400 font-light">GROUP</span>
                </span>
                <span className="text-[10px] uppercase tracking-widest text-slate-400 font-medium">
                  Land Surveyors & Drone Consultants
                </span>
              </div>
            </div>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Headquartered in Raniganj, West Bengal, Pramodya Group is a premier government contractor with over 10+ years of geodetic survey, DGPS RTK mapping, drone photogrammetry, and cadastral demarcation excellence. Notable milestones include Sikkim Airport, Guwahati Airport, and extensive State Forest Mapping.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-[11px]">
                <ShieldCheck className="w-3 h-3 text-cyan-400" /> Govt. Approved Contractor
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-950/60 border border-blue-500/30 text-blue-300 text-[11px]">
                <Plane className="w-3 h-3 text-blue-400" /> Sikkim & Guwahati Airports
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-[11px]">
                <Trees className="w-3 h-3 text-emerald-400" /> Forest Mapping
              </span>
            </div>
          </div>

          {/* Col 2: Core Services */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Our Services</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#services" className="hover:text-cyan-400 transition-colors">
                  DGPS RTK Geodetic Survey
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-cyan-400 transition-colors">
                  Drone Aerial 3D Mapping & LiDAR
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-cyan-400 transition-colors">
                  Forest Mapping & Canopy Surveys
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-cyan-400 transition-colors">
                  Airport Runway & OLS Alignments
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-cyan-400 transition-colors">
                  Topographical & Contour Survey
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-cyan-400 transition-colors">
                  Cadastral & Mouza Demarcation
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-cyan-400 transition-colors">
                  Highway Alignment & RoW
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Navigation */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Quick Links</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#estimator" className="hover:text-cyan-400 transition-colors">
                  Online Survey Cost Estimator
                </a>
              </li>
              <li>
                <a href="#technology" className="hover:text-cyan-400 transition-colors">
                  Survey Equipment & Tech Fleet
                </a>
              </li>
              <li>
                <a href="#vision" className="hover:text-cyan-400 transition-colors">
                  Founder Vision & Airport Milestones
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-cyan-400 transition-colors">
                  Govt. Contractor Credentials
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-cyan-400 transition-colors">
                  Raniganj Office & Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Raniganj Office */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Office Location</h4>
            <div className="space-y-2 text-xs text-slate-300">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>Raniganj, Paschim Bardhaman, West Bengal 713347, India</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <a href="tel:+919475117744" className="hover:text-cyan-400 font-bold text-white">
                  +91 94751 17744
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href="mailto:support@pramodyagroup.com" className="hover:text-cyan-400 font-medium">
                  support@pramodyagroup.com
                </a>
              </p>
            </div>
            <div className="pt-2">
              <span className="text-[11px] text-slate-400 block font-semibold">Serving:</span>
              <span className="text-[11px] text-slate-400">
                Raniganj, Asansol, Durgapur, Kolkata, Sikkim, Assam & Pan-India
              </span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} <strong>Pramodya Group</strong>. All Rights Reserved. Govt. Approved Land Survey & Geospatial Consultants.
          </div>
          
          <div className="flex items-center gap-6">
            <span className="text-[11px] text-slate-400">
              Compliant with West Bengal Land & Land Reforms (WBLR)
            </span>
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors cursor-pointer"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
