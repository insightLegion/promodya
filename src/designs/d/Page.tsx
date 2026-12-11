import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, MapPin, Clock, ArrowRight, ArrowLeft, X, Menu, Check, Satellite, Plane, Compass, Database } from 'lucide-react';
import { company, positioning, stats, milestones, services, fleet, whyUs, samplePrompts, contactSurveyTypes, navLinks, photos, sectors } from '../../content';
import { useEstimator, surveyTypeOptions, terrainOptions, deliverableOptions, inr } from '../../lib/estimate';
import { useQuote } from '../../lib/useQuote';
import { sendEstimateToWhatsApp, sendQuoteToWhatsApp, sendContactToWhatsApp } from '../../lib/whatsapp';

const serif = { fontFamily: '"Instrument Serif", Georgia, serif' };
const sans = { fontFamily: '"Space Grotesk", system-ui, sans-serif' };
const NAVY = '#0b1f3a';
const BLUE = '#1a73d9';

const H2: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <h2 className={`text-5xl md:text-6xl leading-[1.05] text-[#0b1f3a] ${className}`} style={serif}>{children}</h2>
);
const Em: React.FC<{ children: React.ReactNode }> = ({ children }) => <em className="italic text-[#1a73d9]">{children}</em>;
const Eyebrow: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1a73d9] mb-3">{children}</p>
);
const Btn: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { outline?: boolean }> = ({ outline, className = '', ...p }) => (
  <button
    {...p}
    className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium rounded transition cursor-pointer ${
      outline ? 'border border-[#0b1f3a]/25 text-[#0b1f3a] hover:border-[#0b1f3a]' : 'bg-[#1a73d9] text-white hover:bg-[#155fb5]'
    } ${className}`}
  />
);
const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label: string }> = ({ label, ...p }) => (
  <label className="block text-sm">
    <span className="text-xs font-medium text-[#475569]">{label}</span>
    <input {...p} className="mt-1 w-full border border-[#e2e8f0] rounded px-3 py-2 text-[#0b1f3a] outline-none focus:border-[#1a73d9] bg-white" />
  </label>
);

const tabs = [
  { id: 'dgps', label: 'DGPS', icon: Satellite, service: services[0], photo: photos.blueprint, metric: ['± 8 mm', 'RTK horizontal'] },
  { id: 'drone', label: 'Drone', icon: Plane, service: services[1], photo: photos.droneDark, metric: ['1.2 cm', 'GSD per pixel'] },
  { id: 'cadastral', label: 'Cadastral', icon: Compass, service: services[5], photo: photos.map, metric: ['100%', 'BLRO compliant'] },
  { id: 'gis', label: 'GIS', icon: Database, service: services[7], photo: photos.drafting, metric: ['LOD', 'GIS detail level'] },
];
const carouselPhotos = [photos.aerialSite, photos.droneForest, photos.forestFloor, photos.airport, photos.sunriseField, photos.map];

export default function Page() {
  const quote = useQuote();
  const est = useEstimator();
  const [tab, setTab] = useState(tabs[0].id);
  const [menu, setMenu] = useState(false);
  const rail = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState({ name: '', phone: '', email: '', location: '', surveyType: contactSurveyTypes[0], area: '', message: '' });
  const [sent, setSent] = useState(false);
  const [q, setQ] = useState({ name: '', phone: '', location: 'Raniganj, West Bengal' });
  const [qPrompt, setQPrompt] = useState('');
  React.useEffect(() => setQPrompt(quote.prompt), [quote.prompt]);
  const f = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: e.target.value });
  const active = tabs.find((t) => t.id === tab)!;
  const scroll = (dir: number) => rail.current?.scrollBy({ left: dir * 320, behavior: 'smooth' });

  return (
    <div className="bg-white text-[#0b1f3a] min-h-screen" style={sans}>
      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#e2e8f0]">
        <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center border border-[#e2e8f0] rounded">
            <img src={company.logo} alt={company.name} className="h-9 px-2" />
            <span className="h-9 w-9 bg-[#1a73d9] rounded-r flex items-center justify-center text-white text-xs font-bold">PG</span>
          </a>
          <nav className="hidden lg:flex gap-7 text-sm text-[#475569]">
            {navLinks.map((l) => <a key={l.href} href={l.href} className="hover:text-[#1a73d9]">{l.name}</a>)}
          </nav>
          <div className="flex items-center gap-4">
            <a href={`tel:${company.phoneTel}`} className="hidden md:inline text-sm text-[#0b1f3a] hover:text-[#1a73d9]">Call us</a>
            <Btn onClick={() => quote.openWith()} className="hidden sm:inline-flex">Request quotation</Btn>
            <button className="lg:hidden p-2" onClick={() => setMenu(!menu)} aria-label="Menu">{menu ? <X /> : <Menu />}</button>
          </div>
        </div>
        {menu && (
          <div className="lg:hidden border-t border-[#e2e8f0] px-5 py-4 flex flex-col gap-3 text-sm">
            {navLinks.map((l) => <a key={l.href} href={l.href} onClick={() => setMenu(false)}>{l.name}</a>)}
            <Btn onClick={() => { setMenu(false); quote.openWith(); }}>Request quotation</Btn>
          </div>
        )}
      </header>

      {/* Hero image band */}
      <section className="px-6 pt-6">
        <div className="relative max-w-[1400px] mx-auto rounded-2xl overflow-hidden aspect-[16/9] md:aspect-[16/7]">
          <img src={photos.droneForest} alt="Survey drone over forest canopy" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute bottom-5 left-5 bg-white/90 backdrop-blur rounded px-4 py-2 text-xs font-medium">
            {company.years} yrs Govt. contractor · {company.city}, {company.state}
          </div>
        </div>
      </section>

      {/* Headline block */}
      <section className="max-w-3xl mx-auto px-5 pt-16 pb-12 text-center">
        <div className="flex items-center justify-center gap-3 text-sm text-[#475569] mb-6">
          <span className="h-px w-16 bg-[#e2e8f0]" />
          <span className="flex gap-1.5">{['Airports', 'Forestry', 'BLRO'].map((s) => <span key={s} className="border border-[#e2e8f0] rounded-full px-2.5 py-0.5 text-xs">{s}</span>)}</span>
          <span>Trusted on Sikkim &amp; Guwahati Airport projects</span>
          <span className="h-px w-16 bg-[#e2e8f0]" />
        </div>
        <h1 className="text-6xl md:text-8xl leading-[1] text-[#0b1f3a]" style={serif}>
          Land &amp; Aerial Survey <Em>for Government</Em> and Industry
        </h1>
        <p className="mt-6 text-lg text-[#475569] max-w-2xl mx-auto">{positioning.sub}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Btn onClick={() => quote.openWith()}>Request quotation <ArrowRight className="w-4 h-4" /></Btn>
          <Btn outline onClick={() => (window.location.hash = '#estimator')}>Estimate cost</Btn>
        </div>
      </section>

      {/* Sector marquee */}
      <div className="border-y border-[#e2e8f0] overflow-hidden">
        <div className="marquee flex whitespace-nowrap">
          {[0, 1].map((k) => (
            <span key={k} className="flex">
              {sectors.map((s) => <span key={s} className="border-r border-[#e2e8f0] px-10 py-5 text-sm font-semibold text-[#94a3b8] tracking-wide">{s}</span>)}
            </span>
          ))}
        </div>
      </div>

      {/* Tabbed capabilities */}
      <section className="max-w-7xl mx-auto px-5 py-24 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <div className="inline-flex bg-[#1a73d9] rounded p-1 mb-10">
            {tabs.map((t) => (
              <button key={t.id} onClick={() => setTab(t.id)} className={`px-5 py-2 text-sm rounded transition cursor-pointer ${tab === t.id ? 'bg-white text-[#0b1f3a] font-medium' : 'text-white/90 hover:text-white'}`}>{t.label}</button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              <H2>{active.service.title}</H2>
              <p className="mt-5 text-[#475569] max-w-lg">{active.service.description}</p>
              <ul className="mt-10 grid sm:grid-cols-2 gap-6">
                {active.service.deliverables.map((d) => (
                  <li key={d} className="flex gap-3 text-sm">
                    <active.icon className="w-4 h-4 text-[#1a73d9] mt-0.5 shrink-0" />
                    <span><b className="block text-[#0b1f3a]">{d}</b><span className="text-[#475569]">Included deliverable</span></span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="relative rounded-lg overflow-hidden aspect-[4/3] bg-[#f4f7fb]">
          <img src={active.photo} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute top-6 right-6 bg-white rounded-lg shadow-xl p-5 w-56 border border-[#e2e8f0]">
            <div className="text-xs text-[#475569]">Accuracy standard</div>
            <div className="text-4xl font-semibold mt-1">{active.metric[0]}</div>
            <div className="text-xs text-[#475569]">{active.metric[1]}</div>
            <div className="flex items-end gap-1 mt-4 h-12">{[40, 65, 100, 55, 70, 45, 60].map((h, i) => <span key={i} className={`flex-1 rounded-sm ${i === 2 ? 'bg-[#1a73d9]' : 'bg-[#e2e8f0]'}`} style={{ height: `${h}%` }} />)}</div>
            <div className="text-[10px] text-[#94a3b8] mt-2">{active.service.accuracy}</div>
          </div>
        </div>
      </section>

      {/* Services carousel + grid */}
      <section id="services" className="bg-[#f4f7fb] py-24">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center max-w-2xl mx-auto">
            <span className="border border-[#e2e8f0] bg-white rounded-full px-3 py-1 text-xs text-[#475569]">Our services</span>
            <H2 className="mt-5">Discover <Em>Our Most</Em> Requested Surveys</H2>
          </div>
          <div ref={rail} className="mt-12 flex gap-5 overflow-x-auto snap-x snap-mandatory py-4 px-3 [scrollbar-width:none]">
            {services.map((s, i) => (
              <div key={s.id} className="snap-center shrink-0 w-72 rounded-lg overflow-hidden bg-white border border-[#e2e8f0] shadow-sm hover:shadow-lg transition" style={{ transform: `rotate(${(i % 3 - 1) * 1.2}deg)` }}>
                <div className="relative h-40">
                  <img src={carouselPhotos[i % carouselPhotos.length]} alt="" className="w-full h-full object-cover" />
                  <span className="absolute top-3 right-3 bg-white/90 rounded px-2 py-0.5 text-[11px] font-medium">{s.badge}</span>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-lg leading-tight">{s.title}</h3>
                  <p className="text-xs text-[#475569] mt-2">{s.short}</p>
                  <p className="text-[11px] text-[#1a73d9] mt-3 font-medium">{s.accuracy}</p>
                  <button onClick={() => quote.openForService(s.title)} className="mt-4 w-full border border-[#0b1f3a]/20 rounded py-2 text-sm hover:bg-[#0b1f3a] hover:text-white transition cursor-pointer">Explore</button>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center items-center gap-6 mt-6">
            <button onClick={() => scroll(-1)} className="w-10 h-10 rounded-full border border-[#e2e8f0] bg-white flex items-center justify-center hover:border-[#1a73d9] cursor-pointer" aria-label="Previous"><ArrowLeft className="w-4 h-4" /></button>
            <span className="text-sm">View all surveys</span>
            <button onClick={() => scroll(1)} className="w-10 h-10 rounded-full border border-[#e2e8f0] bg-white flex items-center justify-center hover:border-[#1a73d9] cursor-pointer" aria-label="Next"><ArrowRight className="w-4 h-4" /></button>
          </div>
          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#e2e8f0] bg-white">
            {services.map((s) => (
              <div key={s.id} className="border-r border-b border-[#e2e8f0] p-6">
                <h3 className="font-semibold">{s.title}</h3>
                <ul className="mt-3 space-y-1 text-xs text-[#475569]">{s.deliverables.map((d) => <li key={d} className="flex gap-2"><Check className="w-3 h-3 text-[#1a73d9] mt-0.5 shrink-0" />{d}</li>)}</ul>
                <p className="text-[11px] mt-3 text-[#94a3b8]">{s.accuracy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Estimator */}
      <section id="estimator" className="max-w-7xl mx-auto px-5 py-24">
        <div className="max-w-2xl">
          <Eyebrow>Cost estimator</Eyebrow>
          <H2>Survey cost &amp; <Em>timeline</Em>, documented</H2>
          <p className="mt-4 text-[#475569]">Configure your land requirements for an approximate estimate at government rates. Zero hidden charges. Free site pre-inspection in the Raniganj region.</p>
        </div>
        <div className="grid lg:grid-cols-12 gap-10 mt-12">
          <div className="lg:col-span-7 space-y-10">
            {[
              ['1', 'Survey type', (
                <div className="grid sm:grid-cols-2 gap-3">
                  {surveyTypeOptions.map((o) => (
                    <button key={o.id} onClick={() => est.setSurveyType(o.id)} className={`text-left p-4 rounded border cursor-pointer transition ${est.surveyType === o.id ? 'border-[#1a73d9] bg-[#f4f7fb]' : 'border-[#e2e8f0] hover:border-[#94a3b8]'}`}>
                      <div className="font-medium text-sm">{o.name}</div>
                      <div className="text-xs text-[#475569] mt-1">from {inr(o.basePerAcre)}/acre</div>
                    </button>
                  ))}
                </div>
              )],
              ['2', 'Land area', (
                <div>
                  <div className="flex items-center gap-4">
                    <input type="range" min={1} max={200} value={est.acres} onChange={(e) => est.setAcres(+e.target.value)} className="flex-1 accent-[#1a73d9]" />
                    <input type="number" min={1} max={1000} value={est.acres} onChange={(e) => est.setAcres(+e.target.value)} className="w-24 border border-[#e2e8f0] rounded px-3 py-1.5 text-sm" aria-label="Acres" />
                  </div>
                  <p className="text-xs text-[#475569] mt-2">{est.acres} acres ≈ {est.bigha} bigha</p>
                </div>
              )],
              ['3', 'Terrain', (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {terrainOptions.map((t) => (
                    <button key={t.id} onClick={() => est.setTerrain(t.id)} className={`p-3 rounded border text-xs text-left cursor-pointer ${est.terrain === t.id ? 'border-[#1a73d9] bg-[#1a73d9] text-white' : 'border-[#e2e8f0] hover:border-[#94a3b8]'}`}>{t.name}<span className="block mt-1 opacity-70">×{t.multiplier}</span></button>
                  ))}
                </div>
              )],
              ['4', 'Deliverables', (
                <div className="grid sm:grid-cols-2 gap-2">
                  {deliverableOptions.map((d) => {
                    const on = est.deliverables.includes(d.id);
                    return (
                      <button key={d.id} onClick={() => est.toggleDeliverable(d.id)} className={`flex items-center gap-3 text-left text-sm p-3 rounded border cursor-pointer ${on ? 'border-[#1a73d9] bg-[#f4f7fb]' : 'border-[#e2e8f0]'}`}>
                        <span className={`w-4 h-4 rounded-sm border flex items-center justify-center ${on ? 'bg-[#1a73d9] border-[#1a73d9] text-white' : 'border-[#94a3b8]'}`}>{on && <Check className="w-3 h-3" />}</span>
                        <span className="flex-1">{d.name}</span>
                        <span className="text-xs text-[#475569]">+{inr(d.cost)}</span>
                      </button>
                    );
                  })}
                </div>
              )],
            ].map(([n, title, body]) => (
              <div key={n as string}>
                <div className="flex items-center gap-3 mb-4"><span className="w-7 h-7 rounded-full bg-[#0b1f3a] text-white text-xs flex items-center justify-center font-semibold">{n}</span><h3 className="font-semibold">{title}</h3></div>
                {body}
              </div>
            ))}
            <Input label="Project site location" value={est.location} onChange={(e) => est.setLocation(e.target.value)} placeholder="Raniganj / Asansol / Durgapur" />
          </div>
          <div className="lg:col-span-5">
            <div className="sticky top-24 border border-[#e2e8f0] rounded-lg p-6 bg-white shadow-sm">
              <div className="flex justify-between items-start border-b border-[#e2e8f0] pb-4">
                <div><div className="text-xs text-[#475569]">Estimate</div><div className="font-semibold">{company.name}</div></div>
                <span className="text-[11px] border border-[#e2e8f0] rounded px-2 py-0.5 text-[#475569]">Govt. rates</span>
              </div>
              <table className="w-full text-sm mt-4">
                <tbody>
                  {[['Scope', est.survey.name], ['Extent', `${est.acres} acres`], ['Terrain', est.terrainInfo.name], ['Deliverables', `${est.deliverables.length} selected`], ['Site', est.location]].map(([k, v]) => (
                    <tr key={k} className="border-b border-[#f1f5f9]"><td className="py-2 text-[#475569]">{k}</td><td className="py-2 text-right">{v}</td></tr>
                  ))}
                  <tr><td className="py-3 text-[#475569]">Timeline</td><td className="py-3 text-right font-semibold">{est.days}–{est.days + 2} days</td></tr>
                  <tr><td className="py-3 text-[#475569]">Approx budget*</td><td className="py-3 text-right text-3xl font-semibold text-[#0b1f3a]">{inr(est.total)}</td></tr>
                </tbody>
              </table>
              <p className="text-[11px] text-[#94a3b8] mt-1 mb-5">*Excludes Govt. BLRO fees. Field + CAD output.</p>
              <div className="grid gap-2">
                <button onClick={() => sendEstimateToWhatsApp(est)} className="bg-[#25D366] text-white rounded py-2.5 text-sm font-medium hover:bg-[#1fb355] cursor-pointer">Send estimate on WhatsApp</button>
                <Btn outline onClick={() => quote.openForEstimate(est)}>Request sealed quotation</Btn>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-[#e2e8f0]">
        <div className="max-w-7xl mx-auto px-5 py-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-5xl md:text-6xl font-medium">{s.value}</div>
              <div className="text-xs text-[#475569] mt-2">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Fleet */}
      <section id="technology" className="max-w-7xl mx-auto px-5 py-24">
        <Eyebrow>Instruments</Eyebrow>
        <H2>The fleet behind <Em>every drawing</Em></H2>
        <div className="grid md:grid-cols-2 border-t border-l border-[#e2e8f0] mt-12">
          {fleet.map((it) => (
            <div key={it.name} className="border-r border-b border-[#e2e8f0] p-8">
              <p className="text-xs uppercase tracking-[0.18em] text-[#1a73d9] font-semibold">{it.category}</p>
              <h3 className="text-2xl mt-2" style={serif}>{it.name}</h3>
              <p className="text-xs text-[#0b1f3a] mt-3 bg-[#f4f7fb] rounded px-3 py-2">{it.specs}</p>
              <p className="text-sm text-[#475569] mt-4">{it.desc}</p>
              <div className="flex flex-wrap gap-2 mt-5">{it.features.map((x) => <span key={x} className="text-xs border border-[#e2e8f0] rounded-full px-3 py-1">{x}</span>)}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Vision */}
      <section id="vision" className="bg-[#0b1f3a] text-white py-28">
        <div className="max-w-3xl mx-auto px-5 text-center">
          <p className="text-xs uppercase tracking-[0.18em] text-[#8fb8ea] font-semibold mb-6">Projects &amp; purpose</p>
          <p className="text-3xl md:text-4xl leading-snug" style={serif}>{positioning.mission}</p>
          <div className="text-7xl md:text-8xl my-10" style={{ fontFamily: '"Marck Script", cursive' }}>{positioning.signature}</div>
          <p className="text-white/70">{positioning.story1}</p>
          <p className="text-white/70 mt-4">{positioning.story2}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-12 text-left">
            {milestones.map((m) => <div key={m.title} className="border border-white/15 rounded p-4"><b className="block">{m.title}</b><span className="text-sm text-white/60">{m.detail}</span></div>)}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section id="why-us" className="max-w-7xl mx-auto px-5 py-24">
        <Eyebrow>Why Pramodya</Eyebrow>
        <H2>Compliant. Documented. <Em>Delivered.</Em></H2>
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-10 mt-12">
          {whyUs.map((w) => (
            <div key={w.title} className="flex gap-4">
              <span className="w-2 h-2 rounded-full bg-[#1a73d9] mt-2.5 shrink-0" />
              <div><h3 className="font-semibold text-lg">{w.title}</h3><p className="text-sm text-[#475569] mt-1">{w.desc}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-[#f4f7fb]">
        <div className="max-w-7xl mx-auto px-5 py-24 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <Eyebrow>Contact</Eyebrow>
            <H2>Raniganj <Em>head office</Em></H2>
            <ul className="mt-10 space-y-5 text-sm">
              <li className="flex gap-3"><MapPin className="w-5 h-5 text-[#1a73d9] shrink-0" /><span>{company.address}<br /><span className="text-[#475569]">{company.addressNote}</span></span></li>
              <li className="flex gap-3"><Phone className="w-5 h-5 text-[#1a73d9] shrink-0" /><a href={`tel:${company.phoneTel}`} className="text-lg font-medium">{company.phoneDisplay}</a></li>
              <li className="flex gap-3"><Mail className="w-5 h-5 text-[#1a73d9] shrink-0" /><a href={`mailto:${company.email}`} className="hover:text-[#1a73d9]">{company.email}</a></li>
              <li className="flex gap-3"><Clock className="w-5 h-5 text-[#1a73d9] shrink-0" /><span>{company.hours}<br /><span className="text-[#475569]">{company.hoursNote}</span></span></li>
            </ul>
          </div>
          <div className="lg:col-span-7 bg-white border border-[#e2e8f0] rounded-lg p-8">
            {sent ? (
              <div className="text-center py-10"><div className="text-4xl" style={serif}>Request received</div><p className="text-[#475569] mt-3">Our Raniganj office will call {form.phone} shortly.</p></div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid sm:grid-cols-2 gap-5">
                <Input label="Full name *" required value={form.name} onChange={f('name')} placeholder="e.g. Rajesh Mukherjee" />
                <Input label="Phone / WhatsApp *" required type="tel" value={form.phone} onChange={f('phone')} placeholder={company.phoneDisplay} />
                <Input label="Email" type="email" value={form.email} onChange={f('email')} placeholder="email@example.com" />
                <Input label="Project site location *" required value={form.location} onChange={f('location')} placeholder="Raniganj / Jamuria / Asansol" />
                <label className="block text-sm"><span className="text-xs font-medium text-[#475569]">Survey type</span>
                  <select value={form.surveyType} onChange={f('surveyType')} className="mt-1 w-full border border-[#e2e8f0] rounded px-3 py-2 bg-white outline-none focus:border-[#1a73d9]">{contactSurveyTypes.map((t) => <option key={t}>{t}</option>)}</select></label>
                <Input label="Approx land area" value={form.area} onChange={f('area')} placeholder="e.g. 25 acres / 5 bigha" />
                <label className="block text-sm sm:col-span-2"><span className="text-xs font-medium text-[#475569]">Requirements</span>
                  <textarea rows={3} value={form.message} onChange={f('message')} placeholder="Contour intervals, deadlines, deliverables..." className="mt-1 w-full border border-[#e2e8f0] rounded px-3 py-2 outline-none focus:border-[#1a73d9]" /></label>
                <div className="sm:col-span-2 flex flex-wrap gap-3">
                  <Btn type="submit">Submit quotation request</Btn>
                  <Btn outline type="button" onClick={() => sendContactToWhatsApp(form)}>Chat on WhatsApp</Btn>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#e2e8f0] bg-white">
        <div className="max-w-7xl mx-auto px-5 py-14 grid md:grid-cols-4 gap-10 text-sm">
          <div className="md:col-span-2">
            <img src={company.logo} alt={company.name} className="h-10" />
            <p className="text-[#475569] mt-4 max-w-sm">{company.tagline}. {company.years} years Govt. contractor, {company.city}, {company.state}.</p>
            <p className="text-[#94a3b8] mt-3 text-xs">Serving: {company.serving}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#1a73d9] font-semibold mb-3">Quick links</p>
            {navLinks.map((l) => <a key={l.href} href={l.href} className="block py-1 hover:text-[#1a73d9]">{l.name}</a>)}
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#1a73d9] font-semibold mb-3">Services</p>
            {services.slice(0, 6).map((s) => <a key={s.id} href="#services" className="block py-1 text-[#475569] hover:text-[#0b1f3a]">{s.title}</a>)}
          </div>
        </div>
        <div className="border-t border-[#e2e8f0] text-xs text-[#94a3b8] py-5 px-5 text-center pb-16">© {new Date().getFullYear()} {company.name} · {company.address}</div>
      </footer>

      {/* Quote modal */}
      {quote.open && (
        <div className="fixed inset-0 z-50 bg-[#0b1f3a]/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={quote.close}>
          <div className="bg-white rounded-lg w-full max-w-lg p-7 relative shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button onClick={quote.close} className="absolute top-4 right-4 cursor-pointer" aria-label="Close"><X /></button>
            <Eyebrow>Fast-track survey quote</Eyebrow>
            <h3 className="text-4xl" style={serif}>Request a <Em>quotation</Em></h3>
            <p className="text-xs text-[#475569] mt-1">Raniganj central office · {company.phoneDisplay}</p>
            <div className="grid sm:grid-cols-2 gap-4 mt-6">
              <Input label="Your name" value={q.name} onChange={(e) => setQ({ ...q, name: e.target.value })} placeholder="Name / company" />
              <Input label="Phone / WhatsApp" type="tel" value={q.phone} onChange={(e) => setQ({ ...q, phone: e.target.value })} placeholder={company.phoneDisplay} />
              <div className="sm:col-span-2"><Input label="Site location" value={q.location} onChange={(e) => setQ({ ...q, location: e.target.value })} /></div>
              <label className="block text-sm sm:col-span-2"><span className="text-xs font-medium text-[#475569]">Requirements</span>
                <textarea rows={3} value={qPrompt} onChange={(e) => setQPrompt(e.target.value)} className="mt-1 w-full border border-[#e2e8f0] rounded px-3 py-2 outline-none focus:border-[#1a73d9]" /></label>
            </div>
            <div className="flex flex-wrap gap-2 mt-3">{samplePrompts.map((p) => <button key={p.label} onClick={() => setQPrompt(p.text)} className="text-xs border border-[#e2e8f0] rounded-full px-3 py-1 hover:border-[#1a73d9] cursor-pointer">{p.label}</button>)}</div>
            <button onClick={() => sendQuoteToWhatsApp({ ...q, prompt: qPrompt })} className="w-full mt-6 bg-[#25D366] text-white rounded py-2.5 text-sm font-medium hover:bg-[#1fb355] cursor-pointer">Send on WhatsApp</button>
          </div>
        </div>
      )}
    </div>
  );
}
