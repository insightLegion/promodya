import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, ArrowUpRight, X, Menu, Check } from 'lucide-react';
import { company, positioning, stats, milestones, services, serviceCategories, fleet, whyUs, samplePrompts, contactSurveyTypes, navLinks, photos } from '../../content';
import { useEstimator, surveyTypeOptions, terrainOptions, deliverableOptions, inr } from '../../lib/estimate';
import { useQuote } from '../../lib/useQuote';
import { sendEstimateToWhatsApp, sendQuoteToWhatsApp, sendContactToWhatsApp } from '../../lib/whatsapp';

const display = { fontFamily: '"Bebas Neue", Impact, sans-serif' };
const mono = { fontFamily: '"JetBrains Mono", monospace' };
const Gold: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="bg-gradient-to-r from-[#d8b86a] to-white bg-clip-text text-transparent">{children}</span>
);
const Eyebrow: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="text-[11px] tracking-[0.3em] uppercase text-[#c9a24a] mb-4" style={mono}>{children}</p>
);
const H2: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-6xl md:text-8xl leading-[0.9] text-[#e8dfcf]" style={display}>{children}</h2>
);
const Crosshair = () => (
  <div className="absolute inset-0 pointer-events-none">
    {['25%', '75%'].map((p) => (
      <React.Fragment key={p}>
        <div className="absolute top-0 bottom-0 w-px bg-[#e8dfcf]/15" style={{ left: p }} />
        <div className="absolute left-0 right-0 h-px bg-[#e8dfcf]/15" style={{ top: p }} />
      </React.Fragment>
    ))}
  </div>
);
const Btn: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { yellow?: boolean }> = ({ yellow, className = '', ...p }) => (
  <button
    {...p}
    className={`inline-flex items-center justify-center gap-2 px-6 py-3 text-xs tracking-[0.2em] uppercase font-bold transition cursor-pointer ${
      yellow ? 'bg-[#f2c230] text-black hover:bg-[#ffd54a]' : 'border border-[#e8dfcf]/40 text-[#e8dfcf] hover:border-[#e8dfcf]'
    } ${className}`}
  />
);
const Field: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label: string }> = ({ label, ...p }) => (
  <label className="block">
    <span className="text-[10px] tracking-[0.2em] uppercase text-[#a89f8f]" style={mono}>{label}</span>
    <input {...p} className="mt-1 w-full bg-transparent border-b border-[#e8dfcf]/30 focus:border-[#c9a24a] outline-none py-2 text-[#e8dfcf] placeholder:text-[#e8dfcf]/30" />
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

  return (
    <div className="bg-[#0e0e0e] text-[#e8dfcf] min-h-screen" style={{ fontFamily: 'Manrope, sans-serif' }}>
      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-[#0e0e0e]/90 backdrop-blur border-b border-[#e8dfcf]/15">
        <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3">
            <img src={company.logo} alt={company.name} className="h-9 bg-white px-1" />
            <span className="hidden sm:block text-[10px] tracking-[0.3em] uppercase text-[#a89f8f]" style={mono}>Estd {company.since} · Raniganj</span>
          </a>
          <nav className="hidden lg:flex gap-7 text-[11px] tracking-[0.2em] uppercase">
            {navLinks.map((l) => <a key={l.href} href={l.href} className="hover:text-[#c9a24a]">{l.name}</a>)}
          </nav>
          <div className="flex items-center gap-3">
            <a href={`tel:${company.phoneTel}`} className="hidden md:flex items-center gap-2 text-sm" style={mono}><Phone className="w-4 h-4 text-[#c9a24a]" />{company.phoneDisplay}</a>
            <Btn yellow onClick={() => quote.openWith()} className="hidden sm:inline-flex">Get a quote</Btn>
            <button className="lg:hidden p-2" onClick={() => setMenu(!menu)} aria-label="Menu">{menu ? <X /> : <Menu />}</button>
          </div>
        </div>
        {menu && (
          <div className="lg:hidden border-t border-[#e8dfcf]/15 px-5 py-4 flex flex-col gap-3 text-sm uppercase tracking-[0.2em]">
            {navLinks.map((l) => <a key={l.href} href={l.href} onClick={() => setMenu(false)}>{l.name}</a>)}
            <Btn yellow onClick={() => { setMenu(false); quote.openWith(); }}>Get a quote</Btn>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative min-h-[100vh] flex flex-col justify-between overflow-hidden">
        <img src={photos.aerialSite} alt="" className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale-[30%]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0e0e0e]/70 via-transparent to-[#0e0e0e]" />
        <Crosshair />
        <div className="relative max-w-7xl mx-auto px-5 w-full pt-24 md:pt-32">
          <Eyebrow>Govt. Contractor · DGPS · Drone · LiDAR · Cadastral</Eyebrow>
          <h1 className="text-[22vw] md:text-[11rem] leading-[0.82] text-[#e8dfcf]" style={display}>
            {['Land', 'Surveys'].map((w, i) => (
              <motion.span key={w} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: i * 0.15 }} className="block">{w}</motion.span>
            ))}
          </h1>
          <p className="mt-6 max-w-xl text-[#a89f8f] text-lg">{positioning.sub}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Btn yellow onClick={() => quote.openWith()}>Get instant quote <ArrowUpRight className="w-4 h-4" /></Btn>
            <Btn onClick={() => (window.location.hash = '#estimator')}>Estimate cost</Btn>
          </div>
        </div>
        <div className="relative max-w-7xl mx-auto px-5 w-full pb-14 pt-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-[#e8dfcf]/20 pt-5 flex-1">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-4xl" style={display}>{s.value}</div>
                <div className="text-[11px] uppercase tracking-[0.15em] text-[#a89f8f]">{s.label}</div>
              </div>
            ))}
          </div>
          <p className="text-3xl md:text-4xl shrink-0" style={display}>Built on <Gold>precision.</Gold> Since {company.since}.</p>
        </div>
      </section>

      {/* Marquee */}
      <div className="border-y border-[#e8dfcf]/15 overflow-hidden py-3 bg-black">
        <div className="marquee flex whitespace-nowrap text-2xl" style={display}>
          {[0, 1].map((k) => (
            <span key={k} className="flex">
              {[...milestones.map((m) => m.title.toUpperCase()), 'FOREST LiDAR', 'BLRO DEMARCATION', 'NHAI CORRIDORS'].map((t) => (
                <span key={t} className="px-6 flex items-center gap-6">{t}<span className="text-[#c9a24a]">✦</span></span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* Services */}
      <section id="services" className="max-w-7xl mx-auto px-5 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <Eyebrow>01 — Services</Eyebrow>
            <H2>What we <Gold>survey</Gold></H2>
          </div>
          <div className="flex flex-wrap gap-5 text-[11px] uppercase tracking-[0.2em]">
            {serviceCategories.map((c) => (
              <button key={c.id} onClick={() => setCat(c.id)} className={`pb-1 border-b cursor-pointer ${cat === c.id ? 'border-[#c9a24a] text-[#c9a24a]' : 'border-transparent text-[#a89f8f] hover:text-[#e8dfcf]'}`}>{c.label}</button>
            ))}
          </div>
        </div>
        <div className="border-t border-[#e8dfcf]/20">
          {services.filter((s) => cat === 'all' || s.category === cat).map((s, i) => (
            <div key={s.id} className="group border-b border-[#e8dfcf]/20 py-7 grid md:grid-cols-12 gap-4 items-start hover:bg-[#161616] transition px-2 -mx-2">
              <div className="md:col-span-1 text-2xl text-[#a89f8f] group-hover:text-[#c9a24a]" style={display}>{String(i + 1).padStart(2, '0')}</div>
              <div className="md:col-span-5">
                <h3 className="text-4xl leading-none" style={display}>{s.title}</h3>
                <p className="mt-2 text-[#a89f8f] max-w-md">{s.short}</p>
                <div className="max-h-0 group-hover:max-h-40 overflow-hidden transition-[max-height] duration-500">
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {s.deliverables.map((d) => <li key={d} className="text-[11px] px-2 py-1 border border-[#e8dfcf]/25" style={mono}>{d}</li>)}
                  </ul>
                </div>
              </div>
              <div className="md:col-span-3 text-sm text-[#c9a24a]" style={mono}>{s.accuracy}</div>
              <div className="md:col-span-2 text-[10px] uppercase tracking-[0.2em] text-[#a89f8f]">{s.badge}</div>
              <button onClick={() => quote.openForService(s.title)} className="md:col-span-1 md:justify-self-end p-2 border border-[#e8dfcf]/30 hover:bg-[#f2c230] hover:text-black hover:border-[#f2c230] cursor-pointer" aria-label={`Enquire about ${s.title}`}><ArrowUpRight className="w-4 h-4" /></button>
            </div>
          ))}
        </div>
      </section>

      {/* Estimator */}
      <section id="estimator" className="bg-[#161616] border-y border-[#e8dfcf]/15">
        <div className="max-w-7xl mx-auto px-5 py-24">
          <Eyebrow>02 — Estimator</Eyebrow>
          <H2>Cost &amp; <Gold>timeline</Gold></H2>
          <p className="mt-4 text-[#a89f8f] max-w-xl">Configure your land requirements to get an instant approximate estimate. Zero hidden charges. Free site pre-inspection in the Raniganj region.</p>
          <div className="grid lg:grid-cols-12 gap-10 mt-12">
            <div className="lg:col-span-7 space-y-10">
              <div>
                <Eyebrow>1 · Survey type</Eyebrow>
                <div className="grid sm:grid-cols-2 gap-3">
                  {surveyTypeOptions.map((o) => (
                    <button key={o.id} onClick={() => est.setSurveyType(o.id)} className={`text-left p-4 border cursor-pointer transition ${est.surveyType === o.id ? 'border-[#c9a24a] bg-[#c9a24a]/10' : 'border-[#e8dfcf]/25 hover:border-[#e8dfcf]/60'}`}>
                      <div className="text-lg font-semibold">{o.name}</div>
                      <div className="text-xs text-[#a89f8f] mt-1" style={mono}>from {inr(o.basePerAcre)}/acre</div>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="flex justify-between items-end mb-3">
                  <Eyebrow>2 · Land area</Eyebrow>
                  <div className="text-3xl" style={display}>{est.acres} <span className="text-[#a89f8f] text-lg">acres · ≈ {est.bigha} bigha</span></div>
                </div>
                <input type="range" min={1} max={200} value={est.acres} onChange={(e) => est.setAcres(+e.target.value)} className="w-full accent-[#f2c230]" />
                <input type="number" min={1} max={1000} value={est.acres} onChange={(e) => est.setAcres(+e.target.value)} className="mt-3 w-28 bg-transparent border border-[#e8dfcf]/30 px-3 py-1.5 text-sm" style={mono} aria-label="Acres" />
              </div>
              <div>
                <Eyebrow>3 · Terrain</Eyebrow>
                <div className="grid grid-cols-2 sm:grid-cols-4 border border-[#e8dfcf]/25">
                  {terrainOptions.map((t) => (
                    <button key={t.id} onClick={() => est.setTerrain(t.id)} className={`p-3 text-xs text-left cursor-pointer border-[#e8dfcf]/25 [&:not(:last-child)]:border-r ${est.terrain === t.id ? 'bg-[#e8dfcf] text-black' : 'hover:bg-[#e8dfcf]/10'}`}>{t.name}<span className="block mt-1 opacity-60" style={mono}>×{t.multiplier}</span></button>
                  ))}
                </div>
              </div>
              <div>
                <Eyebrow>4 · Deliverables</Eyebrow>
                <div className="grid sm:grid-cols-2 gap-2">
                  {deliverableOptions.map((d) => {
                    const on = est.deliverables.includes(d.id);
                    return (
                      <button key={d.id} onClick={() => est.toggleDeliverable(d.id)} className="flex items-center gap-3 text-left text-sm py-2 cursor-pointer">
                        <span className={`w-4 h-4 border flex items-center justify-center ${on ? 'bg-[#f2c230] border-[#f2c230] text-black' : 'border-[#e8dfcf]/40'}`}>{on && <Check className="w-3 h-3" />}</span>
                        <span className="flex-1">{d.name}</span>
                        <span className="text-xs text-[#a89f8f]" style={mono}>+{inr(d.cost)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <Field label="Project site location" value={est.location} onChange={(e) => est.setLocation(e.target.value)} placeholder="Raniganj / Asansol / Durgapur" />
            </div>
            <div className="lg:col-span-5">
              <div className="sticky top-24 bg-[#0e0e0e] border border-[#e8dfcf]/25 p-6" style={mono}>
                <div className="flex justify-between text-[10px] uppercase tracking-[0.2em] text-[#a89f8f] border-b border-dashed border-[#e8dfcf]/30 pb-3">
                  <span>Estimate · Govt. rates</span><span>Pramodya Group</span>
                </div>
                <dl className="text-sm space-y-3 py-5 border-b border-dashed border-[#e8dfcf]/30">
                  {[['Scope', est.survey.name], ['Extent', `${est.acres} acres`], ['Terrain', est.terrainInfo.name], ['Formats', `${est.deliverables.length} selected`], ['Site', est.location]].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4"><dt className="text-[#a89f8f]">{k}</dt><dd className="text-right">{v}</dd></div>
                  ))}
                </dl>
                <div className="grid grid-cols-2 gap-4 py-5">
                  <div><div className="text-[10px] uppercase tracking-[0.2em] text-[#a89f8f]">Timeline</div><div className="text-4xl mt-1" style={display}>{est.days}–{est.days + 2} days</div></div>
                  <div><div className="text-[10px] uppercase tracking-[0.2em] text-[#a89f8f]">Approx budget*</div><div className="text-4xl mt-1 text-[#f2c230]" style={display}>{inr(est.total)}</div></div>
                </div>
                <p className="text-[10px] text-[#a89f8f] mb-4">*Excludes Govt. BLRO fees. Field + CAD output.</p>
                <div className="grid gap-2">
                  <Btn yellow onClick={() => sendEstimateToWhatsApp(est)}>Send estimate on WhatsApp</Btn>
                  <Btn onClick={() => quote.openForEstimate(est)}>Request sealed quotation</Btn>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fleet */}
      <section id="technology" className="max-w-7xl mx-auto px-5 py-24">
        <Eyebrow>03 — Instruments</Eyebrow>
        <H2>The <Gold>fleet</Gold></H2>
        <div className="grid md:grid-cols-2 border-t border-l border-[#e8dfcf]/20 mt-12">
          {fleet.map((it, i) => (
            <div key={it.name} className="border-r border-b border-[#e8dfcf]/20 p-8 relative">
              <div className="text-7xl text-[#e8dfcf]/15 absolute top-4 right-6" style={display}>{String(i + 1).padStart(2, '0')}</div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#c9a24a]" style={mono}>{it.category}</p>
              <h3 className="text-3xl mt-2" style={display}>{it.name}</h3>
              <p className="text-xs text-[#f2c230] mt-3" style={mono}>{it.specs}</p>
              <p className="text-[#a89f8f] mt-4 text-sm">{it.desc}</p>
              <div className="flex flex-wrap gap-2 mt-5">{it.features.map((x) => <span key={x} className="text-[10px] uppercase tracking-[0.15em] border border-[#e8dfcf]/25 px-2 py-1">{x}</span>)}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Vision */}
      <section id="vision" className="relative py-32 overflow-hidden">
        <img src={photos.siteTopDown} alt="" className="absolute inset-0 w-full h-full object-cover opacity-25 grayscale" />
        <div className="absolute inset-0 bg-[#0e0e0e]/60" />
        <Crosshair />
        <div className="relative max-w-3xl mx-auto px-5 text-center">
          <Eyebrow>04 — Projects &amp; purpose</Eyebrow>
          <p className="text-2xl md:text-3xl uppercase leading-snug" style={display}>{positioning.mission}</p>
          <div className="text-8xl md:text-9xl text-[#c9a24a] my-10" style={{ fontFamily: '"Marck Script", cursive' }}>{positioning.signature}</div>
          <p className="text-[#a89f8f]">{positioning.story1}</p>
          <p className="text-[#a89f8f] mt-4">{positioning.story2}</p>
          <div className="flex flex-wrap justify-center gap-2 mt-10">
            {milestones.map((m) => <span key={m.title} className="rounded-full border border-[#e8dfcf]/40 px-4 py-1.5 text-xs"><b>{m.title}</b> · {m.detail}</span>)}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section id="why-us" className="max-w-7xl mx-auto px-5 py-24">
        <Eyebrow>05 — Why Pramodya</Eyebrow>
        <H2>Surveyed, <Gold>not estimated</Gold></H2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12 mt-12">
          {whyUs.map((w, i) => (
            <div key={w.title}>
              <div className="text-5xl text-[#c9a24a]" style={display}>{String(i + 1).padStart(2, '0')}</div>
              <h3 className="text-xl font-bold mt-2">{w.title}</h3>
              <p className="text-[#a89f8f] text-sm mt-2">{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-[#161616] border-t border-[#e8dfcf]/15">
        <div className="max-w-7xl mx-auto px-5 py-24 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <Eyebrow>06 — Contact</Eyebrow>
            <H2>Raniganj <Gold>HQ</Gold></H2>
            <ul className="mt-10 space-y-5 text-sm">
              <li className="flex gap-3"><MapPin className="w-5 h-5 text-[#c9a24a] shrink-0" /><span>{company.address}<br /><span className="text-[#a89f8f]">{company.addressNote}</span></span></li>
              <li className="flex gap-3"><Phone className="w-5 h-5 text-[#c9a24a] shrink-0" /><a href={`tel:${company.phoneTel}`} className="text-xl" style={mono}>{company.phoneDisplay}</a></li>
              <li className="flex gap-3"><Mail className="w-5 h-5 text-[#c9a24a] shrink-0" /><a href={`mailto:${company.email}`}>{company.email}</a></li>
              <li className="flex gap-3"><Clock className="w-5 h-5 text-[#c9a24a] shrink-0" /><span>{company.hours}<br /><span className="text-[#a89f8f]">{company.hoursNote}</span></span></li>
            </ul>
          </div>
          <div className="lg:col-span-7">
            {sent ? (
              <div className="border border-[#c9a24a] p-10 text-center"><div className="text-5xl" style={display}>Request received</div><p className="text-[#a89f8f] mt-3">Our Raniganj office will call {form.phone} shortly.</p></div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid sm:grid-cols-2 gap-6">
                <Field label="Full name *" required value={form.name} onChange={f('name')} placeholder="e.g. Rajesh Mukherjee" />
                <Field label="Phone / WhatsApp *" required type="tel" value={form.phone} onChange={f('phone')} placeholder={company.phoneDisplay} />
                <Field label="Email" type="email" value={form.email} onChange={f('email')} placeholder="email@example.com" />
                <Field label="Project site location *" required value={form.location} onChange={f('location')} placeholder="Raniganj / Jamuria / Asansol" />
                <label className="block"><span className="text-[10px] tracking-[0.2em] uppercase text-[#a89f8f]" style={mono}>Survey type</span>
                  <select value={form.surveyType} onChange={f('surveyType')} className="mt-1 w-full bg-[#161616] border-b border-[#e8dfcf]/30 py-2 outline-none">{contactSurveyTypes.map((t) => <option key={t}>{t}</option>)}</select></label>
                <Field label="Approx land area" value={form.area} onChange={f('area')} placeholder="e.g. 25 acres / 5 bigha" />
                <label className="block sm:col-span-2"><span className="text-[10px] tracking-[0.2em] uppercase text-[#a89f8f]" style={mono}>Requirements</span>
                  <textarea rows={3} value={form.message} onChange={f('message')} placeholder="Contour intervals, deadlines, deliverables..." className="mt-1 w-full bg-transparent border-b border-[#e8dfcf]/30 focus:border-[#c9a24a] outline-none py-2 placeholder:text-[#e8dfcf]/30" /></label>
                <div className="sm:col-span-2 flex flex-wrap gap-3 pt-2">
                  <Btn yellow type="submit">Submit quotation request</Btn>
                  <Btn type="button" onClick={() => sendContactToWhatsApp(form)}>Chat on WhatsApp</Btn>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#e8dfcf]/15 bg-black">
        <div className="max-w-7xl mx-auto px-5 py-14 grid md:grid-cols-4 gap-10 text-sm">
          <div className="md:col-span-2">
            <img src={company.logo} alt={company.name} className="h-10 bg-white px-1" />
            <p className="text-[#a89f8f] mt-4 max-w-sm">{company.tagline}. {company.years} years Govt. contractor, {company.city}, {company.state}.</p>
            <p className="text-[#a89f8f] mt-3 text-xs">Serving: {company.serving}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#c9a24a] mb-3" style={mono}>Quick links</p>
            {navLinks.map((l) => <a key={l.href} href={l.href} className="block py-1 hover:text-[#c9a24a]">{l.name}</a>)}
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#c9a24a] mb-3" style={mono}>Services</p>
            {services.slice(0, 6).map((s) => <a key={s.id} href="#services" className="block py-1 text-[#a89f8f] hover:text-[#e8dfcf]">{s.title}</a>)}
          </div>
        </div>
        <div className="border-t border-[#e8dfcf]/15 text-[11px] text-[#a89f8f] py-5 px-5 text-center pb-16" style={mono}>© {new Date().getFullYear()} {company.name} · {company.address}</div>
      </footer>

      {/* Quote modal */}
      {quote.open && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur flex items-center justify-center p-4" onClick={quote.close}>
          <div className="bg-[#0e0e0e] border border-[#c9a24a] w-full max-w-lg p-7 relative" onClick={(e) => e.stopPropagation()}>
            <button onClick={quote.close} className="absolute top-4 right-4 cursor-pointer" aria-label="Close"><X /></button>
            <Eyebrow>Fast-track survey quote</Eyebrow>
            <h3 className="text-5xl" style={display}>Instant consultation</h3>
            <p className="text-xs text-[#a89f8f] mt-1">Raniganj central office · {company.phoneDisplay}</p>
            <div className="grid sm:grid-cols-2 gap-5 mt-6">
              <Field label="Your name" value={q.name} onChange={(e) => setQ({ ...q, name: e.target.value })} placeholder="Name / company" />
              <Field label="Phone / WhatsApp" type="tel" value={q.phone} onChange={(e) => setQ({ ...q, phone: e.target.value })} placeholder={company.phoneDisplay} />
              <div className="sm:col-span-2"><Field label="Site location" value={q.location} onChange={(e) => setQ({ ...q, location: e.target.value })} /></div>
              <label className="block sm:col-span-2"><span className="text-[10px] tracking-[0.2em] uppercase text-[#a89f8f]" style={mono}>Requirements</span>
                <textarea rows={3} value={qPrompt} onChange={(e) => setQPrompt(e.target.value)} className="mt-1 w-full bg-transparent border-b border-[#e8dfcf]/30 focus:border-[#c9a24a] outline-none py-2 text-sm" /></label>
            </div>
            <div className="flex flex-wrap gap-2 mt-3">{samplePrompts.map((p) => <button key={p.label} onClick={() => setQPrompt(p.text)} className="text-[10px] uppercase tracking-[0.15em] border border-[#e8dfcf]/25 px-2 py-1 hover:border-[#c9a24a] cursor-pointer">{p.label}</button>)}</div>
            <Btn yellow className="w-full mt-6" onClick={() => sendQuoteToWhatsApp({ ...q, prompt: qPrompt })}>Send on WhatsApp</Btn>
          </div>
        </div>
      )}
    </div>
  );
}
