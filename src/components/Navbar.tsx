import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Menu, X, ShieldCheck, ChevronRight, FileText } from 'lucide-react';

interface NavbarProps {
  onOpenQuoteModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuoteModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Cost Estimator', href: '#estimator' },
    { name: 'Technology & Fleet', href: '#technology' },
    { name: 'Vision & Airports', href: '#vision' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Top Utility Bar */}
      <div className="bg-[#050b14]/95 text-slate-300 text-xs py-2 px-4 border-b border-white/10 hidden md:block z-50 relative font-manrope">
        <div className="max-w-[1360px] mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-cyan-400 font-medium">
              <ShieldCheck className="w-4 h-4 text-cyan-400" /> Govt. Approved Land Survey Contractor (10+ Years)
            </span>
            <span className="text-slate-400 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-blue-400" /> Raniganj, West Bengal
            </span>
            <span className="text-amber-300/90 text-[11px] font-semibold">
              ✈️ Sikkim Airport • Guwahati Airport • Forest Mapping
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="mailto:support@pramodyagroup.com"
              className="hover:text-cyan-400 transition-colors flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5 text-blue-400" /> support@pramodyagroup.com
            </a>
            <a
              href="tel:+919475117744"
              className="hover:text-cyan-400 transition-colors flex items-center gap-1.5 font-bold text-white tracking-wide"
            >
              <Phone className="w-3.5 h-3.5 text-cyan-400 animate-pulse" /> +91 94751 17744
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <header
        className={`sticky top-0 left-0 right-0 z-40 transition-all duration-300 font-manrope ${
          scrolled
            ? 'bg-[#070f1e]/90 backdrop-blur-xl border-b border-white/15 py-3 shadow-2xl shadow-black/50'
            : 'bg-[#070f1e]/40 backdrop-blur-md border-b border-white/10 py-4'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Brand Logo & Wordmark */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="bg-white/95 rounded-xl p-1.5 shadow-md flex items-center justify-center transition-transform group-hover:scale-105">
              <img
                src="/pramodya.png"
                alt="Pramodya Group Logo"
                className="h-9 md:h-11 w-auto object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg md:text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
                PRAMODYA <span className="text-cyan-400 font-light">GROUP</span>
              </span>
              <span className="text-[10px] md:text-[11px] uppercase tracking-widest text-slate-400 font-medium">
                DGPS • Drone Survey • Raniganj
              </span>
            </div>
          </a>

          {/* Center Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3.5 py-2 text-sm font-medium text-slate-200 hover:text-cyan-400 rounded-lg hover:bg-white/5 transition-all tracking-wide"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+919475117744"
              className="hidden xl:flex items-center gap-1.5 text-xs text-slate-300 hover:text-white font-medium px-3 py-2 rounded-lg bg-white/5 border border-white/10"
            >
              <Phone className="w-3.5 h-3.5 text-cyan-400" />
              <span>+91 94751 17744</span>
            </a>

            <button
              onClick={onOpenQuoteModal}
              className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold text-xs md:text-sm uppercase tracking-wider px-5 py-2.5 rounded-full shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all hover:scale-[1.03] active:scale-95 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Get Instant Quote</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#070f1e]/95 backdrop-blur-2xl border-b border-white/15 px-6 py-5 flex flex-col gap-3 animate-in fade-in slide-in-from-top-4 duration-200 font-manrope">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 text-base font-medium text-slate-200 hover:text-cyan-400 border-b border-white/5 flex items-center justify-between"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-slate-500" />
              </a>
            ))}
            <div className="pt-3 flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuoteModal();
                }}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold py-3 rounded-xl shadow-lg"
              >
                <FileText className="w-4 h-4" />
                <span>Get Instant Quote</span>
              </button>
              <a
                href="tel:+919475117744"
                className="w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white font-medium py-3 rounded-xl"
              >
                <Phone className="w-4 h-4 text-cyan-400" />
                <span>Call Raniganj: +91 94751 17744</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
