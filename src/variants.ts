import { lazy } from 'react';

export const DEFAULT_VARIANT: string | null = null; // null = random assignment (A/B)
export const SHOW_SWITCHER = true;

export const variants = [
  { id: 'a', name: 'Quarry', tagline: 'Dark industrial editorial', swatches: ['#0f0f0f', '#d9cbb3', '#c9a24a'], Page: lazy(() => import('./designs/a/Page')) },
  { id: 'b', name: 'Control Point', tagline: 'Light, problem-led, red accent', swatches: ['#ffffff', '#13294b', '#b5122b'], Page: lazy(() => import('./designs/b/Page')) },
  { id: 'c', name: 'Atlas', tagline: 'Immersive hero, quote panel, orange', swatches: ['#161b20', '#e8732a', '#ece7df'], Page: lazy(() => import('./designs/c/Page')) },
  { id: 'd', name: 'Blueprint', tagline: 'Corporate white & logo blue', swatches: ['#ffffff', '#1a73d9', '#0b1f3a'], Page: lazy(() => import('./designs/d/Page')) },
  { id: 'e', name: 'Terrain', tagline: 'Cream bento grid, olive accent', swatches: ['#f4f1ea', '#3f5a36', '#111111'], Page: lazy(() => import('./designs/e/Page')) },
];

const KEY = 'pg_variant';
const ids = variants.map((v) => v.id);

export function pickVariant(): string {
  const fromUrl = new URLSearchParams(window.location.search).get('v')?.toLowerCase();
  if (fromUrl && ids.includes(fromUrl)) return fromUrl;
  const stored = localStorage.getItem(KEY);
  if (stored && ids.includes(stored)) return stored;
  return DEFAULT_VARIANT ?? ids[Math.floor(Math.random() * ids.length)];
}

export function rememberVariant(id: string) {
  localStorage.setItem(KEY, id);
  const url = new URL(window.location.href);
  url.searchParams.set('v', id);
  window.history.replaceState(null, '', url);
}
