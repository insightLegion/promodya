import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, ArrowUpRight, X, Menu, Check, Send, MessageCircle, Globe, AtSign } from 'lucide-react';
import { company, positioning, stats, milestones, services, fleet, whyUs, samplePrompts, contactSurveyTypes, navLinks, photos } from '../../content';
import { useEstimator, surveyTypeOptions, terrainOptions, deliverableOptions, inr } from '../../lib/estimate';
import { useQuote } from '../../lib/useQuote';
import { sendEstimateToWhatsApp, sendQuoteToWhatsApp, sendContactToWhatsApp } from '../../lib/whatsapp';

const display = { fontFamily: '"Bricolage Grotesque", "Manrope", sans-serif', letterSpacing: '-0.03em' };
const Hi: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="bg-[#c9d6b8] px-2 rounded-md box-decoration-clone">{children}</span>
);
const Pill: React.FC<{ children: React.ReactNode; dark?: boolean; className?: string }> = ({ children, dark, className = '' }) => (
  <span className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold ${dark ? 'bg-[#121412] text-white' : 'border border-[#111]/20 text-[#111]'} ${className}`}>{children}</span>
);
const Btn: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { tone?: 'olive' | 'dark' | 'light' }> = ({ tone = 'olive', className = '', ...p }) => (
  <button
    {...p}
    className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition cursor-pointer ${
      tone === 'olive' ? 'bg-[#3f5a36] text-white hover:bg-[#2f4528]' : tone === 'dark' ? 'bg-[#121412] text-white hover:bg-black' : 'bg-white text-[#111] border border-[#111]/15 hover:border-[#111]'
    } ${className}`}
  />
);
const Arrow: React.FC<{ onClick?: () => void; label: string; light?: boolean }> = ({ onClick, label, light }) => (
  <button onClick={onClick} aria-label={label} className={`w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition ${light ? 'bg-white text-[#111] hover:bg-[#c9d6b8]' : 'bg-[#121412] text-white hover:bg-[#3f5a36]'}`}>
    <ArrowUpRight className="w-4 h-4" />
  </button>
);
const inputCls = 'w-full rounded-full bg-white border border-[#111]/15 focus:border-[#3f5a36] outline-none px-5 py-3 text-sm placeholder:text-[#5b5b5b]/60';
const Field: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label: string }> = ({ label, ...p }) => (
  <label className="block">
    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5b5b5b] ml-4">{label}</span>
    <input {...p} className={`mt-1 ${inputCls}`} />
  </label>
);
const Eyebrow: React.FC<{ children: React.ReactNode }> = ({ children }) => <Pill className="bg-white mb-5">{children}</Pill>;
const H2: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-4xl md:text-6xl font-bold leading-[1.02] text-[#111]" style={display}>{children}</h2>
);
const Photo: React.FC<{ src: string; className?: string }> = ({ src, className = '' }) => (
  <div className={`overflow-hidden rounded-3xl group ${className}`}><img src={src} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" /></div>
);
const Pin: React.FC<{ text: string; className: string; delay?: number }> = ({ text, className, delay = 0 }) => (
  <motion.div animate={{ y: [0, -4, 0, 4, 0] }} transition={{ duration: 3, repeat: Infinity, delay }} className={`absolute ${className} flex items-center gap-2`}>
    <span className="w-3 h-3 rounded-full bg-white ring-4 ring-white/40" />
    <span className="bg-white rounded-full px-3 py-1.5 text-xs font-semibold shadow-lg">{text}</span>
  </motion.div>
);

