export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: string;
  label: string;
  url: string | null;
}

export interface SiteConfig {
  name: string;
  wordmark: string;
  editionLabel: string;
  tagline: string;
  subtitle: string;
  eventDateDisplay: string;
  eventDateISO: string;
  eventStartTimeConfirmed: boolean;
  venue: string | null;
  institution: string;
  institutionShort: string;
  department: string;
  association: string;
  associationLabel: string;
  registrationDeadline: string | null;
  brochureUrl: string | null;
  copyrightYear: number;
  siteUrl: string | null;
  nav: NavItem[];
  contactCta: NavItem;
  socials: SocialLink[];
}

export interface AboutSection {
  id: string;
  title: string;
  summary: string | null;
  body: string[];
}

export interface AboutContent {
  intro: string | null;
  concept: string | null;
  vision: string | null;
  objectives: string[];
  sections: AboutSection[];
}

export interface CoordinatorContact {
  name: string;
  role: string | null;
  phone: string | null;
  email: string | null;
}

export interface FestEvent {
  slug: string;
  name: string;
  category: string;
  format: string | null;
  shortDescription: string | null;
  description: string | null;
  eligibility: string | null;
  participationType: 'Individual' | 'Team' | 'Individual / Team' | null;
  teamSize: string | null;
  registrationFee: string | null;
  prizePool: string | null;
  prizeDistribution: string[];
  reportingTime: string | null;
  venue: string | null;
  rules: string[];
  coordinators: CoordinatorContact[];
  registrationUrl: string | null;
  image: string | null;
  featured: boolean;
  status: 'open' | 'coming_soon' | 'closed';
}

export type ScheduleSegment =
  | 'Inauguration'
  | 'Competition'
  | 'Break'
  | 'Cultural Programme'
  | 'Prize Distribution'
  | 'Closing Ceremony'
  | 'General';

export interface ScheduleItem {
  id: string;
  day: string | null;
  startTime: string | null;
  endTime: string | null;
  title: string;
  segment: ScheduleSegment;
  venue: string | null;
  description: string | null;
  eventSlug: string | null;
}

export interface EditionStats {
  participants: number | null;
  colleges: number | null;
  teams: number | null;
  events: number | null;
}

export interface EditionWinner {
  event: string;
  winner: string | null;
  college: string | null;
  position: string | null;
  photo: string | null;
}

export interface LegacyMediaItem {
  type: 'photo' | 'video';
  src: string;
  caption: string | null;
  alt: string;
}

export interface LegacyEdition {
  slug: string;
  name: string;
  year: number | null;
  tagline: string | null;
  description: string | null;
  stats: EditionStats;
  highlights: string[];
  winners: EditionWinner[];
  media: LegacyMediaItem[];
  coverImage: string | null;
}

export interface GuidelineSection {
  id: string;
  title: string;
  summary: string | null;
  items: string[];
}

export interface GuidelinesContent {
  registrationDeadline: string | null;
  paymentInstructions: string[];
  sections: GuidelineSection[];
}

export type GalleryCategory =
  | 'Previous Editions'
  | 'Competitions'
  | 'Inauguration'
  | 'Cultural Programmes'
  | 'Award Ceremonies'
  | 'Other Moments';

export interface GalleryItem {
  id: string;
  title: string | null;
  category: GalleryCategory;
  type: 'photo' | 'video';
  src: string;
  thumbnail: string | null;
  alt: string;
  caption: string | null;
  editionSlug: string | null;
}

export type SponsorTier = 'Title' | 'Co-Sponsor' | 'Partner' | 'Collaborator';

export interface SponsorItem {
  id: string;
  name: string;
  tier: SponsorTier;
  logo: string | null;
  website: string | null;
  description: string | null;
}

export interface DownloadItem {
  id: string;
  title: string;
  category: string;
  description: string | null;
  url: string | null;
  updatedAt: string | null;
}

export interface ContactsContent {
  facultyCoordinators: CoordinatorContact[];
  studentCoordinators: CoordinatorContact[];
  officialPhones: string[];
  officialEmail: string | null;
  address: string | null;
  mapsEmbedUrl: string | null;
  mapsLinkUrl: string | null;
  registrationQueryContact: CoordinatorContact | null;
}

export interface ContentBundle {
  site: SiteConfig;
  about: AboutContent;
  events: FestEvent[];
  schedule: ScheduleItem[];
  editions: LegacyEdition[];
  guidelines: GuidelinesContent;
  gallery: GalleryItem[];
  sponsors: SponsorItem[];
  downloads: DownloadItem[];
  contacts: ContactsContent;
}
