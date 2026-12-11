import { useState } from 'react';
import type { EstimatorState } from './estimate';
import { estimateSummary } from './whatsapp';

/** Shared quote-modal state: open with a free-text prompt, a service name, or an estimator snapshot. */
export function useQuote() {
  const [open, setOpen] = useState(false);
  const [prompt, setPrompt] = useState('');
  const openWith = (text = '') => { setPrompt(text); setOpen(true); };
  const openForService = (name: string) =>
    openWith(`I am inquiring about ${name} for our land project in Raniganj / West Bengal.`);
  const openForEstimate = (e: EstimatorState) => openWith(estimateSummary(e));
  return { open, prompt, close: () => setOpen(false), openWith, openForService, openForEstimate };
}
export type QuoteState = ReturnType<typeof useQuote>;
