import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, ArrowRight, X, Menu, Check, AlertTriangle, ShieldCheck, Crosshair, Plane, Trees, Satellite, Layers, Compass, Route, Database } from 'lucide-react';
import { company, positioning, stats, milestones, services, fleet, whyUs, samplePrompts, contactSurveyTypes, navLinks, photos, sectors } from '../../content';
import { useEstimator, surveyTypeOptions, terrainOptions, deliverableOptions, inr } from '../../lib/estimate';
import { useQuote } from '../../lib/useQuote';
import { sendEstimateToWhatsApp, sendQuoteToWhatsApp, sendContactToWhatsApp } from '../../lib/whatsapp';

const display = { fontFamily: 'Poppins, sans-serif' };
const NAVY = '#13294b';
const RED = '#b5122b';
const icons: Record<string, React.ElementType> = { dgps: Satellite, drone: Plane, forest: Trees, airport: Plane, contour: Layers, cadastral: Compass, alignment: Route, gis: Database };

const Eyebrow: React.FC<{ children: React.ReactNode; light?: boolean }> = ({ children, light }) => (
  <p className={`text-xs font-semibold tracking-[0.2em] uppercase mb-3 ${light ? 'text-white/70' : 'text-[#b5122b]'}`} style={display}>{children}</p>
);
const H2: React.FC<{ children: React.ReactNode; light?: boolean }> = ({ children, light }) => (
  <h2 className={`text-3xl md:text-5xl font-bold leading-[1.08] tracking-tight ${light ? 'text-white' : 'text-[#13294b]'}`} style={display}>{children}</h2>
);
const Btn: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { red?: boolean; green?: boolean }> = ({ red, green, className = '', ...p }) => (
  <button
    {...p}
    className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition cursor-pointer ${
      red ? 'bg-[#b5122b] text-white hover:bg-[#8f0e22]' : green ? 'bg-[#25D366] text-black hover:bg-[#20bd5a]' : 'border-2 border-[#13294b] text-[#13294b] hover:bg-[#13294b] hover:text-white'
    } ${className}`}
    style={display}
  />
);
const inputCls = 'mt-1 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#13294b] outline-none focus:border-[#b5122b] placeholder:text-slate-400';
const Field: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label: string }> = ({ label, ...p }) => (
  <label className="block">
    <span className="text-xs font-semibold text-[#13294b]">{label}</span>
    <input {...p} className={inputCls} />
  </label>
);
const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`bg-white rounded-xl border border-slate-200 shadow-[0_10px_30px_rgba(19,41,75,.08)] transition hover:-translate-y-1 ${className}`}>{children}</div>
);

const problems = [
  { risk: 'Rejected BLRO drawings', why: 'Mouza maps that do not match live boundaries get sent back for mutation and partition.', fix: 'RTK ground control points', how: 'Sub-cm DGPS pillars georeferenced to Mouza RS/LR sheets before a single line is drawn.' },
  { risk: 'Runway gradient disputes', why: 'A few millimetres of error on a longitudinal profile becomes a compliance dispute.', fix: 'OLS and runway profiles', how: 'Aviation-standard ±3 mm levels proven at Sikkim and Guwahati airports.' },
  { risk: 'Canopy data gaps', why: 'Photogrammetry alone cannot see the ground under dense forest.', fix: 'LiDAR ground classification', how: 'Canopy-penetrating LiDAR with ground-classified DTM and forest boundary cadastre.' },
];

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

  return (
    <div className="bg-white text-slate-600 min-h-screen" style={{ fontFamily: '"DM Sans", sans-serif' }}>
      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 h-18 py-3 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3">
            <img src={company.logo} alt={company.name} className="h-10" />
          </a>
          <nav className="hidden lg:flex gap-7 text-sm font-medium text-[#13294b]">
            {navLinks.map((l) => <a key={l.href} href={l.href} className="hover:text-[#b5122b]">{l.name}</a>)}
          </nav>
          <div className="flex items-center gap-3">
            <a href={`tel:${company.phoneTel}`} className="hidden md:flex items-center gap-2 text-sm font-semibold text-[#13294b]"><Phone className="w-4 h-4 text-[#b5122b]" />{company.phoneDisplay}</a>
            <Btn red onClick={() => quote.openWith()} className="hidden sm:inline-flex">Get instant quote</Btn>
            <button className="lg:hidden p-2 text-[#13294b]" onClick={() => setMenu(!menu)} aria-label="Menu">{menu ? <X /> : <Menu />}</button>
          </div>
        </div>
        {menu && (
          <div className="lg:hidden border-t border-slate-200 px-5 py-4 flex flex-col gap-3 text-sm font-medium text-[#13294b]">
            {navLinks.map((l) => <a key={l.href} href={l.href} onClick={() => setMenu(false)}>{l.name}</a>)}
            <Btn red onClick={() => { setMenu(false); quote.openWith(); }}>Get instant quote</Btn>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative min-h-[92vh] overflow-hidden flex flex-col">
        <img src={photos.sunriseField} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/85 to-white/10" />
        <motion.div
          animate={{ opacity: [1, 0.6, 1] }} transition={{ duration: 2, repeat: Infinity }}
          className="absolute right-[8%] bottom-[18%] hidden md:flex items-center gap-2 bg-white/95 border border-[#b5122b]/40 rounded-full px-4 py-2 text-xs font-semibold text-[#b5122b] shadow-lg"
          style={display}
        >
          <AlertTriangle className="w-4 h-4" /> Control point error · ±2.4 m
        </motion.div>
        <div className="relative max-w-5xl mx-auto px-5 pt-20 md:pt-28 text-center flex-1">
          <Eyebrow>{company.years} years Govt. contractor · {company.city}, {company.state}</Eyebrow>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold uppercase leading-[1.05] tracking-tight text-[#13294b]" style={display}>
            One wrong control point can <span className="text-[#b5122b]">delay the entire project.</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-slate-700 max-w-2xl mx-auto">
            Survey data needs more than accurate drafting. It needs <b className="text-[#13294b]">precision, consistency and attention to detail.</b> {positioning.sub}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Btn red onClick={() => quote.openWith()}>Get instant quote <ArrowRight className="w-4 h-4" /></Btn>
            <a href={`tel:${company.phoneTel}`} className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border-2 border-[#13294b] text-[#13294b] bg-white/70 hover:bg-[#13294b] hover:text-white transition" style={display}><Phone className="w-4 h-4" /> Call {company.phoneDisplay}</a>
          </div>
        </div>
        <div className="relative max-w-7xl mx-auto px-5 w-full pb-10 pt-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white rounded-xl border border-slate-200 shadow-[0_10px_30px_rgba(19,41,75,.08)] p-6">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl md:text-4xl font-extrabold text-[#13294b]" style={display}>{s.value}</div>
                <div className="text-xs text-slate-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sector strip */}
      <div className="border-y border-slate-200 overflow-hidden py-4 bg-white">
        <div className="marquee flex whitespace-nowrap text-sm font-bold uppercase tracking-[0.2em] text-slate-400" style={display}>
          {[0, 1].map((k) => (
            <span key={k} className="flex">{sectors.map((s) => <span key={s} className="px-8 border-r border-slate-200">{s}</span>)}</span>
          ))}
        </div>
      </div>

      {/* Problem → Solution */}
      <section className="bg-[#f7f5f0] py-24">
        <div className="max-w-7xl mx-auto px-5">
          <div className="max-w-2xl">
            <Eyebrow>What goes wrong · How we prevent it</Eyebrow>
            <H2>A survey error is cheap to prevent and <span className="text-[#b5122b]">expensive to discover later.</span></H2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {problems.map((p) => (
              <Card key={p.risk} className="p-7 flex flex-col">
                <div className="flex items-center gap-2 text-[#b5122b] text-xs font-bold uppercase tracking-wider" style={display}><AlertTriangle className="w-4 h-4" /> What goes wrong</div>
                <h3 className="text-xl font-bold text-[#13294b] mt-2" style={display}>{p.risk}</h3>
                <p className="text-sm mt-2">{p.why}</p>
                <div className="border-t border-dashed border-slate-300 my-5" />
                <div className="flex items-center gap-2 text-emerald-700 text-xs font-bold uppercase tracking-wider" style={display}><ShieldCheck className="w-4 h-4" /> How we prevent it</div>
                <h4 className="text-lg font-bold text-[#13294b] mt-2" style={display}>{p.fix}</h4>
                <p className="text-sm mt-2 flex-1">{p.how}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24">
        <div className="max-w-7xl mx-auto px-5">
          <div className="max-w-2xl">
            <Eyebrow>Services</Eyebrow>
            <H2>Eight surveys. One standard of <span className="text-[#b5122b]">precision.</span></H2>
            <p className="mt-4 text-lg">{positioning.headline}. Govt. contractor for {company.years} years in {company.city}.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {services.map((s) => {
              const Icon = icons[s.id] ?? Crosshair;
              return (
                <Card key={s.id} className="p-6 flex flex-col">
                  <div className="w-11 h-11 rounded-xl bg-[#b5122b]/10 text-[#b5122b] flex items-center justify-center"><Icon className="w-5 h-5" /></div>
                  <h3 className="text-lg font-bold text-[#13294b] mt-4 leading-snug" style={display}>{s.title}</h3>
                  <p className="text-sm mt-2 flex-1">{s.short}</p>
                  <span className="inline-block mt-4 self-start rounded-full bg-[#f7f5f0] border border-slate-200 px-3 py-1 text-xs font-semibold text-[#13294b]">{s.accuracy}</span>
                  <button onClick={() => quote.openForService(s.title)} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#1a73d9] hover:text-[#b5122b] cursor-pointer" style={display}>Enquire <ArrowRight className="w-4 h-4" /></button>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Estimator */}
      <section id="estimator" className="bg-[#f7f5f0] py-24">
        <div className="max-w-7xl mx-auto px-5">
          <div className="max-w-2xl">
            <Eyebrow>Cost &amp; timeline estimator</Eyebrow>
            <H2>Know the budget <span className="text-[#b5122b]">before</span> the site visit.</H2>
            <p className="mt-4">Zero hidden charges. Free site pre-inspection in the Raniganj region.</p>
          </div>
          <div className="grid lg:grid-cols-12 gap-8 mt-12 items-start">
            <Card className="lg:col-span-7 p-7 space-y-8 hover:translate-y-0">
              {[
                ['1', 'Survey type', (
                  <div className="grid sm:grid-cols-2 gap-3">
                    {surveyTypeOptions.map((o) => (
                      <button key={o.id} onClick={() => est.setSurveyType(o.id)} className={`text-left p-4 rounded-xl border-2 cursor-pointer transition ${est.surveyType === o.id ? 'border-[#b5122b] bg-[#b5122b]/5' : 'border-slate-200 hover:border-slate-400'}`}>
                        <div className="font-semibold text-[#13294b] text-sm" style={display}>{o.name}</div>
                        <div className="text-xs text-slate-500 mt-1">from {inr(o.basePerAcre)}/acre</div>
                      </button>
                    ))}
                  </div>
                )],
                ['2', 'Land area', (
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <input type="number" min={1} max={1000} value={est.acres} onChange={(e) => est.setAcres(+e.target.value)} className="w-24 rounded-xl border border-slate-300 px-3 py-1.5 text-sm font-bold text-[#13294b]" aria-label="Acres" />
                      <span className="text-sm">acres · ≈ {est.bigha} bigha</span>
                    </div>
                    <input type="range" min={1} max={200} value={est.acres} onChange={(e) => est.setAcres(+e.target.value)} className="w-full accent-[#b5122b]" />
                  </div>
                )],
                ['3', 'Terrain', (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {terrainOptions.map((t) => (
                      <button key={t.id} onClick={() => est.setTerrain(t.id)} className={`p-3 rounded-xl border-2 text-xs text-left cursor-pointer transition ${est.terrain === t.id ? 'border-[#b5122b] bg-[#b5122b] text-white' : 'border-slate-200 hover:border-slate-400 text-[#13294b]'}`}>{t.name}<span className="block mt-1 opacity-70">×{t.multiplier}</span></button>
                    ))}
                  </div>
                )],
                ['4', 'Deliverables', (
                  <div className="grid sm:grid-cols-2 gap-2">
                    {deliverableOptions.map((d) => {
                      const on = est.deliverables.includes(d.id);
                      return (
                        <button key={d.id} onClick={() => est.toggleDeliverable(d.id)} className={`flex items-center gap-3 text-left text-sm p-3 rounded-xl border cursor-pointer ${on ? 'border-[#13294b] bg-white' : 'border-slate-200'}`}>
                          <span className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 ${on ? 'bg-[#13294b] border-[#13294b] text-white' : 'border-slate-300'}`}>{on && <Check className="w-3 h-3" />}</span>
                          <span className="flex-1 text-[#13294b]">{d.name}</span>
                          <span className="text-xs text-slate-500">+{inr(d.cost)}</span>
                        </button>
                      );
                    })}
                  </div>
                )],
              ].map(([n, label, body]) => (
                <div key={n as string}>
                  <div className="flex items-center gap-2 mb-3"><span className="w-7 h-7 rounded-full bg-[#13294b] text-white text-xs font-bold flex items-center justify-center" style={display}>{n as string}</span><span className="font-bold text-[#13294b]" style={display}>{label as string}</span></div>
                  {body as React.ReactNode}
                </div>
              ))}
              <Field label="Project site location" value={est.location} onChange={(e) => est.setLocation(e.target.value)} placeholder="Raniganj / Asansol / Durgapur" />
            </Card>
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <Card className="p-7 border-t-4 border-t-[#b5122b] hover:translate-y-0">
                <Eyebrow>Estimated survey quote · Govt. rates</Eyebrow>
                <dl className="text-sm space-y-3 pb-5 border-b border-slate-200">
                  {[['Scope', est.survey.name], ['Extent', `${est.acres} acres`], ['Terrain', est.terrainInfo.name], ['Formats', `${est.deliverables.length} selected`], ['Site', est.location]].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4"><dt className="text-slate-500">{k}</dt><dd className="text-right font-medium text-[#13294b]">{v}</dd></div>
                  ))}
                </dl>
                <div className="grid grid-cols-2 gap-4 py-5">
                  <div><div className="text-xs text-slate-500 flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> Timeline</div><div className="text-2xl font-extrabold text-[#13294b] mt-1" style={display}>{est.days}–{est.days + 2} days</div></div>
                  <div><div className="text-xs text-slate-500">Approx budget*</div><div className="text-2xl font-extrabold text-[#b5122b] mt-1" style={display}>{inr(est.total)}</div></div>
                </div>
                <p className="text-xs text-slate-500 mb-4">*Excludes Govt. BLRO fees. Field + CAD output.</p>
                <div className="grid gap-2">
                  <Btn green onClick={() => sendEstimateToWhatsApp(est)}>Send estimate on WhatsApp</Btn>
                  <Btn onClick={() => quote.openForEstimate(est)}>Request sealed quotation</Btn>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Fleet */}
      <section id="technology" className="py-24">
        <div className="max-w-7xl mx-auto px-5">
          <div className="max-w-2xl">
            <Eyebrow>Instrument fleet</Eyebrow>
            <H2>Precision starts with the <span className="text-[#b5122b]">instrument.</span></H2>
          </div>
          <div className="mt-12 divide-y divide-slate-200">
            {fleet.map((it, i) => (
              <div key={it.name} className={`grid md:grid-cols-2 gap-8 py-10 items-center ${i % 2 ? 'md:[&>*:first-child]:order-2' : ''}`}>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1a73d9]" style={display}>{it.category}</p>
                  <h3 className="text-2xl font-bold text-[#13294b] mt-2" style={display}>{it.name}</h3>
                  <p className="mt-3">{it.desc}</p>
                  <div className="flex flex-wrap gap-2 mt-4">{it.features.map((x) => <span key={x} className="text-xs rounded-full bg-[#f7f5f0] border border-slate-200 px-3 py-1 text-[#13294b]">{x}</span>)}</div>
                </div>
                <div className="rounded-xl bg-[#13294b] text-white p-7">
                  <div className="text-xs uppercase tracking-[0.2em] text-white/60" style={display}>Specification</div>
                  <p className="mt-3 text-lg font-semibold leading-relaxed" style={display}>{it.specs}</p>
                  <span className="inline-block mt-5 rounded-full bg-[#b5122b] px-3 py-1 text-xs font-bold" style={display}>{it.tag}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section id="vision" className="bg-[#13294b] text-white py-28">
        <div className="max-w-4xl mx-auto px-5 text-center">
          <Eyebrow light>Projects &amp; purpose</Eyebrow>
          <p className="text-2xl md:text-3xl font-semibold leading-snug" style={display}>{positioning.mission}</p>
          <div className="text-7xl md:text-8xl my-10" style={{ fontFamily: '"Marck Script", cursive' }}>{positioning.signature}</div>
          <p className="text-white/75">{positioning.story1}</p>
          <p className="text-white/75 mt-4">{positioning.story2}</p>
        </div>
        <div className="max-w-7xl mx-auto px-5 grid grid-cols-2 md:grid-cols-4 gap-4 mt-14">
          {milestones.map((m) => (
            <div key={m.title} className="rounded-xl bg-white/10 border border-white/15 p-5">
              <div className="font-bold" style={display}>{m.title}</div>
              <div className="text-sm text-white/70 mt-1">{m.detail}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Why us */}
      <section id="why-us" className="py-24">
        <div className="max-w-7xl mx-auto px-5">
          <div className="max-w-2xl">
            <Eyebrow>Why Pramodya</Eyebrow>
            <H2>Why government agencies and developers <span className="text-[#b5122b]">choose us.</span></H2>
          </div>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-8 mt-12">
            {whyUs.map((w) => (
              <div key={w.title} className="flex gap-4">
                <span className="w-8 h-8 rounded-full bg-[#b5122b]/10 text-[#b5122b] flex items-center justify-center shrink-0"><Check className="w-4 h-4" /></span>
                <div>
                  <h3 className="font-bold text-[#13294b] text-lg" style={display}>{w.title}</h3>
                  <p className="text-sm mt-1">{w.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-[#f7f5f0] py-24">
        <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <Eyebrow>Raniganj headquarters</Eyebrow>
            <H2>Send your site details for a <span className="text-[#b5122b]">same-day</span> feasibility review.</H2>
            <Card className="mt-8 p-7 hover:translate-y-0">
              <ul className="space-y-5 text-sm">
                <li className="flex gap-3"><MapPin className="w-5 h-5 text-[#b5122b] shrink-0" /><span className="text-[#13294b]">{company.address}<br /><span className="text-slate-500">{company.addressNote}</span></span></li>
                <li className="flex gap-3"><Phone className="w-5 h-5 text-[#b5122b] shrink-0" /><a href={`tel:${company.phoneTel}`} className="text-xl font-bold text-[#13294b]" style={display}>{company.phoneDisplay}</a></li>
                <li className="flex gap-3"><Mail className="w-5 h-5 text-[#b5122b] shrink-0" /><a href={`mailto:${company.email}`} className="text-[#1a73d9]">{company.email}</a></li>
                <li className="flex gap-3"><Clock className="w-5 h-5 text-[#b5122b] shrink-0" /><span className="text-[#13294b]">{company.hours}<br /><span className="text-slate-500">{company.hoursNote}</span></span></li>
              </ul>
            </Card>
          </div>
          <Card className="lg:col-span-7 p-7 hover:translate-y-0">
            {sent ? (
              <div className="text-center py-10"><div className="text-3xl font-bold text-[#13294b]" style={display}>Request received</div><p className="mt-3">Our Raniganj office will call {form.phone} shortly.</p></div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid sm:grid-cols-2 gap-5">
                <Field label="Full name *" required value={form.name} onChange={f('name')} placeholder="e.g. Rajesh Mukherjee" />
                <Field label="Phone / WhatsApp *" required type="tel" value={form.phone} onChange={f('phone')} placeholder={company.phoneDisplay} />
                <Field label="Email" type="email" value={form.email} onChange={f('email')} placeholder="email@example.com" />
                <Field label="Project site location *" required value={form.location} onChange={f('location')} placeholder="Raniganj / Jamuria / Asansol" />
                <label className="block"><span className="text-xs font-semibold text-[#13294b]">Survey type</span>
                  <select value={form.surveyType} onChange={f('surveyType')} className={inputCls}>{contactSurveyTypes.map((t) => <option key={t}>{t}</option>)}</select></label>
                <Field label="Approx land area" value={form.area} onChange={f('area')} placeholder="e.g. 25 acres / 5 bigha" />
                <label className="block sm:col-span-2"><span className="text-xs font-semibold text-[#13294b]">Requirements</span>
                  <textarea rows={3} value={form.message} onChange={f('message')} placeholder="Contour intervals, deadlines, deliverables..." className={inputCls} /></label>
                <div className="sm:col-span-2 flex flex-wrap gap-3 pt-2">
                  <Btn red type="submit">Submit quotation request</Btn>
                  <Btn green type="button" onClick={() => sendContactToWhatsApp(form)}>Chat on WhatsApp</Btn>
                </div>
              </form>
            )}
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#13294b] text-white/70">
        <div className="max-w-7xl mx-auto px-5 py-14 grid md:grid-cols-4 gap-10 text-sm">
          <div className="md:col-span-2">
            <img src={company.logo} alt={company.name} className="h-10 bg-white rounded-lg px-2 py-1" />
            <p className="mt-4 max-w-sm">{company.tagline}. {company.years} years Govt. contractor, {company.city}, {company.state}.</p>
            <p className="mt-3 text-xs">Serving: {company.serving}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white mb-3 font-bold" style={display}>Quick links</p>
            {navLinks.map((l) => <a key={l.href} href={l.href} className="block py-1 hover:text-white">{l.name}</a>)}
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white mb-3 font-bold" style={display}>Services</p>
            {services.slice(0, 6).map((s) => <a key={s.id} href="#services" className="block py-1 hover:text-white">{s.title}</a>)}
          </div>
        </div>
        <div className="border-t border-white/15 text-xs py-5 px-5 text-center pb-16">© {new Date().getFullYear()} {company.name} · {company.address}</div>
      </footer>

      {/* Quote modal */}
      {quote.open && (
        <div className="fixed inset-0 z-50 bg-[#13294b]/70 backdrop-blur flex items-center justify-center p-4" onClick={quote.close}>
          <div className="bg-white rounded-2xl w-full max-w-lg p-7 relative shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button onClick={quote.close} className="absolute top-4 right-4 text-slate-500 cursor-pointer" aria-label="Close"><X /></button>
            <Eyebrow>Fast-track survey quote</Eyebrow>
            <h3 className="text-2xl font-bold text-[#13294b]" style={display}>Instant consultation</h3>
            <p className="text-xs text-slate-500 mt-1">Raniganj central office · {company.phoneDisplay}</p>
            <div className="grid sm:grid-cols-2 gap-4 mt-6">
              <Field label="Your name" value={q.name} onChange={(e) => setQ({ ...q, name: e.target.value })} placeholder="Name / company" />
              <Field label="Phone / WhatsApp" type="tel" value={q.phone} onChange={(e) => setQ({ ...q, phone: e.target.value })} placeholder={company.phoneDisplay} />
              <div className="sm:col-span-2"><Field label="Site location" value={q.location} onChange={(e) => setQ({ ...q, location: e.target.value })} /></div>
              <label className="block sm:col-span-2"><span className="text-xs font-semibold text-[#13294b]">Requirements</span>
                <textarea rows={3} value={qPrompt} onChange={(e) => setQPrompt(e.target.value)} className={inputCls} /></label>
            </div>
            <div className="flex flex-wrap gap-2 mt-3">{samplePrompts.map((p) => <button key={p.label} onClick={() => setQPrompt(p.text)} className="text-xs rounded-full border border-slate-300 px-3 py-1 hover:border-[#b5122b] hover:text-[#b5122b] cursor-pointer">{p.label}</button>)}</div>
            <Btn green className="w-full mt-6" onClick={() => sendQuoteToWhatsApp({ ...q, prompt: qPrompt })}>Send on WhatsApp</Btn>
          </div>
        </div>
      )}
    </div>
  );
}
