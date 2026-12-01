import { defineBoot } from '#q-app';
import type { RouteLocationNormalizedLoaded } from 'vue-router';
import seoConfig from '../../seo-pages.json';
import articlesData from '@/data/seo-articles.json';
import type { SeoArticle } from '@/data/seo-types';
import { buildPageJsonLd } from '@/utils/seo-schema';

const SITE_ORIGIN = seoConfig.siteOrigin;
const DEFAULT_IMAGE = new URL(seoConfig.defaultImage, SITE_ORIGIN).toString();
const INDEX_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
const NOINDEX_ROBOTS = 'noindex, nofollow, noarchive';
const articles: SeoArticle[] = articlesData;

const LEGACY_PUBLIC_PATHS = new Set([
  '/home',
  '/courses',
  '/promotions',
  '/resources',
  '/about-us',
  '/bangsaen',
  '/sriracha',
]);

function upsertMeta(attribute: 'name' | 'property', key: string, content: string): void {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

function upsertCanonical(url: string): void {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!element) {
    element = document.createElement('link');
    element.rel = 'canonical';
    document.head.appendChild(element);
  }
  element.href = url;
}

function upsertPageJsonLd(schema: Record<string, unknown> | null): void {
  const existing = document.head.querySelector<HTMLScriptElement>(
    'script[type="application/ld+json"][data-seo-schema="page"]',
  );
  if (!schema) {
    existing?.remove();
    return;
  }
  const script = existing ?? document.createElement('script');
  script.type = 'application/ld+json';
  script.setAttribute('data-seo-schema', 'page');
  script.textContent = JSON.stringify(schema);
  if (!existing) {
    document.head.appendChild(script);
  }
}

function resolveRouteSeo(route: RouteLocationNormalizedLoaded): {
  title: string;
  description: string;
  canonicalPath?: string;
  robots: string;
  image: string;
  lang: 'th' | 'en';
  ogType: 'website' | 'article';
} | null {
  if (route.name === 'resource-detail') {
    const slug = typeof route.params.slug === 'string' ? route.params.slug : '';
    const article = articles.find((item) => item.slug === slug);
    if (!article) {
      return {
        title: 'ไม่พบบทความที่ต้องการ | BotBuilder Thailand',
        description: 'ไม่พบบทความที่คุณกำลังค้นหาในคลังความรู้ BotBuilder Thailand',
        robots: NOINDEX_ROBOTS,
        image: DEFAULT_IMAGE,
        lang: 'th',
        ogType: 'website',
      };
    }
    return {
      title: article.seoTitle,
      description: article.description,
      canonicalPath: article.path,
      robots: INDEX_ROBOTS,
      image: DEFAULT_IMAGE,
      lang: 'th',
      ogType: 'article',
    };
  }

  const seo = route.meta.seo;
  if (!seo) return null;

  return {
    title: seo.title,
    description: seo.description,
    ...(seo.canonicalPath ? { canonicalPath: seo.canonicalPath } : {}),
    robots: seo.robots || INDEX_ROBOTS,
    image: seo.image || DEFAULT_IMAGE,
    lang: seo.lang || 'th',
    ogType: seo.ogType || 'website',
  };
}

function applySeo(route: RouteLocationNormalizedLoaded): void {
  const seo = resolveRouteSeo(route);
  if (!seo) return;

  const canonicalUrl = seo.canonicalPath
    ? new URL(seo.canonicalPath, SITE_ORIGIN).toString()
    : undefined;

  document.title = seo.title;
  document.documentElement.lang = seo.lang;

  upsertMeta('name', 'description', seo.description);
  upsertMeta('name', 'robots', seo.robots);
  upsertMeta('property', 'og:type', seo.ogType);
  upsertMeta('property', 'og:title', seo.title);
  upsertMeta('property', 'og:description', seo.description);
  upsertMeta('property', 'og:image', seo.image);
  upsertMeta('name', 'twitter:title', seo.title);
  upsertMeta('name', 'twitter:description', seo.description);
  upsertMeta('name', 'twitter:image', seo.image);

  if (canonicalUrl && seo.canonicalPath) {
    upsertCanonical(canonicalUrl);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertPageJsonLd(buildPageJsonLd(seo.canonicalPath));
  } else {
    document.head.querySelector('link[rel="canonical"]')?.remove();
    document.head.querySelector('meta[property="og:url"]')?.remove();
    upsertPageJsonLd(null);
  }
}

export default defineBoot(async ({ router }) => {
  if (typeof window === 'undefined') return;

  // Preserve old shared links such as /#/courses after moving to History API URLs.
  const legacyPath = window.location.hash.startsWith('#/') ? window.location.hash.slice(1) : '';
  if (LEGACY_PUBLIC_PATHS.has(legacyPath)) {
    await router.replace(legacyPath === '/home' ? '/' : legacyPath);
  }

  applySeo(router.currentRoute.value);
  router.afterEach((to) => applySeo(to));
});
