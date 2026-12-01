<template>
  <q-page class="landing-page resource-detail-page">
    <main>
      <SiteHeader />

      <template v-if="article">
        <section class="article-hero">
          <div class="article-container">
            <nav class="article-breadcrumb" aria-label="Breadcrumb">
              <RouterLink to="/">หน้าหลัก</RouterLink>
              <span aria-hidden="true">/</span>
              <RouterLink to="/resources">คลังความรู้</RouterLink>
              <span aria-hidden="true">/</span>
              <span>{{ article.category }}</span>
            </nav>
            <p class="article-hero__meta">
              {{ article.category }} • อ่านประมาณ {{ article.readingMinutes }} นาที • อัปเดต
              {{ article.updatedAt }}
            </p>
            <h1>{{ article.title }}</h1>
            <p class="article-hero__summary">{{ article.summary }}</p>
          </div>
        </section>

        <article class="section article-body">
          <div class="article-container">
            <section
              v-for="section in article.sections"
              :key="section.heading"
              class="article-section"
            >
              <h2>{{ section.heading }}</h2>
              <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
              <ul v-if="section.bullets?.length" class="article-bullets">
                <li v-for="bullet in section.bullets" :key="bullet">{{ bullet }}</li>
              </ul>
            </section>

            <aside class="article-cta">
              <h2>{{ article.ctaHeading }}</h2>
              <p>{{ article.ctaText }}</p>
              <div class="article-cta__actions">
                <AppButton href="https://line.me/R/ti/p/@botbuilderthailand" variant="green">
                  จองทดลองเรียนฟรีทาง LINE
                </AppButton>
                <RouterLink to="/courses" class="article-cta__link">ดูหลักสูตรทั้งหมด →</RouterLink>
                <RouterLink to="/bangsaen" class="article-cta__link">สาขาบางแสน</RouterLink>
                <RouterLink to="/sriracha" class="article-cta__link">สาขาศรีราชา</RouterLink>
              </div>
            </aside>
          </div>
        </article>

        <section class="section section--muted article-related">
          <div class="article-container">
            <h2>บทความอื่นที่น่าสนใจสำหรับผู้ปกครอง</h2>
            <div class="article-related__grid">
              <RouterLink
                v-for="related in relatedArticles"
                :key="related.slug"
                :to="related.path"
                class="article-related__card"
              >
                <span class="article-related__category">{{ related.category }}</span>
                <h3>{{ related.title }}</h3>
                <p>{{ related.summary }}</p>
              </RouterLink>
            </div>
          </div>
        </section>
      </template>

      <section v-else class="section article-not-found">
        <div class="article-container">
          <h1>ไม่พบบทความที่คุณกำลังค้นหา</h1>
          <p>บทความนี้อาจถูกย้ายหรือเปลี่ยนที่อยู่แล้ว</p>
          <RouterLink to="/resources" class="article-cta__link"
            >กลับไปหน้าคลังความรู้ทั้งหมด →</RouterLink
          >
        </div>
      </section>

      <SiteFooter />
    </main>
  </q-page>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import AppButton from '@/components/landing/AppButton.vue';
import SiteFooter from '@/components/landing/SiteFooter.vue';
import SiteHeader from '@/components/landing/SiteHeader.vue';
import articlesData from '@/data/seo-articles.json';
import type { SeoArticle } from '@/data/seo-types';

const route = useRoute();
const articles: SeoArticle[] = articlesData;

const article = computed<SeoArticle | undefined>(() => {
  const slug = typeof route.params.slug === 'string' ? route.params.slug : '';
  return articles.find((item) => item.slug === slug);
});

const relatedArticles = computed<SeoArticle[]>(() =>
  articles.filter((item) => item.slug !== article.value?.slug).slice(0, 3),
);
</script>

<style scoped lang="scss">
.article-container {
  max-width: 860px;
  margin: 0 auto;
}

.article-hero {
  background: linear-gradient(135deg, #f8faf9 0%, #eef5f0 100%);
  padding: 56px 24px 44px;
  border-bottom: 1px solid #e5e7eb;

  h1 {
    margin: 12px 0 16px;
    color: #111827;
    font-size: clamp(26px, 4vw, 40px);
    font-weight: 800;
    line-height: 1.3;
  }
}

.article-breadcrumb {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 14px;
  color: #6b7280;

  a {
    color: var(--green);
    text-decoration: none;
    font-weight: 600;

    &:hover {
      text-decoration: underline;
    }
  }
}

.article-hero__meta {
  margin: 16px 0 0;
  color: var(--green);
  font-size: 14px;
  font-weight: 700;
}

.article-hero__summary {
  margin: 0;
  color: #4b5563;
  font-size: 18px;
  line-height: 1.7;
}

.article-section {
  margin-bottom: 36px;

  h2 {
    margin: 0 0 12px;
    color: var(--green);
    font-size: clamp(20px, 2.6vw, 26px);
    font-weight: 800;
    line-height: 1.35;
  }

  p {
    margin: 0 0 14px;
    color: #374151;
    font-size: 17px;
    line-height: 1.85;
  }
}

.article-bullets {
  margin: 8px 0 16px;
  padding-left: 22px;
  color: #374151;
  font-size: 16px;
  line-height: 1.85;

  li {
    margin-bottom: 8px;
  }
}

.article-cta {
  margin-top: 40px;
  padding: 28px;
  border-radius: 16px;
  background: #f3f7f4;
  border: 1px solid #d1e4d6;

  h2 {
    margin: 0 0 8px;
    color: #111827;
    font-size: 22px;
    font-weight: 800;
  }

  p {
    margin: 0 0 20px;
    color: #4b5563;
    line-height: 1.7;
  }
}

.article-cta__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
}

.article-cta__link {
  color: var(--red);
  font-weight: 700;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
}

.article-related h2 {
  margin: 0 0 24px;
  color: #111827;
  font-size: 24px;
  font-weight: 800;
}

.article-related__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.article-related__card {
  display: flex;
  flex-direction: column;
  padding: 20px;
  border-radius: 12px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  text-decoration: none;
  color: inherit;
  transition:
    transform 180ms ease,
    box-shadow 180ms ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  }

  h3 {
    margin: 8px 0 10px;
    color: var(--red);
    font-size: 17px;
    font-weight: 700;
    line-height: 1.45;
  }

  p {
    margin: 0;
    color: #4b5563;
    font-size: 14px;
    line-height: 1.65;
  }
}

.article-related__category {
  color: var(--green);
  font-size: 12px;
  font-weight: 700;
}

.article-not-found {
  text-align: center;
  padding: 72px 24px;
}

@media (max-width: 900px) {
  .article-related__grid {
    grid-template-columns: 1fr;
  }
}
</style>
