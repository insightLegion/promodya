import React, { useState } from 'react';
import { variants } from '../variants';

/** Fixed drawer at the bottom of every design: a small pill that slides up a horizontal row of design cards. */
export const VariantSwitcher: React.FC<{ current: string; onChange: (id: string) => void }> = ({ current, onChange }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed inset-x-0 bottom-0 z-[100] pointer-events-none" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div className="flex justify-center">
        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="pointer-events-auto mb-2 flex items-center gap-2 rounded-full bg-black/85 text-white text-[11px] font-semibold tracking-wide px-4 py-2 shadow-xl backdrop-blur border border-white/15 hover:bg-black"
        >
          <span className="inline-flex gap-0.5">
            {variants.map((v) => (
              <span key={v.id} className={`w-2 h-2 rounded-full ${v.id === current ? 'bg-white' : 'bg-white/30'}`} />
            ))}
          </span>
          Design {current.toUpperCase()} · {variants.find((v) => v.id === current)?.name}
          <span className={`transition-transform ${open ? 'rotate-180' : ''}`}>▲</span>
        </button>
      </div>
      <div
        className={`pointer-events-auto bg-black/90 backdrop-blur-xl border-t border-white/10 text-white transition-[max-height] duration-300 overflow-hidden ${open ? 'max-h-48' : 'max-h-0'}`}
      >
        <div className="flex gap-3 overflow-x-auto px-4 py-4 snap-x snap-mandatory">
          {variants.map((v) => (
            <button
              key={v.id}
              onClick={() => { onChange(v.id); setOpen(false); }}
              className={`snap-start shrink-0 w-52 text-left rounded-xl border p-3 transition ${v.id === current ? 'border-white bg-white/10' : 'border-white/15 hover:border-white/50'}`}
            >
              <div className="flex gap-1 mb-2">
                {v.swatches.map((c) => <span key={c} className="h-5 flex-1 rounded" style={{ background: c }} />)}
              </div>
              <div className="text-sm font-bold">{v.id.toUpperCase()} · {v.name}</div>
              <div className="text-[11px] text-white/60">{v.tagline}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
