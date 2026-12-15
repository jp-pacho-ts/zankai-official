import type { Metadata } from 'next';
import { createReader } from '@keystatic/core/reader';
import config from '../keystatic.config';

// Reads the files in content/ at build time.
export const reader = createReader(process.cwd(), config);
const byOrder = <T extends { entry: { order: number | null } }>(a: T, b: T) => (a.entry.order ?? 0) - (b.entry.order ?? 0);
export const sorted = async <K extends 'services' | 'packages' | 'projects' | 'partners' | 'faq'>(k: K) =>
  (await reader.collections[k].all()).sort(byOrder);
export const settings = () => reader.singletons.settings.readOrThrow();
export const seo = async (page: 'home' | 'work' | 'services' | 'about' | 'contact') => (await reader.singletons.seo.readOrThrow())[page];
export const meta = (page: Parameters<typeof seo>[0]) => async (): Promise<Metadata> => seo(page);