export default function Page() {
  const quote = useQuote();
  const est = useEstimator();
  const [menu, setMenu] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', location: '', surveyType: contactSurveyTypes[0], area: '', message: '' });
  const [sent, setSent] = useState(false);
  const [q, setQ] = useState({ name: '', phone: '', location: 'Raniganj, West Bengal' });
  const [qPrompt, setQPrompt] = useState('');
  React.useEffect(() => setQPrompt(quote.prompt), [quote.prompt]);
  const f = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: e.target.value });
  const tickerItems = ['DGPS', 'DRONE', 'LiDAR', 'CADASTRAL', 'AIRPORT', 'GIS', 'TOPOGRAPHY', 'BLRO'];

  return (
    <div className="bg-[#f4f1ea] text-[#111] min-h-screen" style={{ fontFamily: 'Manrope, sans-serif' }}>
      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-[#f4f1ea]/90 backdrop-blur">
        <div className="max-w-7xl mx-auto px-5 h-16 grid grid-cols-3 items-center">
          <button onClick={() => setMenu(!menu)} aria-label="Menu" className="w-10 h-10 rounded-full border border-[#111]/20 flex items-center justify-center cursor-pointer hover:bg-white">{menu ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}</button>
          <a href="#" className="justify-self-center flex items-center gap-2"><img src={company.logo} alt={company.name} className="h-8" /></a>
          <a href="#contact" className="justify-self-end rounded-full border border-[#111]/30 px-4 py-2 text-xs font-semibold uppercase tracking-wider hover:bg-[#121412] hover:text-white transition">Contact us</a>
        </div>
        {menu && (
          <nav className="max-w-7xl mx-auto px-5 pb-5 flex flex-wrap gap-2">
            {navLinks.map((l) => <a key={l.href} href={l.href} onClick={() => setMenu(false)} className="rounded-full bg-white px-4 py-2 text-sm font-semibold hover:bg-[#c9d6b8]">{l.name}</a>)}
            <a href={`tel:${company.phoneTel}`} className="rounded-full bg-[#121412] text-white px-4 py-2 text-sm font-semibold">{company.phoneDisplay}</a>
          </nav>
        )}
      </header>

      {/* Hero bento */}
      <section className="max-w-7xl mx-auto px-5 pt-6 pb-14 grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 flex flex-col justify-between gap-10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] max-w-xs leading-relaxed">We are a Govt. contractor survey team in Raniganj on a mission to map Bengal's land with millimetre precision.</p>
            <div className="flex flex-wrap gap-2 mt-6">
              <Pill dark>DGPS</Pill><Pill>Drone</Pill><Pill>Cadastral</Pill>
            </div>
            <div className="flex items-center gap-4 mt-8">
              <div className="flex -space-x-3">
                {[photos.drafting, photos.droneDark].map((p) => <img key={p} src={p} alt="" className="w-12 h-12 rounded-full object-cover ring-4 ring-[#f4f1ea]" />)}
              </div>
              <div>
                <div className="text-5xl font-bold leading-none" style={display}>{company.years}<span className="text-2xl ml-1">yrs</span></div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-[#5b5b5b] mt-1">Govt. survey contractor</div>
              </div>
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-[1.0]" style={display}>
            Surveys Under
            <span className="inline-block align-middle mx-3 w-16 h-10 md:w-24 md:h-14 rounded-full overflow-hidden"><img src={photos.sunriseField} alt="" className="w-full h-full object-cover" /></span>
            The Open Skies
          </h1>
        </div>
        <div className="lg:col-span-7 relative">
          <Photo src={photos.droneForest} className="h-[460px] lg:h-[620px]" />
          <div className="absolute top-5 right-5"><Arrow label="Get a quote" onClick={() => quote.openWith()} light /></div>
          <Pin text="Forest LiDAR" className="top-[28%] right-[12%]" />
          <Pin text="Boundary pillar" className="top-[58%] right-[22%]" delay={1.2} />
          <div className="absolute left-5 bottom-5 w-64 bg-white rounded-3xl p-4 shadow-xl">
            <Photo src={photos.aerialSite} className="h-28 rounded-2xl" />
            <p className="text-sm font-semibold mt-3">We'll help you plan an accurate survey.</p>
            <div className="flex items-center gap-2 mt-3">
              <img src={company.logo} alt="" className="w-8 h-8 rounded-full object-contain bg-white border border-[#111]/10" />
              <div><div className="text-xs font-bold">{company.name}</div><div className="text-[10px] text-[#5b5b5b]">{company.city}, {company.state}</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* Ticker */}
      <div className="bg-[#e3e9d6] overflow-hidden py-4">
        <div className="marquee flex whitespace-nowrap text-2xl font-bold" style={display}>
          {[0, 1].map((k) => (
            <span key={k} className="flex">{tickerItems.map((t) => <span key={t} className="px-8 flex items-center gap-8">{t}<span className="text-[#3f5a36]">✦</span></span>)}</span>
          ))}
        </div>
      </div>

      {/* Insight + headline */}
      <section className="max-w-7xl mx-auto px-5 py-20 grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 bg-white rounded-3xl p-4 grid grid-cols-2 gap-4">
          <Photo src={photos.sunriseField} className="h-64 rounded-2xl" />
          <div className="flex flex-col justify-between py-2">
            <div className="flex items-center justify-between"><Pill>Insight</Pill><span className="w-8 h-8 rounded-full bg-[#e3e9d6] flex items-center justify-center text-xs">✦</span></div>
            <div>
              <p className="text-xs text-[#5b5b5b]">Since {company.since}</p>
              <p className="font-bold mt-1 leading-snug">We believe that an accurate boundary is a shared duty.</p>
            </div>
            <a href="#services" className="text-xs font-semibold inline-flex items-center gap-1">Learn more <ArrowUpRight className="w-3 h-3" /></a>
          </div>
        </div>
        <div className="lg:col-span-7 lg:pl-8">
          <H2>Get accurate data on your land, <Hi>boundaries and terrain.</Hi></H2>
          <div className="flex flex-col sm:flex-row sm:items-end gap-6 mt-8">
            <a href="#vision" className="inline-flex items-center justify-between gap-6 rounded-full border border-[#111]/20 pl-5 pr-1.5 py-1.5 text-xs font-semibold uppercase tracking-wider">About <span className="w-8 h-8 rounded-full bg-[#e3e9d6] flex items-center justify-center">✦</span></a>
            <p className="text-[10px] uppercase tracking-[0.15em] text-[#5b5b5b] max-w-xs leading-relaxed">{positioning.sub}</p>
          </div>
        </div>
      </section>

      {/* Services bento */}
      <section id="services" className="max-w-7xl mx-auto px-5 py-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div><Eyebrow>Services</Eyebrow><H2>Everything we <Hi>measure.</Hi></H2></div>
          <p className="text-sm text-[#5b5b5b] max-w-sm">Eight survey services, one field team, every deliverable in the format your department expects.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[minmax(190px,auto)]">
          {services.map((s, i) => {
            const photo = i === 1 ? photos.droneForest : i === 5 ? photos.blueprint : null;
            return photo ? (
              <div key={s.id} className="relative rounded-3xl overflow-hidden row-span-2 min-h-[380px] group cursor-pointer" onClick={() => quote.openForService(s.title)}>
                <img src={photo} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute top-4 right-4"><Arrow label={`Enquire about ${s.title}`} light /></div>
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <Pill className="bg-white/20 backdrop-blur text-white border-white/30">{s.badge}</Pill>
                  <h3 className="text-2xl font-bold mt-3 leading-tight" style={display}>{s.title}</h3>
                  <p className="text-xs text-white/80 mt-1">{s.short}</p>
                </div>
              </div>
            ) : (
              <div key={s.id} className="bg-white rounded-3xl p-5 flex flex-col justify-between hover:shadow-lg transition">
                <div>
                  <div className="flex items-start justify-between gap-2"><Pill>{s.badge}</Pill><Arrow label={`Enquire about ${s.title}`} onClick={() => quote.openForService(s.title)} /></div>
                  <h3 className="text-xl font-bold mt-4 leading-tight" style={display}>{s.title}</h3>
                  <p className="text-xs text-[#5b5b5b] mt-2">{s.short}</p>
                </div>
                <div className="mt-4 inline-flex self-start rounded-full bg-[#e3e9d6] px-3 py-1 text-[11px] font-semibold text-[#3f5a36]">{s.accuracy}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Estimator */}
      <section id="estimator" className="max-w-7xl mx-auto px-5 py-20">
        <div className="text-center mb-10"><Eyebrow>Estimator</Eyebrow><H2>Cost &amp; timeline, <Hi>instantly.</Hi></H2><p className="text-sm text-[#5b5b5b] mt-4">Zero hidden charges · Free site pre-inspection in the Raniganj region</p></div>
        <div className="bg-white rounded-[28px] p-5 md:p-8 grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#5b5b5b] mb-3">1 · Survey type</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {surveyTypeOptions.map((o) => (
                  <button key={o.id} onClick={() => est.setSurveyType(o.id)} className={`text-left rounded-2xl p-4 border cursor-pointer transition ${est.surveyType === o.id ? 'bg-[#3f5a36] text-white border-[#3f5a36]' : 'bg-[#f4f1ea] border-transparent hover:border-[#3f5a36]/40'}`}>
                    <div className="text-sm font-bold">{o.name}</div>
                    <div className={`text-xs mt-1 ${est.surveyType === o.id ? 'text-white/70' : 'text-[#5b5b5b]'}`}>from {inr(o.basePerAcre)}/acre</div>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="flex justify-between items-end mb-3">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#5b5b5b]">2 · Land area</p>
                <div className="text-3xl font-bold" style={display}>{est.acres} <span className="text-sm text-[#5b5b5b] font-medium">acres · ≈ {est.bigha} bigha</span></div>
              </div>
              <input type="range" min={1} max={200} value={est.acres} onChange={(e) => est.setAcres(+e.target.value)} className="w-full accent-[#3f5a36]" />
              <input type="number" min={1} max={1000} value={est.acres} onChange={(e) => est.setAcres(+e.target.value)} className="mt-3 w-28 rounded-full bg-[#f4f1ea] px-4 py-2 text-sm outline-none" aria-label="Acres" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#5b5b5b] mb-3">3 · Terrain</p>
              <div className="flex flex-wrap gap-2">
                {terrainOptions.map((t) => (
                  <button key={t.id} onClick={() => est.setTerrain(t.id)} className={`rounded-full px-4 py-2 text-xs font-semibold cursor-pointer border transition ${est.terrain === t.id ? 'bg-[#121412] text-white border-[#121412]' : 'border-[#111]/15 hover:border-[#111]'}`}>{t.name} · ×{t.multiplier}</button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#5b5b5b] mb-3">4 · Deliverables</p>
              <div className="grid sm:grid-cols-2 gap-2">
                {deliverableOptions.map((d) => {
                  const on = est.deliverables.includes(d.id);
                  return (
                    <button key={d.id} onClick={() => est.toggleDeliverable(d.id)} className={`flex items-center gap-3 text-left text-sm rounded-2xl px-4 py-3 cursor-pointer transition ${on ? 'bg-[#e3e9d6]' : 'bg-[#f4f1ea] hover:bg-[#ece8de]'}`}>
                      <span className={`w-5 h-5 rounded-full border flex items-center justify-center ${on ? 'bg-[#3f5a36] border-[#3f5a36] text-white' : 'border-[#111]/30'}`}>{on && <Check className="w-3 h-3" />}</span>
                      <span className="flex-1">{d.name}</span>
                      <span className="text-xs text-[#5b5b5b]">+{inr(d.cost)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            <Field label="Project site location" value={est.location} onChange={(e) => est.setLocation(e.target.value)} placeholder="Raniganj / Asansol / Durgapur" />
          </div>
          <div className="lg:col-span-5">
            <div className="sticky top-24 bg-[#121412] text-white rounded-3xl p-6">
              <div className="flex items-center justify-between"><Pill className="border-white/30 text-white">Estimate</Pill><span className="text-[10px] uppercase tracking-wider text-white/60">Govt. rates</span></div>
              <dl className="text-sm space-y-3 py-6 border-b border-white/15">
                {[['Scope', est.survey.name], ['Extent', `${est.acres} acres`], ['Terrain', est.terrainInfo.name], ['Formats', `${est.deliverables.length} selected`], ['Site', est.location]].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4"><dt className="text-white/60">{k}</dt><dd className="text-right">{v}</dd></div>
                ))}
              </dl>
              <div className="grid grid-cols-2 gap-4 py-6">
                <div><div className="text-[10px] uppercase tracking-wider text-white/60">Timeline</div><div className="text-3xl font-bold mt-1" style={display}>{est.days}–{est.days + 2} days</div></div>
                <div><div className="text-[10px] uppercase tracking-wider text-white/60">Approx budget*</div><div className="text-3xl font-bold mt-1 text-[#c9d6b8]" style={display}>{inr(est.total)}</div></div>
              </div>
              <p className="text-[10px] text-white/50 mb-4">*Excludes Govt. BLRO fees. Field + CAD output.</p>
              <div className="grid gap-2">
                <Btn onClick={() => sendEstimateToWhatsApp(est)}><Send className="w-4 h-4" /> Send estimate on WhatsApp</Btn>
                <Btn tone="light" onClick={() => quote.openForEstimate(est)}>Request sealed quotation</Btn>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stories / proof */}
      <section id="vision" className="max-w-7xl mx-auto px-5 py-20 grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <img src={photos.drafting} alt="" className="w-12 h-12 rounded-full object-cover" />
            <div><div className="font-bold">{company.name}</div><div className="text-xs text-[#5b5b5b]">{positioning.signature} · Chief surveyor</div></div>
          </div>
          <div className="bg-[#121412] text-white rounded-3xl p-7 flex-1 flex flex-col justify-between">
            <h3 className="text-3xl font-bold leading-tight" style={display}><span className="text-white/50">We built Pramodya with</span> a single purpose: millimetre precision for India's critical infrastructure.</h3>
            <div className="flex items-end justify-between gap-4 mt-10">
              <div className="text-6xl text-[#c9d6b8]" style={{ fontFamily: '"Marck Script", cursive' }}>{positioning.signature}</div>
              <p className="text-[10px] uppercase tracking-[0.15em] text-white/60 max-w-[180px]">{positioning.story2}</p>
            </div>
          </div>
          <div className="space-y-3">
            {milestones.map((m) => (
              <div key={m.title} className="flex items-center justify-between gap-4 bg-white rounded-2xl px-5 py-3">
                <div><div className="text-xs font-bold uppercase tracking-wider">{m.title}</div><div className="text-[11px] text-[#5b5b5b]">{m.detail}</div></div>
                <Arrow label={m.title} onClick={() => quote.openWith(`I am inquiring about a survey similar to your ${m.title} work.`)} />
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-7 relative">
          <Photo src={photos.mountains} className="h-full min-h-[420px]" />
          <div className="absolute top-5 right-5"><Arrow label="Projects" light /></div>
          <div className="absolute bottom-5 left-5 right-5 bg-white/90 backdrop-blur rounded-2xl p-5 text-sm">{positioning.story1}</div>
        </div>
      </section>

      {/* Stats bento */}
      <section className="max-w-7xl mx-auto px-5 py-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-3xl p-6">
            <div className="text-5xl font-bold" style={display}>{s.value}</div>
            <div className="text-xs text-[#5b5b5b] mt-2">{s.label}</div>
          </div>
        ))}
      </section>

      {/* Fleet */}
      <section id="technology" className="max-w-7xl mx-auto px-5 py-20">
        <div className="mb-10"><Eyebrow>Instruments</Eyebrow><H2>The kit we <Hi>fly and field.</Hi></H2></div>
        <div className="grid md:grid-cols-2 gap-4">
          {fleet.map((it) => (
            <div key={it.name} className="bg-white rounded-3xl p-7">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-[#3f5a36] text-white flex items-center justify-center text-sm">✦</span>
                <div><div className="text-[10px] uppercase tracking-wider text-[#5b5b5b]">{it.category}</div><h3 className="font-bold text-lg leading-tight" style={display}>{it.name}</h3></div>
              </div>
              <p className="text-xs font-semibold text-[#3f5a36] mt-4 bg-[#e3e9d6] rounded-2xl px-4 py-2">{it.specs}</p>
              <p className="text-sm text-[#5b5b5b] mt-4">{it.desc}</p>
              <div className="flex flex-wrap gap-2 mt-4">{it.features.map((x) => <Pill key={x}>{x}</Pill>)}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Why us */}
      <section id="why-us" className="max-w-7xl mx-auto px-5 py-10">
        <div className="mb-10"><Eyebrow>Why Pramodya</Eyebrow><H2>Plain reasons to <Hi>call us first.</Hi></H2></div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {whyUs.map((w, i) => (
            <div key={w.title} className="bg-white rounded-3xl p-6">
              <Pill dark>{String(i + 1).padStart(2, '0')} · {w.title}</Pill>
              <p className="text-sm text-[#5b5b5b] mt-4">{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-7xl mx-auto px-5 py-20 grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5">
          <Eyebrow>Contact</Eyebrow>
          <H2>Raniganj <Hi>head office.</Hi></H2>
          <ul className="mt-8 space-y-4 text-sm">
            <li className="flex gap-3"><MapPin className="w-5 h-5 text-[#3f5a36] shrink-0" /><span>{company.address}<br /><span className="text-[#5b5b5b]">{company.addressNote}</span></span></li>
            <li className="flex gap-3"><Phone className="w-5 h-5 text-[#3f5a36] shrink-0" /><a href={`tel:${company.phoneTel}`} className="font-bold text-lg">{company.phoneDisplay}</a></li>
            <li className="flex gap-3"><Mail className="w-5 h-5 text-[#3f5a36] shrink-0" /><a href={`mailto:${company.email}`}>{company.email}</a></li>
            <li className="flex gap-3"><Clock className="w-5 h-5 text-[#3f5a36] shrink-0" /><span>{company.hours}<br /><span className="text-[#5b5b5b]">{company.hoursNote}</span></span></li>
          </ul>
        </div>
        <div className="lg:col-span-7">
          {sent ? (
            <div className="bg-white rounded-3xl p-10 text-center"><h3 className="text-3xl font-bold" style={display}>Request received</h3><p className="text-[#5b5b5b] mt-3">Our Raniganj office will call {form.phone} shortly.</p></div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid sm:grid-cols-2 gap-4">
              <Field label="Full name *" required value={form.name} onChange={f('name')} placeholder="e.g. Rajesh Mukherjee" />
              <Field label="Phone / WhatsApp *" required type="tel" value={form.phone} onChange={f('phone')} placeholder={company.phoneDisplay} />
              <Field label="Email" type="email" value={form.email} onChange={f('email')} placeholder="email@example.com" />
              <Field label="Project site location *" required value={form.location} onChange={f('location')} placeholder="Raniganj / Jamuria / Asansol" />
              <label className="block"><span className="text-[11px] font-semibold uppercase tracking-wider text-[#5b5b5b] ml-4">Survey type</span>
                <select value={form.surveyType} onChange={f('surveyType')} className={`mt-1 ${inputCls}`}>{contactSurveyTypes.map((t) => <option key={t}>{t}</option>)}</select></label>
              <Field label="Approx land area" value={form.area} onChange={f('area')} placeholder="e.g. 25 acres / 5 bigha" />
              <label className="block sm:col-span-2"><span className="text-[11px] font-semibold uppercase tracking-wider text-[#5b5b5b] ml-4">Requirements</span>
                <textarea rows={3} value={form.message} onChange={f('message')} placeholder="Contour intervals, deadlines, deliverables..." className="mt-1 w-full rounded-3xl bg-white border border-[#111]/15 focus:border-[#3f5a36] outline-none px-5 py-3 text-sm" /></label>
              <div className="sm:col-span-2 flex flex-wrap gap-3 pt-2">
                <Btn tone="dark" type="submit">Submit quotation request</Btn>
                <Btn type="button" onClick={() => sendContactToWhatsApp(form)}><MessageCircle className="w-4 h-4" /> Send on WhatsApp</Btn>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-5 pt-16 pb-16">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <h2 className="text-3xl md:text-4xl font-bold leading-tight" style={display}>Join us in mapping <Hi>Bengal's land</Hi> and honoring its boundaries.</h2>
          </div>
          <div className="lg:col-span-2 text-sm">
            <p className="text-[11px] font-bold uppercase tracking-wider mb-3">Site</p>
            {navLinks.map((l) => <a key={l.href} href={l.href} className="block py-1 text-[#5b5b5b] hover:text-[#111]">{l.name}</a>)}
          </div>
          <div className="lg:col-span-2 text-sm">
            <p className="text-[11px] font-bold uppercase tracking-wider mb-3">Services</p>
            {services.slice(0, 5).map((s) => <a key={s.id} href="#services" className="block py-1 text-[#5b5b5b] hover:text-[#111]">{s.title}</a>)}
          </div>
          <div className="lg:col-span-3 text-sm">
            <p className="text-[10px] uppercase tracking-[0.15em] text-[#5b5b5b] leading-relaxed">Send your number and our chief surveyor will call back within the working day.</p>
            <form className="mt-4 flex items-center rounded-full border border-[#111]/20 bg-white pl-4 pr-1 py-1" onSubmit={(e) => { e.preventDefault(); sendQuoteToWhatsApp({ name: '', phone: q.phone, location: q.location, prompt: 'Please call me back about a survey.' }); }}>
              <input type="tel" value={q.phone} onChange={(e) => setQ({ ...q, phone: e.target.value })} placeholder={company.phoneDisplay} className="flex-1 bg-transparent outline-none text-sm min-w-0" aria-label="Your phone" />
              <button type="submit" className="rounded-full bg-[#121412] text-white px-4 py-2 text-xs font-bold uppercase cursor-pointer">Send</button>
            </form>
            <p className="text-xs text-[#5b5b5b] mt-4">Serving: {company.serving}</p>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-[#111]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5b5b5b]">
          <div className="flex gap-2">
            {[Globe, AtSign, MessageCircle].map((I, i) => <span key={i} className="w-9 h-9 rounded-full bg-[#121412] text-white flex items-center justify-center"><I className="w-4 h-4" /></span>)}
          </div>
          <span>© {new Date().getFullYear()} {company.name} · {company.address}</span>
          <div className="flex gap-2"><Pill>Terms &amp; conditions</Pill><Pill>Privacy policy</Pill></div>
        </div>
      </footer>

      {/* Quote modal */}
      {quote.open && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur flex items-center justify-center p-4" onClick={quote.close}>
          <div className="bg-[#f4f1ea] rounded-[28px] w-full max-w-lg p-7 relative" onClick={(e) => e.stopPropagation()}>
            <button onClick={quote.close} className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white flex items-center justify-center cursor-pointer" aria-label="Close"><X className="w-4 h-4" /></button>
            <Pill className="bg-white">Fast-track survey quote</Pill>
            <h3 className="text-3xl font-bold mt-4" style={display}>Instant consultation</h3>
            <p className="text-xs text-[#5b5b5b] mt-1">Raniganj central office · {company.phoneDisplay}</p>
            <div className="grid sm:grid-cols-2 gap-4 mt-6">
              <Field label="Your name" value={q.name} onChange={(e) => setQ({ ...q, name: e.target.value })} placeholder="Name / company" />
              <Field label="Phone / WhatsApp" type="tel" value={q.phone} onChange={(e) => setQ({ ...q, phone: e.target.value })} placeholder={company.phoneDisplay} />
              <div className="sm:col-span-2"><Field label="Site location" value={q.location} onChange={(e) => setQ({ ...q, location: e.target.value })} /></div>
              <label className="block sm:col-span-2"><span className="text-[11px] font-semibold uppercase tracking-wider text-[#5b5b5b] ml-4">Requirements</span>
                <textarea rows={3} value={qPrompt} onChange={(e) => setQPrompt(e.target.value)} className="mt-1 w-full rounded-3xl bg-white border border-[#111]/15 focus:border-[#3f5a36] outline-none px-5 py-3 text-sm" /></label>
            </div>
            <div className="flex flex-wrap gap-2 mt-3">{samplePrompts.map((p) => <button key={p.label} onClick={() => setQPrompt(p.text)} className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold hover:bg-[#c9d6b8] cursor-pointer">{p.label}</button>)}</div>
            <Btn className="w-full mt-6" onClick={() => sendQuoteToWhatsApp({ ...q, prompt: qPrompt })}><Send className="w-4 h-4" /> Send on WhatsApp</Btn>
          </div>
        </div>
      )}
    </div>
  );
}
