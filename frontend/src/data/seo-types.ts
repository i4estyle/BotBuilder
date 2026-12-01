export interface SeoPageEntry {
  path: string;
  title: string;
  description: string;
  keywords?: string[];
}

export interface SeoPagesConfig {
  siteOrigin: string;
  defaultImage: string;
  pages: SeoPageEntry[];
}

export interface SeoFaqItem {
  question: string;
  answer: string;
}

export interface SeoBranchHours {
  days: string;
  time: string;
  schemaDays: string[];
  opens: string;
  closes: string;
}

export interface SeoBranchGeo {
  latitude: number;
  longitude: number;
}

export interface SeoBranch {
  slug: 'bangsaen' | 'sriracha';
  path: string;
  name: string;
  shortName: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  eyebrow: string;
  intro: string;
  streetAddress: string;
  locality: string;
  region: string;
  postalCode: string;
  displayAddress: string;
  geo?: SeoBranchGeo;
  nearbyLandmarks: string[];
  phoneDisplay: string;
  phoneE164: string;
  contactName: string;
  lineUrl: string;
  mapEmbedUrl: string;
  hours: SeoBranchHours[];
  highlights: string[];
  faqs: SeoFaqItem[];
}

export interface SeoArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface SeoArticle {
  slug: string;
  path: string;
  icon: string;
  category: string;
  title: string;
  seoTitle: string;
  description: string;
  summary: string;
  publishedAt: string;
  updatedAt: string;
  readingMinutes: number;
  keywords: string[];
  sections: SeoArticleSection[];
  ctaHeading: string;
  ctaText: string;
}
