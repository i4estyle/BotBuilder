<template>
  <q-page class="landing-page branch-landing-page">
    <main>
      <SiteHeader />

      <PageHero :eyebrow="branch.eyebrow" :title="branch.h1">
        <p>{{ branch.intro }}</p>
      </PageHero>

      <section class="section branch-landing__overview">
        <div class="branch-landing__grid">
          <div class="branch-landing__info">
            <h2>ข้อมูล{{ branch.shortName }}และการเดินทาง</h2>
            <p class="branch-landing__address">{{ branch.displayAddress }}</p>

            <ul class="branch-landing__list">
              <li v-for="landmark in branch.nearbyLandmarks" :key="landmark">{{ landmark }}</li>
            </ul>

            <h3>เวลาเปิดทำการ</h3>
            <dl class="branch-landing__hours">
              <div v-for="hour in branch.hours" :key="hour.days">
                <dt>{{ hour.days }}</dt>
                <dd>{{ hour.time }}</dd>
              </div>
            </dl>

            <div class="branch-landing__actions">
              <AppButton :href="branch.lineUrl" variant="green">
                จองทดลองเรียนฟรี ({{ branch.shortName }})
              </AppButton>
              <AppButton
                :href="`tel:${branch.phoneDisplay.replace(/-/g, '')}`"
                target="_self"
                variant="outline"
              >
                โทร. {{ branch.phoneDisplay }} ({{ branch.contactName }})
              </AppButton>
            </div>
          </div>

          <div class="branch-landing__map">
            <iframe
              :src="branch.mapEmbedUrl"
              :title="`แผนที่ ${branch.name}`"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              allowfullscreen
            />
          </div>
        </div>
      </section>

      <section class="section section--muted branch-landing__highlights">
        <div class="branch-landing__container">
          <h2>จุดเด่นการเรียนต่อหุ่นยนต์และเขียนโค้ดที่{{ branch.shortName }}</h2>
          <ul class="branch-landing__cards">
            <li
              v-for="highlight in branch.highlights"
              :key="highlight"
              class="branch-landing__card"
            >
              <q-icon name="check_circle" />
              <span>{{ highlight }}</span>
            </li>
          </ul>
          <div class="branch-landing__links">
            <RouterLink to="/courses" class="branch-landing__nav-link">
              ดูหลักสูตรเรียนต่อหุ่นยนต์และเขียนโค้ดทั้งหมด →
            </RouterLink>
            <RouterLink :to="otherBranch.path" class="branch-landing__nav-link">
              ดูข้อมูล{{ otherBranch.shortName }} →
            </RouterLink>
          </div>
        </div>
      </section>

      <section class="section branch-landing__faq">
        <div class="branch-landing__container">
          <h2>คำถามที่พบบ่อยเกี่ยวกับ{{ branch.shortName }}</h2>
          <div class="branch-landing__faq-list">
            <article
              v-for="faq in branch.faqs"
              :key="faq.question"
              class="branch-landing__faq-item"
            >
              <h3>{{ faq.question }}</h3>
              <p>{{ faq.answer }}</p>
            </article>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  </q-page>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import AppButton from '@/components/landing/AppButton.vue';
import PageHero from '@/components/landing/PageHero.vue';
import SiteFooter from '@/components/landing/SiteFooter.vue';
import SiteHeader from '@/components/landing/SiteHeader.vue';
import branchesData from '@/data/seo-branches.json';
import type { SeoBranch } from '@/data/seo-types';

const props = defineProps<{
  branchSlug: 'bangsaen' | 'sriracha';
}>();

const branches: SeoBranch[] = branchesData as SeoBranch[];
const defaultBranch = branches[0]!;

const branch = computed<SeoBranch>(
  () => branches.find((item) => item.slug === props.branchSlug) ?? defaultBranch,
);

const otherBranch = computed<SeoBranch>(
  () => branches.find((item) => item.slug !== branch.value.slug) ?? defaultBranch,
);
</script>

<style scoped lang="scss">
.branch-landing__grid,
.branch-landing__container {
  max-width: 1152px;
  margin: 0 auto;
}

.branch-landing__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: 36px;
  align-items: start;
}

.branch-landing__info h2,
.branch-landing__container h2 {
  margin: 0 0 16px;
  color: var(--green);
  font-size: clamp(24px, 3vw, 32px);
  font-weight: 800;
  line-height: 1.3;
}

.branch-landing__info h3 {
  margin: 24px 0 10px;
  color: #1f2937;
  font-size: 18px;
  font-weight: 700;
}

.branch-landing__address {
  margin: 0 0 16px;
  color: #111827;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.6;
}

.branch-landing__list {
  margin: 0;
  padding-left: 20px;
  color: #4b5563;
  line-height: 1.8;
}

.branch-landing__hours {
  margin: 0 0 24px;
  display: grid;
  gap: 8px;

  > div {
    display: flex;
    gap: 12px;
    color: #374151;
  }

  dt {
    min-width: 130px;
    font-weight: 700;
  }

  dd {
    margin: 0;
  }
}

.branch-landing__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.branch-landing__map {
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);

  iframe {
    display: block;
    width: 100%;
    height: 380px;
    border: 0;
  }
}

.branch-landing__cards {
  list-style: none;
  margin: 24px 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.branch-landing__card {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 20px;
  border-radius: 12px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  line-height: 1.6;
  color: #1f2937;

  .q-icon {
    color: var(--green);
    font-size: 22px;
    margin-top: 2px;
    flex-shrink: 0;
  }
}

.branch-landing__links {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 20px;
}

.branch-landing__nav-link {
  color: var(--red);
  font-weight: 700;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
}

.branch-landing__faq-list {
  display: grid;
  gap: 16px;
}

.branch-landing__faq-item {
  padding: 20px 24px;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  background: #ffffff;

  h3 {
    margin: 0 0 8px;
    color: #111827;
    font-size: 18px;
    font-weight: 700;
  }

  p {
    margin: 0;
    color: #4b5563;
    line-height: 1.7;
  }
}

@media (max-width: 900px) {
  .branch-landing__grid,
  .branch-landing__cards {
    grid-template-columns: 1fr;
  }

  .branch-landing__map iframe {
    height: 300px;
  }
}
</style>
