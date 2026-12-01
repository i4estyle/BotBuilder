import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const projectRoot = process.cwd();
const outputRoot = path.join(projectRoot, 'dist', 'spa');
const rawTemplate = await readFile(path.join(outputRoot, 'index.html'), 'utf8');

const config = JSON.parse(await readFile(path.join(projectRoot, 'seo-pages.json'), 'utf8'));
const branches = JSON.parse(
  await readFile(path.join(projectRoot, 'src', 'data', 'seo-branches.json'), 'utf8'),
);
const homeFaqs = JSON.parse(
  await readFile(path.join(projectRoot, 'src', 'data', 'seo-faq.json'), 'utf8'),
);
const articles = JSON.parse(
  await readFile(path.join(projectRoot, 'src', 'data', 'seo-articles.json'), 'utf8'),
);

const SITE_ORIGIN = config.siteOrigin;
const DEFAULT_IMAGE = new URL(config.defaultImage, SITE_ORIGIN).toString();
const ORG_ID = `${SITE_ORIGIN}/#organization`;
const BUILD_DATE = new Date().toISOString().slice(0, 10);

const Q_APP_PATTERN = /<div\s+id=(?:"q-app"|'q-app'|q-app)\s*><\/div>/i;
if (!Q_APP_PATTERN.test(rawTemplate)) {
  throw new Error('Could not locate Quasar #q-app root element in dist/spa/index.html');
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function safeJsonLd(data) {
  return JSON.stringify(data).replaceAll('<', '\\u003c');
}

function replaceMeta(html, attribute, key, value) {
  const pattern = new RegExp(
    `<meta(?=[^>]*\\b${attribute}=(?:"${key}"|'${key}'|${key})(?:\\s|>))[^>]*>`,
    'i',
  );
  const replacement = `<meta ${attribute}="${key}" content="${escapeHtml(value)}" />`;
  if (!pattern.test(html)) throw new Error(`Missing ${attribute} metadata: ${key}`);
  return html.replace(pattern, replacement);
}

function replaceCanonical(html, canonicalUrl) {
  const canonicalPattern =
    /<link(?=[^>]*\brel=(?:"canonical"|'canonical'|canonical)(?:\s|>))[^>]*>/i;
  if (!canonicalPattern.test(html)) throw new Error('Missing canonical link');
  return html.replace(
    canonicalPattern,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
  );
}

function buildBreadcrumbNode(items) {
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

function buildFaqNode(items) {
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

function buildBranchNode(branch) {
  const node = {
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

const COURSES_SUMMARY = [
  {
    age: 'อายุ 4–6 ปี',
    name: 'Starter Coders (รุ่นเยาว์) — พื้นฐานต่อหุ่นยนต์และตรรกะ Coding',
    description:
      'เรียนรู้พื้นฐานกลไกอย่างง่ายผ่าน LEGO Education (WeDo & Spike Essential) ฝึกการสังเกต มิติสัมพันธ์ และลำดับขั้นตอนการคิดแบบ Coding',
  },
  {
    age: 'อายุ 7–10 ปี',
    name: 'Explorer Bots (นักสำรวจ) — ต่อหุ่นยนต์และเขียนโค้ด Scratch',
    description:
      'สร้างและเขียนโปรแกรมควบคุมหุ่นยนต์ด้วย Scratch และ Block-based Coding เรียนรู้เซนเซอร์แสง สี เสียง และระยะทางผ่านภารกิจจริง',
  },
  {
    age: 'อายุ 11–16 ปี',
    name: 'Master Engineers (วิศวกรน้อย) — LEGO Spike Prime, Micro:bit & Python',
    description:
      'ออกแบบหุ่นยนต์ระดับสูงด้วย LEGO Spike Prime, Micro:bit และการเขียนโค้ดด้วยภาษา Python พร้อมเตรียมสู่สนามแข่งหุ่นยนต์ FLL และ WRO',
  },
];

function buildCoursesNode() {
  return {
    '@type': 'ItemList',
    name: 'หลักสูตรเรียนต่อหุ่นยนต์และเขียนโค้ดสำหรับเด็ก BotBuilder Thailand',
    itemListElement: COURSES_SUMMARY.map((course, index) => ({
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

function buildArticleNode(article) {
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

function wrapSemanticShell(bodyHtml) {
  return `<div class="bb-ssr-shell" style="font-family:Sarabun,sans-serif;color:#111827;background:#ffffff;max-width:1120px;margin:0 auto;padding:24px 20px;line-height:1.7">
<header style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;border-bottom:1px solid #e5e7eb;padding-bottom:14px;margin-bottom:24px">
  <a href="/" style="font-weight:800;font-size:20px;color:#006c0c;text-decoration:none">BotBuilder Thailand</a>
  <nav aria-label="Main navigation" style="display:flex;flex-wrap:wrap;gap:16px">
    <a href="/">หน้าหลัก</a>
    <a href="/courses">คอร์สเรียน</a>
    <a href="/promotions">โปรโมชั่น</a>
    <a href="/resources">คลังความรู้</a>
    <a href="/bangsaen">สาขาบางแสน</a>
    <a href="/sriracha">สาขาศรีราชา</a>
    <a href="/about-us">เกี่ยวกับเรา</a>
  </nav>
</header>
<main>${bodyHtml}</main>
<footer style="margin-top:40px;padding-top:20px;border-top:2px solid #006c0c;font-size:14px;color:#4b5563">
  <p><strong>BotBuilder Thailand</strong> — สถาบันต่อหุ่นยนต์และโรงเรียนสอนเขียนโค้ดสำหรับเด็ก สาขาบางแสนและสาขาศรีราชา จ.ชลบุรี</p>
  <p><a href="/courses">คอร์สเรียน</a> | <a href="/bangsaen">สาขาบางแสน</a> | <a href="/sriracha">สาขาศรีราชา</a> | <a href="/resources">คลังความรู้</a> | <a href="/about-us">เกี่ยวกับเรา</a> | <a href="/privacy-policy">นโยบายความเป็นส่วนตัว</a></p>
</footer>
</div>`;
}

function renderHomeBody() {
  const coursesHtml = COURSES_SUMMARY.map(
    (c) =>
      `<li><strong>${escapeHtml(c.name)}</strong> (${escapeHtml(c.age)}): ${escapeHtml(c.description)}</li>`,
  ).join('');
  const branchesHtml = branches
    .map(
      (b) =>
        `<article><h3><a href="${escapeHtml(b.path)}">${escapeHtml(b.name)}</a></h3><p>${escapeHtml(b.displayAddress)} • โทร. ${escapeHtml(b.phoneDisplay)} (${escapeHtml(b.contactName)})</p></article>`,
    )
    .join('');
  const faqHtml = homeFaqs
    .map(
      (f) => `<article><h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p></article>`,
    )
    .join('');
  const articlesHtml = articles
    .map(
      (a) =>
        `<li><a href="${escapeHtml(a.path)}">${escapeHtml(a.title)}</a> — ${escapeHtml(a.summary)}</li>`,
    )
    .join('');

  return wrapSemanticShell(`
<section>
  <h1>สถาบันต่อหุ่นยนต์และโรงเรียนสอนเขียนโค้ดสำหรับเด็ก • บางแสน &amp; ศรีราชา</h1>
  <p><strong>คิดเอง สร้างเอง เขียนเอง อธิบายได้</strong> — BotBuilder Thailand เปลี่ยนการเรียนหุ่นยนต์จากทำตามแบบ ให้เป็นพื้นที่ที่เด็กอายุ 3–16 ปีได้สร้าง ทดลอง แก้ปัญหา และเขียนโค้ดด้วยตัวเองผ่าน LEGO Education, Scratch, Micro:bit และ Python</p>
  <p><a href="https://line.me/R/ti/p/@botbuilderthailand">จองรอบทดลองเรียนฟรีทาง LINE @botbuilderthailand</a> | <a href="/courses">ดูหลักสูตรทั้งหมด</a></p>
</section>
<section>
  <h2>หลักสูตรเรียนต่อหุ่นยนต์และเขียนโค้ดตามช่วงวัย (3–16 ปี)</h2>
  <ul>${coursesHtml}</ul>
</section>
<section>
  <h2>สาขาของ BotBuilder Thailand จังหวัดชลบุรี</h2>
  ${branchesHtml}
</section>
<section>
  <h2>คำถามที่พบบ่อยก่อนเริ่มเรียน</h2>
  ${faqHtml}
</section>
<section>
  <h2>บทความแนะนำสำหรับผู้ปกครอง</h2>
  <ul>${articlesHtml}</ul>
</section>`);
}

function renderCoursesBody() {
  const itemsHtml = COURSES_SUMMARY.map(
    (c) =>
      `<article><h2>${escapeHtml(c.name)}</h2><p>${escapeHtml(c.age)}</p><p>${escapeHtml(c.description)}</p></article>`,
  ).join('');
  return wrapSemanticShell(`
<h1>หลักสูตรเรียนต่อหุ่นยนต์และเขียนโค้ดสำหรับเด็กแต่ละช่วงวัย (3–16 ปี)</h1>
<p>เลือกเส้นทางการเรียนรู้ต่อหุ่นยนต์ LEGO Education, Scratch, Micro:bit และ Python ที่เหมาะกับวัยและทักษะของบุตรหลาน พร้อมเตรียมความพร้อมสู่เวทีแข่งขัน FLL และ WRO</p>
${itemsHtml}
<p><a href="https://line.me/R/ti/p/@botbuilderthailand">จองรอบทดลองเรียนฟรีและให้ครูช่วยประเมินคอร์สที่เหมาะกับน้อง</a></p>`);
}

function renderPromotionsBody() {
  return wrapSemanticShell(`
<h1>โปรโมชั่นคอร์สเรียนต่อหุ่นยนต์และเขียนโค้ดเด็ก | BotBuilder Thailand</h1>
<p>รวมสิทธิพิเศษ แพ็กเกจชั่วโมงเรียน ค่ายปิดเทอม Holiday Camp คอร์ส Takeaway (Micro:bit / Python) และสิทธิ์ทดลองเรียนฟรีที่สาขาบางแสนและสาขาศรีราชา</p>
<ul>
  <li><strong>Promotion สำหรับสมาชิก BotBuilder:</strong> ซื้อชั่วโมงเรียน 30 ชม. แถมฟรีทันที 6 ชม. หรือรับส่วนลดค่าเรียน 10%</li>
  <li><strong>Happy Play Time:</strong> กิจกรรมต่อเลโก้และเขียนโปรแกรมควบคุมหุ่นยนต์สำหรับน้องๆ อายุ 4–12 ปี</li>
  <li><strong>Holiday Camp — Exploring Space with LEGO Robotics:</strong> ค่ายหุ่นยนต์ปิดเทอม 3 วันเต็ม</li>
  <li><strong>Takeaway Robot Course (Micro:bit &amp; Python):</strong> เรียนประกอบและเขียนโค้ดควบคุมหุ่นยนต์ พร้อมรับชุดหุ่นยนต์กลับบ้าน</li>
</ul>
<p><a href="https://line.me/R/ti/p/@botbuilderthailand">สอบถามโปรโมชั่นและจองรอบเรียนทาง LINE</a></p>`);
}

function renderResourcesBody() {
  const listHtml = articles
    .map(
      (a) =>
        `<article><h2><a href="${escapeHtml(a.path)}">${escapeHtml(a.title)}</a></h2><p>${escapeHtml(a.summary)}</p></article>`,
    )
    .join('');
  return wrapSemanticShell(`
<h1>บทความและคู่มือเรียนต่อหุ่นยนต์และเขียนโค้ดสำหรับเด็ก</h1>
<p>คลังความรู้สำหรับผู้ปกครอง วิธีเลือกโรงเรียนสอนต่อหุ่นยนต์และเขียนโค้ด คู่มือ LEGO Spike Prime, Scratch, Python และการเตรียมทีมแข่งหุ่นยนต์ FLL / WRO</p>
${listHtml}`);
}

function renderAboutBody() {
  const branchLinks = branches
    .map(
      (b) =>
        `<li><a href="${escapeHtml(b.path)}">${escapeHtml(b.name)}</a> — ${escapeHtml(b.displayAddress)}</li>`,
    )
    .join('');
  return wrapSemanticShell(`
<h1>เกี่ยวกับ BotBuilder Thailand — สถาบันสอนต่อหุ่นยนต์และเขียนโค้ดเด็ก ชลบุรี</h1>
<p>BotBuilder Thailand สร้างพื้นที่การเรียนรู้ด้านหุ่นยนต์และ Coding ที่เด็กๆ ได้ทดลอง สร้าง คิด วิเคราะห์ และอธิบายผลงานด้วยตัวเอง ผ่านกระบวนการ Build, Code, Solve และ Present</p>
<h2>พันธกิจของเรา</h2>
<p>พัฒนาทักษะแห่งอนาคตผ่านการเรียนรู้ด้านวิทยาศาสตร์ เทคโนโลยี วิศวกรรมศาสตร์ และคณิตศาสตร์ (STEM) อย่างสนุกสนานและเห็นผลจริง</p>
<h2>สาขาที่เปิดสอน</h2>
<ul>${branchLinks}</ul>`);
}

function renderPrivacyBody() {
  return wrapSemanticShell(`
<h1>นโยบายความเป็นส่วนตัว | BotBuilder Thailand</h1>
<p>BotBuilder Thailand ให้ความสำคัญกับการคุ้มครองข้อมูลส่วนบุคคลของผู้ใช้งานเว็บไซต์ ผู้ปกครอง และนักเรียนตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล (PDPA)</p>`);
}

function renderBranchBody(branch) {
  const landmarksHtml = branch.nearbyLandmarks.map((l) => `<li>${escapeHtml(l)}</li>`).join('');
  const highlightsHtml = branch.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('');
  const hoursHtml = branch.hours
    .map((h) => `<li>${escapeHtml(h.days)}: ${escapeHtml(h.time)}</li>`)
    .join('');
  const faqHtml = branch.faqs
    .map(
      (f) => `<article><h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p></article>`,
    )
    .join('');

  return wrapSemanticShell(`
<h1>${escapeHtml(branch.h1)}</h1>
<p>${escapeHtml(branch.intro)}</p>
<h2>ที่อยู่และเวลาเปิดทำการ${escapeHtml(branch.shortName)}</h2>
<p>${escapeHtml(branch.displayAddress)} • โทร. <a href="tel:${escapeHtml(branch.phoneDisplay.replaceAll('-', ''))}">${escapeHtml(branch.phoneDisplay)}</a> (${escapeHtml(branch.contactName)})</p>
<ul>${landmarksHtml}</ul>
<ul>${hoursHtml}</ul>
<h2>จุดเด่นการเรียนที่${escapeHtml(branch.shortName)}</h2>
<ul>${highlightsHtml}</ul>
<h2>คำถามที่พบบ่อยเกี่ยวกับ${escapeHtml(branch.shortName)}</h2>
${faqHtml}
<p><a href="${escapeHtml(branch.lineUrl)}">จองทดลองเรียนฟรี (${escapeHtml(branch.shortName)})</a> | <a href="/courses">ดูหลักสูตรทั้งหมด</a></p>`);
}

function renderArticleBody(article) {
  const sectionsHtml = article.sections
    .map((section) => {
      const paragraphs = section.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('');
      const bullets = section.bullets?.length
        ? `<ul>${section.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`
        : '';
      return `<section><h2>${escapeHtml(section.heading)}</h2>${paragraphs}${bullets}</section>`;
    })
    .join('');

  return wrapSemanticShell(`
<nav aria-label="Breadcrumb"><a href="/">หน้าหลัก</a> / <a href="/resources">คลังความรู้</a> / ${escapeHtml(article.category)}</nav>
<article>
  <h1>${escapeHtml(article.title)}</h1>
  <p>${escapeHtml(article.summary)}</p>
  ${sectionsHtml}
  <aside>
    <h2>${escapeHtml(article.ctaHeading)}</h2>
    <p>${escapeHtml(article.ctaText)}</p>
    <p><a href="https://line.me/R/ti/p/@botbuilderthailand">จองทดลองเรียนฟรีทาง LINE</a> | <a href="/courses">ดูหลักสูตรทั้งหมด</a> | <a href="/bangsaen">สาขาบางแสน</a> | <a href="/sriracha">สาขาศรีราชา</a></p>
  </aside>
</article>`);
}

function renderHtmlDocument({ path: routePath, title, description, ogType, jsonLd, bodyHtml }) {
  const canonical = new URL(routePath, SITE_ORIGIN).toString();
  let html = rawTemplate.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(title)}</title>`,
  );

  html = replaceMeta(html, 'name', 'description', description);
  html = replaceMeta(html, 'property', 'og:type', ogType || 'website');
  html = replaceMeta(html, 'property', 'og:title', title);
  html = replaceMeta(html, 'property', 'og:description', description);
  html = replaceMeta(html, 'property', 'og:url', canonical);
  html = replaceMeta(html, 'name', 'twitter:title', title);
  html = replaceMeta(html, 'name', 'twitter:description', description);
  html = replaceCanonical(html, canonical);

  if (jsonLd) {
    const schemaScript = `<script type="application/ld+json" data-seo-schema="page">${safeJsonLd(jsonLd)}</script>`;
    html = html.replace(/<\/head>/i, `${schemaScript}</head>`);
  }

  return html.replace(
    Q_APP_PATTERN,
    `<div id="q-app"><div aria-hidden="true" style="position:fixed;inset:0;background:#f7f8f7"></div><noscript>${bodyHtml}</noscript></div>`,
  );
}

// 1. Write clean SPA fallback shell for /admin/* and 404 routes so they never flash homepage HTML or get indexed.
let appShellHtml = replaceMeta(rawTemplate, 'name', 'robots', 'noindex, nofollow, noarchive');
appShellHtml = appShellHtml.replace(
  /<link(?=[^>]*\brel=(?:"canonical"|'canonical'|canonical)(?:\s|>))[^>]*>/i,
  '',
);
await writeFile(path.join(outputRoot, 'app-shell.html'), appShellHtml, 'utf8');

// 2. Collect all public pages to prerender + include in sitemap.xml.
const staticBodyMap = {
  '/': {
    bodyHtml: renderHomeBody(),
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [buildFaqNode(homeFaqs), ...branches.map(buildBranchNode)],
    },
    lastmod: BUILD_DATE,
  },
  '/courses': {
    bodyHtml: renderCoursesBody(),
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        buildBreadcrumbNode([
          { name: 'หน้าหลัก', path: '/' },
          { name: 'คอร์สเรียนต่อหุ่นยนต์และเขียนโค้ด', path: '/courses' },
        ]),
        buildCoursesNode(),
      ],
    },
    lastmod: BUILD_DATE,
  },
  '/promotions': {
    bodyHtml: renderPromotionsBody(),
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        buildBreadcrumbNode([
          { name: 'หน้าหลัก', path: '/' },
          { name: 'โปรโมชั่น', path: '/promotions' },
        ]),
      ],
    },
    lastmod: BUILD_DATE,
  },
  '/resources': {
    bodyHtml: renderResourcesBody(),
    jsonLd: {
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
    },
    lastmod: BUILD_DATE,
  },
  '/about-us': {
    bodyHtml: renderAboutBody(),
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        buildBreadcrumbNode([
          { name: 'หน้าหลัก', path: '/' },
          { name: 'เกี่ยวกับเรา', path: '/about-us' },
        ]),
        ...branches.map(buildBranchNode),
      ],
    },
    lastmod: BUILD_DATE,
  },
  '/privacy-policy': {
    bodyHtml: renderPrivacyBody(),
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        buildBreadcrumbNode([
          { name: 'หน้าหลัก', path: '/' },
          { name: 'นโยบายความเป็นส่วนตัว', path: '/privacy-policy' },
        ]),
      ],
    },
    lastmod: BUILD_DATE,
  },
};

const pagesToRender = [
  ...config.pages.map((page) => {
    const extra = staticBodyMap[page.path];
    if (!extra) throw new Error(`Missing prerender template for page: ${page.path}`);
    return {
      path: page.path,
      title: page.title,
      description: page.description,
      ogType: 'website',
      jsonLd: extra.jsonLd,
      bodyHtml: extra.bodyHtml,
      lastmod: extra.lastmod,
    };
  }),
  ...branches.map((branch) => ({
    path: branch.path,
    title: branch.seoTitle,
    description: branch.seoDescription,
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        buildBreadcrumbNode([
          { name: 'หน้าหลัก', path: '/' },
          { name: branch.shortName, path: branch.path },
        ]),
        buildBranchNode(branch),
        buildFaqNode(branch.faqs),
      ],
    },
    bodyHtml: renderBranchBody(branch),
    lastmod: BUILD_DATE,
  })),
  ...articles.map((article) => ({
    path: article.path,
    title: article.seoTitle,
    description: article.description,
    ogType: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        buildBreadcrumbNode([
          { name: 'หน้าหลัก', path: '/' },
          { name: 'คลังความรู้', path: '/resources' },
          { name: article.title, path: article.path },
        ]),
        buildArticleNode(article),
      ],
    },
    bodyHtml: renderArticleBody(article),
    lastmod: article.updatedAt || BUILD_DATE,
  })),
];

for (const page of pagesToRender) {
  const html = renderHtmlDocument(page);
  if (page.path === '/') {
    await writeFile(path.join(outputRoot, 'index.html'), html, 'utf8');
  } else {
    const directory = path.join(outputRoot, ...page.path.slice(1).split('/'));
    await mkdir(directory, { recursive: true });
    await writeFile(path.join(directory, 'index.html'), html, 'utf8');
  }
}

// 3. Auto-generate sitemap.xml in both dist/spa and public/.
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pagesToRender
  .map(
    (page) => `  <url>
    <loc>${escapeHtml(new URL(page.path, SITE_ORIGIN).toString())}</loc>
    <lastmod>${escapeHtml(page.lastmod)}</lastmod>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

await writeFile(path.join(outputRoot, 'sitemap.xml'), sitemapXml, 'utf8');
await writeFile(path.join(projectRoot, 'public', 'sitemap.xml'), sitemapXml, 'utf8');

console.log(
  `Generated ${pagesToRender.length} prerendered SEO pages, app-shell.html, and sitemap.xml.`,
);
