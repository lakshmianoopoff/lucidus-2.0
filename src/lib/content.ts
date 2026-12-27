import siteData from '@/data/site.json';
import aboutData from '@/data/about.json';
import eventsData from '@/data/events.json';
import scheduleData from '@/data/schedule.json';
import editionsData from '@/data/editions.json';
import guidelinesData from '@/data/guidelines.json';
import galleryData from '@/data/gallery.json';
import sponsorsData from '@/data/sponsors.json';
import downloadsData from '@/data/downloads.json';
import contactsData from '@/data/contacts.json';

import { loadContentFromSheets } from './sheets';
import type {
  AboutContent,
  ContactsContent,
  ContentBundle,
  DownloadItem,
  FestEvent,
  GalleryItem,
  GuidelinesContent,
  LegacyEdition,
  ScheduleItem,
  SiteConfig,
  SponsorItem,
} from './types';

function loadLocalContent(): ContentBundle {
  return {
    site: siteData as SiteConfig,
    about: aboutData as AboutContent,
    events: eventsData as FestEvent[],
    schedule: scheduleData as ScheduleItem[],
    editions: editionsData as LegacyEdition[],
    guidelines: guidelinesData as GuidelinesContent,
    gallery: galleryData as GalleryItem[],
    sponsors: sponsorsData as SponsorItem[],
    downloads: downloadsData as DownloadItem[],
    contacts: contactsData as ContactsContent,
  };
}

function assertUniqueSlugs(items: { slug: string }[], entity: string): void {
  const seen = new Set<string>();
  for (const item of items) {
    if (!item.slug || typeof item.slug !== 'string') {
      throw new Error(`Invalid empty slug found in ${entity} data.`);
    }
    if (seen.has(item.slug)) {
      throw new Error(`Duplicate slug "${item.slug}" found in ${entity} data.`);
    }
    seen.add(item.slug);
  }
}

let cachedBundle: ContentBundle | null = null;

/**
 * Single content loader for the entire site.
 * Every Astro page and component should import from here — never directly from src/data/*.json.
 */
export async function loadContent(): Promise<ContentBundle> {
  if (cachedBundle) return cachedBundle;

  const local = loadLocalContent();
  const source = process.env.CONTENT_SOURCE || 'local';

  let bundle: ContentBundle = local;
  if (source === 'sheets') {
    const remote = await loadContentFromSheets(
      process.env.SHEETS_BASE_URL || ''
    );
    bundle = { ...local, ...remote };
  }

  assertUniqueSlugs(bundle.events, 'events');
  assertUniqueSlugs(bundle.editions, 'editions');

  cachedBundle = bundle;
  return bundle;
}

export async function getSiteConfig(): Promise<SiteConfig> {
  return (await loadContent()).site;
}

export async function getAboutContent(): Promise<AboutContent> {
  return (await loadContent()).about;
}

export async function getEvents(): Promise<FestEvent[]> {
  return (await loadContent()).events;
}

export async function getFeaturedEvents(limit = 4): Promise<FestEvent[]> {
  const events = await getEvents();
  const featured = events.filter((e) => e.featured);
  return (featured.length > 0 ? featured : events).slice(0, limit);
}

export async function getEventBySlug(slug: string): Promise<FestEvent | undefined> {
  const events = await getEvents();
  return events.find((e) => e.slug === slug);
}

export async function getEventCategories(): Promise<string[]> {
  const events = await getEvents();
  return Array.from(new Set(events.map((e) => e.category).filter(Boolean)));
}

export async function getSchedule(): Promise<ScheduleItem[]> {
  return (await loadContent()).schedule;
}

export async function getEditions(): Promise<LegacyEdition[]> {
  return (await loadContent()).editions;
}

export async function getEditionBySlug(
  slug: string
): Promise<LegacyEdition | undefined> {
  const editions = await getEditions();
  return editions.find((ed) => ed.slug === slug);
}

export async function getGuidelines(): Promise<GuidelinesContent> {
  return (await loadContent()).guidelines;
}

export async function getGallery(): Promise<GalleryItem[]> {
  return (await loadContent()).gallery;
}

export async function getSponsors(): Promise<SponsorItem[]> {
  return (await loadContent()).sponsors;
}

export async function getDownloads(): Promise<DownloadItem[]> {
  return (await loadContent()).downloads;
}

export async function getContacts(): Promise<ContactsContent> {
  return (await loadContent()).contacts;
}
