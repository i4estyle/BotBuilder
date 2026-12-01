import seoConfig from '../../seo-pages.json';
import branchesData from '@/data/seo-branches.json';
import faqData from '@/data/seo-faq.json';
import articlesData from '@/data/seo-articles.json';
import type { SeoArticle, SeoBranch, SeoFaqItem } from '@/data/seo-types';

const SITE_ORIGIN = seoConfig.siteOrigin;
const DEFAULT_IMAGE = new URL(seoConfig.defaultImage, SITE_ORIGIN).toString();
const ORG_ID = `${SITE_ORIGIN}/#organization`;

const branches: SeoBranch[] = branchesData as SeoBranch[];
const homeFaqs: SeoFaqItem[] = faqData;
const articles: SeoArticle[] = articlesData;

type JsonLdNode = Record<string, unknown>;

interface BreadcrumbItem {
  name: string;
  path: string;
}

function buildBreadcrumbNode(items: BreadcrumbItem[]): JsonLdNode {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: new URL(item.path, SITE_ORIGIN).toString(),
    })),
  };
}

function buildFaqNode(items: SeoFaqItem[]): JsonLdNode {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

function buildBranchNode(branch: SeoBranch): JsonLdNode {
  const node: JsonLdNode = {
    '@type': ['EducationalOrganization', 'LocalBusiness'],
    '@id': `${SITE_ORIGIN}${branch.path}#branch`,
    name: branch.name,
    url: `${SITE_ORIGIN}${branch.path}`,
    description: branch.seoDescription,
    image: DEFAULT_IMAGE,
    telephone: branch.phoneE164,
    parentOrganization: { '@id': ORG_ID },
    address: {
      '@type': 'PostalAddress',
      streetAddress: branch.streetAddress,
      addressLocality: branch.locality,
      addressRegion: branch.region,
      postalCode: branch.postalCode,
      addressCountry: 'TH',
    },
    openingHoursSpecification: branch.hours.map((hour) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: hour.schemaDays,
      opens: hour.opens,
      closes: hour.closes,
    })),
  };

  if (branch.geo) {
    node.geo = {
      '@type': 'GeoCoordinates',
      latitude: branch.geo.latitude,
      longitude: branch.geo.longitude,
    };
  }

  return node;
}

function buildCoursesNode(): JsonLdNode {
  const courses = [
    {
      name: 'Starter Coders (อายุ 4–6 ปี) — พื้นฐานต่อหุ่นยนต์และตรรกะ Coding',
      description:
        'เรียนรู้พื้นฐานกลไกอย่างง่ายผ่าน LEGO Education (WeDo & Spike Essential) ฝึกการสังเกต มิติสัมพันธ์ และลำดับขั้นตอนการคิดแบบ Coding',
    },
    {
      name: 'Explorer Bots (อายุ 7–10 ปี) — ต่อหุ่นยนต์และเขียนโค้ด Scratch',
      description:
        'สร้างและเขียนโปรแกรมควบคุมหุ่นยนต์ด้วย Scratch และ Block-based Coding เรียนรู้เซนเซอร์แสง สี เสียง และระยะทางผ่านภารกิจจริง',
    },
    {
      name: 'Master Engineers (อายุ 11–16 ปี) — LEGO Spike Prime, Micro:bit & Python',
      description:
        'ออกแบบหุ่นยนต์ระดับสูงด้วย LEGO Spike Prime, Micro:bit และการเขียนโค้ดด้วยภาษา Python พร้อมเตรียมสู่สนามแข่งหุ่นยนต์ FLL และ WRO',
    },
  ];

  return {
    '@type': 'ItemList',
    name: 'หลักสูตรเรียนต่อหุ่นยนต์และเขียนโค้ดสำหรับเด็ก BotBuilder Thailand',
    itemListElement: courses.map((course, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Course',
        name: course.name,
        description: course.description,
        provider: { '@id': ORG_ID },
        inLanguage: 'th',
        url: `${SITE_ORIGIN}/courses`,
      },
    })),
  };
}

function buildArticleNode(article: SeoArticle): JsonLdNode {
  const articleUrl = `${SITE_ORIGIN}${article.path}`;
  return {
    '@type': 'Article',
    '@id': `${articleUrl}#article`,
    headline: article.title,
    description: article.description,
    image: DEFAULT_IMAGE,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: 'th-TH',
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
    keywords: article.keywords.join(', '),
  };
}

export function buildPageJsonLd(path: string): JsonLdNode | null {
  const normalizedPath = path.length > 1 ? path.replace(/\/+$/, '') : '/';

  if (normalizedPath === '/') {
    return {
      '@context': 'https://schema.org',
      '@graph': [buildFaqNode(homeFaqs), ...branches.map(buildBranchNode)],
    };
  }

  if (normalizedPath === '/courses') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        buildBreadcrumbNode([
          { name: 'หน้าหลัก', path: '/' },
          { name: 'คอร์สเรียนต่อหุ่นยนต์และเขียนโค้ด', path: '/courses' },
        ]),
        buildCoursesNode(),
      ],
    };
  }

  if (normalizedPath === '/promotions') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        buildBreadcrumbNode([
          { name: 'หน้าหลัก', path: '/' },
          { name: 'โปรโมชั่น', path: '/promotions' },
        ]),
      ],
    };
  }

  if (normalizedPath === '/about-us') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        buildBreadcrumbNode([
          { name: 'หน้าหลัก', path: '/' },
          { name: 'เกี่ยวกับเรา', path: '/about-us' },
        ]),
        ...branches.map(buildBranchNode),
      ],
    };
  }

  if (normalizedPath === '/privacy-policy') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        buildBreadcrumbNode([
          { name: 'หน้าหลัก', path: '/' },
          { name: 'นโยบายความเป็นส่วนตัว', path: '/privacy-policy' },
        ]),
      ],
    };
  }

  if (normalizedPath === '/resources') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        buildBreadcrumbNode([
          { name: 'หน้าหลัก', path: '/' },
          { name: 'คลังความรู้', path: '/resources' },
        ]),
        {
          '@type': 'ItemList',
          name: 'บทความและคู่มือเรียนต่อหุ่นยนต์และเขียนโค้ดสำหรับเด็ก',
          itemListElement: articles.map((article, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: article.title,
            url: `${SITE_ORIGIN}${article.path}`,
          })),
        },
      ],
    };
  }

  const branch = branches.find((item) => item.path === normalizedPath);
  if (branch) {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        buildBreadcrumbNode([
          { name: 'หน้าหลัก', path: '/' },
          { name: branch.shortName, path: branch.path },
        ]),
        buildBranchNode(branch),
        buildFaqNode(branch.faqs),
      ],
    };
  }

  if (normalizedPath.startsWith('/resources/')) {
    const slug = normalizedPath.slice('/resources/'.length);
    const article = articles.find((item) => item.slug === slug);
    if (article) {
      return {
        '@context': 'https://schema.org',
        '@graph': [
          buildBreadcrumbNode([
            { name: 'หน้าหลัก', path: '/' },
            { name: 'คลังความรู้', path: '/resources' },
            { name: article.title, path: article.path },
          ]),
          buildArticleNode(article),
        ],
      };
    }
  }

  return null;
}
