import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, ArrowRight, ChevronLeft, ChevronRight, X, Menu, Check, Play, Search, Star, ShieldCheck, Headset, FileCheck2, Plane, Globe } from 'lucide-react';
import { company, positioning, stats, milestones, services, serviceCategories, fleet, whyUs, samplePrompts, contactSurveyTypes, navLinks, photos } from '../../content';
import { useEstimator, surveyTypeOptions, terrainOptions, deliverableOptions, inr } from '../../lib/estimate';
import { useQuote } from '../../lib/useQuote';
import { sendEstimateToWhatsApp, sendQuoteToWhatsApp, sendContactToWhatsApp } from '../../lib/whatsapp';

const serif = { fontFamily: 'Fraunces, Georgia, serif', fontStyle: 'italic' as const, fontWeight: 400 };
const glass = 'bg-[#101820]/75 backdrop-blur-xl border border-white/10';
const teal = '#5eead4';
const servicePhotos = [photos.droneDark, photos.droneForest, photos.forestFloor, photos.airport, photos.valley, photos.map, photos.powerLines, photos.blueprint];
const shortTypes = ['DGPS', 'Drone', 'Forest', 'Cadastral'];

const Eyebrow: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="flex items-center gap-3 text-[11px] tracking-[0.25em] uppercase text-[#5eead4] mb-4"><span className="w-8 h-px bg-[#5eead4]" />{children}</p>
);
const H2: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-4xl md:text-6xl text-white leading-[1.05]" style={serif}>{children}</h2>
);
const Btn: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { solid?: boolean }> = ({ solid, className = '', ...p }) => (
  <button {...p} className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition cursor-pointer ${solid ? 'bg-[#5eead4] text-[#0b1116] hover:bg-[#99f6e4]' : 'border border-white/20 text-white hover:border-white/60'} ${className}`} />
);
const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label: string }> = ({ label, className = '', ...p }) => (
  <label className="block">
    <span className="text-[11px] uppercase tracking-wider text-[#94a3b8]">{label}</span>
    <input {...p} className={`mt-1 w-full rounded-xl bg-white/5 border border-white/10 focus:border-[#5eead4] outline-none px-3 py-2.5 text-sm text-white placeholder:text-white/30 ${className}`} />
  </label>
);
const Select: React.FC<{ label: string; value: string; onChange: (v: string) => void; options: { id: string; name: string }[] }> = ({ label, value, onChange, options }) => (
  <label className="block">
    <span className="text-[11px] uppercase tracking-wider text-[#94a3b8]">{label}</span>
    <select value={value} onChange={(e) => onChange(e.target.value)} className="mt-1 w-full rounded-xl bg-[#101820] border border-white/10 focus:border-[#5eead4] outline-none px-3 py-2.5 text-sm text-white">
      {options.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
    </select>
  </label>
);

export default function Page() {
  const quote = useQuote();
  const est = useEstimator();
  const [cat, setCat] = useState<string>('all');
  const [menu, setMenu] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', location: '', surveyType: contactSurveyTypes[0], area: '', message: '' });
  const [sent, setSent] = useState(false);
  const [q, setQ] = useState({ name: '', phone: '', location: 'Raniganj, West Bengal' });
  const [qPrompt, setQPrompt] = useState('');
  React.useEffect(() => setQPrompt(quote.prompt), [quote.prompt]);
  const f = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: e.target.value });
  const rail = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => rail.current?.scrollBy({ left: dir * 300, behavior: 'smooth' });

  return (
    <div className="bg-[#0b1116] text-[#f1f5f9] min-h-screen" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Nav */}
      <header className="absolute top-0 inset-x-0 z-40">
        <div className="max-w-7xl mx-auto px-5 h-20 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3">
            <img src={company.logo} alt={company.name} className="h-9 rounded-md bg-white px-1" />
            <span className="hidden sm:block text-[10px] tracking-[0.25em] uppercase text-[#94a3b8]">Survey · Map · Deliver</span>
          </a>
          <nav className="hidden lg:flex gap-7 text-sm text-white/80">
            {navLinks.map((l) => <a key={l.href} href={l.href} className="hover:text-[#5eead4]">{l.name}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            <a href="#services" className="hidden md:flex w-9 h-9 rounded-full border border-white/15 items-center justify-center" aria-label="Search services"><Search className="w-4 h-4" /></a>
            <span className="hidden md:flex items-center gap-1 h-9 px-3 rounded-full border border-white/15 text-xs"><Globe className="w-3.5 h-3.5" /> EN</span>
            <Btn solid onClick={() => quote.openWith()} className="hidden sm:inline-flex !py-2">Plan a survey</Btn>
            <button className="lg:hidden p-2" onClick={() => setMenu(!menu)} aria-label="Menu">{menu ? <X /> : <Menu />}</button>
          </div>
        </div>
        {menu && (
          <div className={`lg:hidden mx-4 rounded-2xl ${glass} px-5 py-4 flex flex-col gap-3 text-sm`}>
            {navLinks.map((l) => <a key={l.href} href={l.href} onClick={() => setMenu(false)}>{l.name}</a>)}
            <a href={`tel:${company.phoneTel}`} className="flex items-center gap-2"><Phone className="w-4 h-4 text-[#5eead4]" />{company.phoneDisplay}</a>
            <Btn solid onClick={() => { setMenu(false); quote.openWith(); }}>Plan a survey</Btn>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative min-h-[100vh] flex items-center overflow-hidden pt-24 pb-16">
        <img src={photos.valley} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b1116] via-[#0b1116]/60 to-[#0b1116]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1116] via-transparent to-[#0b1116]/60" />
        <svg className="absolute inset-0 w-full h-full pointer-events-none hidden lg:block" viewBox="0 0 1400 900" preserveAspectRatio="none" fill="none">
          <motion.path d="M420 560 C 600 520, 760 700, 940 420" stroke={teal} strokeWidth="1.5" strokeDasharray="6 8" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.8, delay: 0.6 }} />
          <circle cx="420" cy="560" r="5" fill={teal} />
        </svg>
        <div className="relative max-w-7xl mx-auto px-5 w-full grid lg:grid-cols-12 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="lg:col-span-7">
            <Eyebrow>The site is waiting</Eyebrow>
            <h1 className="text-5xl md:text-7xl text-white leading-[1.02]" style={serif}>Surveys That<br />Hold Up In Court.</h1>
            <p className="mt-6 max-w-lg text-[#cbd5e1] text-lg">{positioning.sub}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Btn solid onClick={() => (window.location.hash = '#services')}>Explore services <ArrowRight className="w-4 h-4" /></Btn>
              <Btn onClick={() => (window.location.hash = '#vision')}><span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center"><Play className="w-3 h-3" /></span> Watch flythrough</Btn>
            </div>
          </motion.div>

          {/* Compact estimator panel */}
          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className={`lg:col-span-5 rounded-2xl ${glass} p-5 shadow-2xl`}>
            <h3 className="text-2xl text-white" style={serif}>Where is the site?</h3>
            <p className="text-xs text-[#94a3b8] mb-4">Get an approximate survey estimate</p>
            <div className="grid grid-cols-4 gap-1 border-b border-white/10 pb-3 mb-4">
              {surveyTypeOptions.map((o, i) => (
                <button key={o.id} onClick={() => est.setSurveyType(o.id)} className={`py-2 rounded-lg text-xs font-semibold cursor-pointer ${est.surveyType === o.id ? 'bg-[#5eead4]/15 text-[#5eead4]' : 'text-white/60 hover:text-white'}`}>{shortTypes[i]}</button>
              ))}
            </div>
            <div className="space-y-3">
              <Input label="From · site location" value={est.location} onChange={(e) => est.setLocation(e.target.value)} placeholder="Raniganj / Asansol / Durgapur" />
              <div className="grid grid-cols-2 gap-3">
                <Input label="Acres" type="number" min={1} max={1000} value={est.acres} onChange={(e) => est.setAcres(+e.target.value)} />
                <Select label="Terrain" value={est.terrain} onChange={est.setTerrain} options={terrainOptions} />
              </div>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="rounded-xl bg-white/5 p-3"><div className="text-[10px] uppercase tracking-wider text-[#94a3b8] flex items-center gap-1"><Clock className="w-3 h-3" /> Timeline</div><div className="text-lg font-semibold">{est.days}–{est.days + 2} days</div></div>
                <div className="rounded-xl bg-white/5 p-3"><div className="text-[10px] uppercase tracking-wider text-[#94a3b8]">Approx budget*</div><div className="text-lg font-semibold text-[#fbbf24]">{inr(est.total)}</div></div>
              </div>
              <Btn solid className="w-full" onClick={() => sendEstimateToWhatsApp(est)}>Send to WhatsApp <ArrowRight className="w-4 h-4" /></Btn>
              <p className="text-[10px] text-[#94a3b8] text-center">*Excl. Govt. BLRO fees · <a href="#estimator" className="text-[#5eead4]">add deliverables below</a></p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Popular services carousel */}
      <section className="max-w-7xl mx-auto px-5 -mt-4 relative">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Popular surveys <a href="#services" className="text-xs text-[#5eead4] font-normal ml-2">View all</a></h3>
          <div className="flex gap-2">
            <button onClick={() => scroll(-1)} className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center cursor-pointer" aria-label="Previous"><ChevronLeft className="w-4 h-4" /></button>
            <button onClick={() => scroll(1)} className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center cursor-pointer" aria-label="Next"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
        <div ref={rail} className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 [scrollbar-width:none]">
          {services.slice(0, 6).map((s, i) => (
            <button key={s.id} onClick={() => quote.openForService(s.title)} className="snap-start shrink-0 w-56 text-left rounded-xl overflow-hidden bg-white/5 border border-white/10 hover:border-[#5eead4]/60 transition cursor-pointer">
              <img src={servicePhotos[i]} alt="" className="h-32 w-full object-cover" />
              <div className="p-3">
                <div className="font-semibold text-sm leading-tight">{s.title}</div>
                <div className="flex items-center justify-between mt-2 text-[11px] text-[#94a3b8]"><span>{s.badge}</span><span className="flex items-center gap-1 text-[#fbbf24]"><Star className="w-3 h-3 fill-current" />{s.accuracy}</span></div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Badges + stats */}
      <section className="max-w-7xl mx-auto px-5 mt-12">
        <div className={`rounded-2xl ${glass} grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10`}>
          {[[ShieldCheck, 'Govt. contractor', '10+ years registered'], [Headset, '24/7 field support', 'Emergency mobilisation'], [FileCheck2, 'BLRO compliant', 'DLRO-ready drawings'], [Plane, 'DGCA pilots', 'Licensed UAV crews']].map(([I, t, d]) => {
            const Icon = I as React.ElementType;
            return (
              <div key={t as string} className="p-5 text-center">
                <Icon className="w-6 h-6 text-[#5eead4] mx-auto" />
                <div className="text-sm font-semibold mt-2">{t as string}</div>
                <div className="text-[11px] text-[#94a3b8]">{d as string}</div>
              </div>
            );
          })}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10 text-center">
          {stats.map((s) => (
            <div key={s.label}><div className="text-3xl md:text-4xl text-white" style={serif}>{s.value}</div><div className="text-xs text-[#94a3b8] mt-1">{s.label}</div></div>
          ))}
        </div>
      </section>

      {/* Services grid */}
      <section id="services" className="max-w-7xl mx-auto px-5 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div><Eyebrow>Services</Eyebrow><H2>Every survey, one team.</H2></div>
          <div className="flex flex-wrap gap-2">
            {serviceCategories.map((c) => (
              <button key={c.id} onClick={() => setCat(c.id)} className={`rounded-full px-4 py-1.5 text-xs font-medium border cursor-pointer ${cat === c.id ? 'bg-[#5eead4] text-[#0b1116] border-[#5eead4]' : 'border-white/15 text-white/70 hover:border-white/50'}`}>{c.label}</button>
            ))}
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.filter((s) => cat === 'all' || s.category === cat).map((s) => (
            <div key={s.id} className={`rounded-2xl ${glass} p-5 flex flex-col hover:border-[#5eead4]/50 transition`}>
              <span className="text-[10px] uppercase tracking-wider text-[#5eead4]">{s.badge}</span>
              <h3 className="text-xl mt-2 text-white" style={serif}>{s.title}</h3>
              <p className="text-sm text-[#94a3b8] mt-2 flex-1">{s.description}</p>
              <ul className="mt-4 space-y-1 text-xs text-[#cbd5e1]">{s.deliverables.map((d) => <li key={d} className="flex gap-2"><Check className="w-3.5 h-3.5 text-[#5eead4] shrink-0" />{d}</li>)}</ul>
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-[#fbbf24]">{s.accuracy}</span>
                <button onClick={() => quote.openForService(s.title)} className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#5eead4] hover:text-[#0b1116] flex items-center justify-center cursor-pointer" aria-label={`Enquire about ${s.title}`}><ArrowRight className="w-4 h-4" /></button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Full estimator */}
      <section id="estimator" className="max-w-7xl mx-auto px-5 pb-24">
        <Eyebrow>Estimator</Eyebrow>
        <H2>Plan the whole job.</H2>
        <p className="mt-3 text-[#94a3b8] max-w-xl">Same estimate as the panel above, with deliverables. Zero hidden charges. Free site pre-inspection in the Raniganj region.</p>
        <div className={`rounded-2xl ${glass} p-6 md:p-8 mt-10 grid lg:grid-cols-12 gap-10`}>
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="text-xs uppercase tracking-wider text-[#94a3b8] mb-3">1 · Survey type</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {surveyTypeOptions.map((o) => (
                  <button key={o.id} onClick={() => est.setSurveyType(o.id)} className={`text-left rounded-xl p-4 border cursor-pointer ${est.surveyType === o.id ? 'border-[#5eead4] bg-[#5eead4]/10' : 'border-white/10 hover:border-white/30'}`}>
                    <div className="text-sm font-semibold">{o.name}</div><div className="text-xs text-[#94a3b8] mt-1">from {inr(o.basePerAcre)}/acre</div>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="flex justify-between items-end mb-2"><p className="text-xs uppercase tracking-wider text-[#94a3b8]">2 · Land area</p><span className="text-sm">{est.acres} acres · ≈ {est.bigha} bigha</span></div>
              <input type="range" min={1} max={200} value={est.acres} onChange={(e) => est.setAcres(+e.target.value)} className="w-full accent-[#5eead4]" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-[#94a3b8] mb-3">3 · Terrain</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {terrainOptions.map((t) => <button key={t.id} onClick={() => est.setTerrain(t.id)} className={`rounded-xl p-3 text-xs text-left border cursor-pointer ${est.terrain === t.id ? 'bg-[#5eead4] text-[#0b1116] border-[#5eead4]' : 'border-white/10 hover:border-white/30'}`}>{t.name}</button>)}
              </div>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-[#94a3b8] mb-3">4 · Deliverables</p>
              <div className="grid sm:grid-cols-2 gap-2">
                {deliverableOptions.map((d) => {
                  const on = est.deliverables.includes(d.id);
                  return (
                    <button key={d.id} onClick={() => est.toggleDeliverable(d.id)} className={`flex items-center gap-3 text-left text-sm rounded-xl px-3 py-2.5 border cursor-pointer ${on ? 'border-[#5eead4]/60 bg-[#5eead4]/10' : 'border-white/10'}`}>
                      <span className={`w-4 h-4 rounded border flex items-center justify-center ${on ? 'bg-[#5eead4] border-[#5eead4] text-[#0b1116]' : 'border-white/30'}`}>{on && <Check className="w-3 h-3" />}</span>
                      <span className="flex-1">{d.name}</span><span className="text-xs text-[#94a3b8]">+{inr(d.cost)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            <Input label="Project site location" value={est.location} onChange={(e) => est.setLocation(e.target.value)} />
          </div>
          <div className="lg:col-span-5">
            <div className="sticky top-6 rounded-2xl bg-[#0b1116] border border-white/10 p-6">
              <div className="text-xs uppercase tracking-wider text-[#5eead4]">Estimated survey quote</div>
              <dl className="text-sm space-y-2 py-5 border-b border-white/10">
                {[['Scope', est.survey.name], ['Extent', `${est.acres} acres`], ['Terrain', est.terrainInfo.name], ['Formats', `${est.deliverables.length} selected`], ['Site', est.location]].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4"><dt className="text-[#94a3b8]">{k}</dt><dd className="text-right">{v}</dd></div>
                ))}
              </dl>
              <div className="grid grid-cols-2 gap-3 py-5">
                <div className="rounded-xl bg-white/5 p-3"><div className="text-[10px] uppercase tracking-wider text-[#94a3b8]">Timeline</div><div className="text-xl font-semibold">{est.days}–{est.days + 2} days</div></div>
                <div className="rounded-xl bg-white/5 p-3"><div className="text-[10px] uppercase tracking-wider text-[#94a3b8]">Approx budget*</div><div className="text-xl font-semibold text-[#fbbf24]">{inr(est.total)}</div></div>
              </div>
              <div className="grid gap-2">
                <Btn solid onClick={() => sendEstimateToWhatsApp(est)}>Send estimate on WhatsApp</Btn>
                <Btn onClick={() => quote.openForEstimate(est)}>Request sealed quotation</Btn>
              </div>
              <p className="text-[10px] text-[#94a3b8] mt-3">*Excludes Govt. BLRO fees. Field + CAD output.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Fleet */}
      <section id="technology" className="max-w-7xl mx-auto px-5 pb-24">
        <Eyebrow>Instruments</Eyebrow>
        <H2>What we fly and carry.</H2>
        <div className="grid md:grid-cols-2 gap-5 mt-10">
          {fleet.map((it, i) => (
            <div key={it.name} className={`rounded-2xl overflow-hidden ${glass}`}>
              <img src={[photos.droneDark, photos.droneForest, photos.siteTopDown, photos.blueprint][i]} alt="" className="h-40 w-full object-cover" />
              <div className="p-6">
                <div className="flex items-center justify-between"><span className="text-[10px] uppercase tracking-wider text-[#5eead4]">{it.category}</span><span className="text-[10px] rounded-full border border-white/15 px-2 py-0.5">{it.tag}</span></div>
                <h3 className="text-2xl text-white mt-2" style={serif}>{it.name}</h3>
                <p className="text-xs text-[#fbbf24] mt-2">{it.specs}</p>
                <p className="text-sm text-[#94a3b8] mt-3">{it.desc}</p>
                <div className="flex flex-wrap gap-2 mt-4">{it.features.map((x) => <span key={x} className="text-[11px] rounded-full bg-white/5 px-2.5 py-1">{x}</span>)}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Vision */}
      <section id="vision" className="relative py-32 overflow-hidden">
        <img src={photos.mountains} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#0b1116]/70" />
        <div className="relative max-w-3xl mx-auto px-5 text-center">
          <Eyebrow>Projects &amp; purpose</Eyebrow>
          <p className="text-2xl md:text-3xl text-white" style={serif}>{positioning.mission}</p>
          <div className="text-7xl md:text-8xl text-[#5eead4] my-8" style={{ fontFamily: '"Marck Script", cursive' }}>{positioning.signature}</div>
          <p className="text-[#cbd5e1]">{positioning.story1}</p>
          <p className="text-[#cbd5e1] mt-4">{positioning.story2}</p>
          <div className="grid sm:grid-cols-4 gap-3 mt-10">
            {milestones.map((m) => <div key={m.title} className={`rounded-xl ${glass} p-3 text-xs`}><b className="block text-white">{m.title}</b><span className="text-[#94a3b8]">{m.detail}</span></div>)}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section id="why-us" className="max-w-7xl mx-auto px-5 py-24">
        <Eyebrow>Why Pramodya</Eyebrow>
        <H2>Chosen by agencies and developers.</H2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
          {whyUs.map((w) => (
            <div key={w.title} className={`rounded-2xl ${glass} p-6`}>
              <Check className="w-5 h-5 text-[#5eead4]" />
              <h3 className="font-semibold mt-3">{w.title}</h3>
              <p className="text-sm text-[#94a3b8] mt-2">{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-7xl mx-auto px-5 pb-24 grid lg:grid-cols-12 gap-8">
        <div className={`lg:col-span-5 rounded-2xl ${glass} p-7`}>
          <Eyebrow>Contact</Eyebrow>
          <H2>Raniganj HQ</H2>
          <ul className="mt-8 space-y-4 text-sm">
            <li className="flex gap-3"><MapPin className="w-5 h-5 text-[#5eead4] shrink-0" /><span>{company.address}<br /><span className="text-[#94a3b8]">{company.addressNote}</span></span></li>
            <li className="flex gap-3"><Phone className="w-5 h-5 text-[#5eead4] shrink-0" /><a href={`tel:${company.phoneTel}`} className="text-lg font-semibold">{company.phoneDisplay}</a></li>
            <li className="flex gap-3"><Mail className="w-5 h-5 text-[#5eead4] shrink-0" /><a href={`mailto:${company.email}`}>{company.email}</a></li>
            <li className="flex gap-3"><Clock className="w-5 h-5 text-[#5eead4] shrink-0" /><span>{company.hours}<br /><span className="text-[#94a3b8]">{company.hoursNote}</span></span></li>
          </ul>
        </div>
        <div className={`lg:col-span-7 rounded-2xl ${glass} p-7`}>
          {sent ? (
            <div className="text-center py-10"><h3 className="text-3xl text-white" style={serif}>Request received</h3><p className="text-[#94a3b8] mt-2">Our Raniganj office will call {form.phone} shortly.</p></div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid sm:grid-cols-2 gap-4">
              <Input label="Full name *" required value={form.name} onChange={f('name')} placeholder="e.g. Rajesh Mukherjee" />
              <Input label="Phone / WhatsApp *" required type="tel" value={form.phone} onChange={f('phone')} placeholder={company.phoneDisplay} />
              <Input label="Email" type="email" value={form.email} onChange={f('email')} placeholder="email@example.com" />
              <Input label="Project site location *" required value={form.location} onChange={f('location')} placeholder="Raniganj / Jamuria / Asansol" />
              <Select label="Survey type" value={form.surveyType} onChange={(v) => setForm({ ...form, surveyType: v })} options={contactSurveyTypes.map((t) => ({ id: t, name: t }))} />
              <Input label="Approx land area" value={form.area} onChange={f('area')} placeholder="e.g. 25 acres / 5 bigha" />
              <label className="block sm:col-span-2"><span className="text-[11px] uppercase tracking-wider text-[#94a3b8]">Requirements</span>
                <textarea rows={3} value={form.message} onChange={f('message')} placeholder="Contour intervals, deadlines, deliverables..." className="mt-1 w-full rounded-xl bg-white/5 border border-white/10 focus:border-[#5eead4] outline-none px-3 py-2.5 text-sm placeholder:text-white/30" /></label>
              <div className="sm:col-span-2 flex flex-wrap gap-3">
                <Btn solid type="submit">Submit quotation request</Btn>
                <Btn type="button" onClick={() => sendContactToWhatsApp(form)}>Chat on WhatsApp</Btn>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 py-14 grid md:grid-cols-4 gap-10 text-sm">
          <div className="md:col-span-2">
            <img src={company.logo} alt={company.name} className="h-10 rounded-md bg-white px-1" />
            <p className="text-[#94a3b8] mt-4 max-w-sm">{company.tagline}. {company.years} years Govt. contractor, {company.city}, {company.state}.</p>
            <p className="text-[#94a3b8] mt-3 text-xs">Serving: {company.serving}</p>
          </div>
          <div><p className="text-xs uppercase tracking-wider text-[#5eead4] mb-3">Quick links</p>{navLinks.map((l) => <a key={l.href} href={l.href} className="block py-1 hover:text-[#5eead4]">{l.name}</a>)}</div>
          <div><p className="text-xs uppercase tracking-wider text-[#5eead4] mb-3">Services</p>{services.slice(0, 6).map((s) => <a key={s.id} href="#services" className="block py-1 text-[#94a3b8] hover:text-white">{s.title}</a>)}</div>
        </div>
        <div className="border-t border-white/10 text-[11px] text-[#94a3b8] py-5 px-5 text-center pb-16">© {new Date().getFullYear()} {company.name} · {company.address}</div>
      </footer>

      {/* Quote modal */}
      {quote.open && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur flex items-center justify-center p-4" onClick={quote.close}>
          <div className={`rounded-2xl ${glass} w-full max-w-lg p-7 relative`} onClick={(e) => e.stopPropagation()}>
            <button onClick={quote.close} className="absolute top-4 right-4 cursor-pointer" aria-label="Close"><X /></button>
            <Eyebrow>Fast-track survey quote</Eyebrow>
            <h3 className="text-3xl text-white" style={serif}>Instant consultation</h3>
            <p className="text-xs text-[#94a3b8] mt-1">Raniganj central office · {company.phoneDisplay}</p>
            <div className="grid sm:grid-cols-2 gap-4 mt-6">
              <Input label="Your name" value={q.name} onChange={(e) => setQ({ ...q, name: e.target.value })} placeholder="Name / company" />
              <Input label="Phone / WhatsApp" type="tel" value={q.phone} onChange={(e) => setQ({ ...q, phone: e.target.value })} placeholder={company.phoneDisplay} />
              <div className="sm:col-span-2"><Input label="Site location" value={q.location} onChange={(e) => setQ({ ...q, location: e.target.value })} /></div>
              <label className="block sm:col-span-2"><span className="text-[11px] uppercase tracking-wider text-[#94a3b8]">Requirements</span>
                <textarea rows={3} value={qPrompt} onChange={(e) => setQPrompt(e.target.value)} className="mt-1 w-full rounded-xl bg-white/5 border border-white/10 focus:border-[#5eead4] outline-none px-3 py-2.5 text-sm" /></label>
            </div>
            <div className="flex flex-wrap gap-2 mt-3">{samplePrompts.map((p) => <button key={p.label} onClick={() => setQPrompt(p.text)} className="text-[11px] rounded-full border border-white/15 px-3 py-1 hover:border-[#5eead4] cursor-pointer">{p.label}</button>)}</div>
            <Btn solid className="w-full mt-6" onClick={() => sendQuoteToWhatsApp({ ...q, prompt: qPrompt })}>Send on WhatsApp</Btn>
          </div>
        </div>
      )}
    </div>
  );
}
