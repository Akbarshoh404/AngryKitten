import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n/utils';

type Localized<T> = { en: T; uz?: Partial<T>; ru?: Partial<T> };

/** Picks the text for a locale, falling back to English field by field. */
export function localized<T extends object>(text: Localized<T>, locale: Locale): T {
  if (locale === 'en') return text.en;
  return { ...text.en, ...(text[locale] ?? {}) } as T;
}

/** True when a locale has no translation of its own yet (shows English). */
export function isFallback(text: Localized<object>, locale: Locale): boolean {
  return locale !== 'en' && !text[locale];
}

export const playUrl = (packageId: string) =>
  `https://play.google.com/store/apps/details?id=${encodeURIComponent(packageId)}`;

export async function getApps() {
  const apps = await getCollection('apps');
  return apps.sort((a, b) => a.data.order - b.data.order);
}
/** Has a project page: everything that is built, published or not. */
export const isBuilt = (app: App) => app.data.status !== 'coming';
export const isOnPlay = (app: App) => app.data.status === 'live';
/** Dictionary key (under common) for what a visitor can do with the app today. */
export const statusKey = (app: App) => (isOnPlay(app) ? 'common.liveOnPlay' : 'common.finished');

export async function getServices() {
  return (await getCollection('services')).sort((a, b) => a.data.order - b.data.order);
}
export async function getTeam() {
  return (await getCollection('team')).sort((a, b) => a.data.order - b.data.order);
}
export async function getFaqs() {
  return (await getCollection('faqs')).sort((a, b) => a.data.order - b.data.order);
}

export type App = CollectionEntry<'apps'>;
