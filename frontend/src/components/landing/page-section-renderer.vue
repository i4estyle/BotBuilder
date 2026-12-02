<template>
  <template v-for="item in visibleNavSections" :key="item.id">
    <SiteHeader
      v-if="item.id === 'header'"
      :editable="editable"
      :is-active="activeSectionId === 'header'"
      @select="$emit('select', $event)"
    />

    <HomeHeroSection
      v-else-if="item.id === 'hero'"
      :editable="editable"
      :is-active="activeSectionId === 'hero'"
      @select="$emit('select', $event)"
    />

    <HomeActivityFormatsSection
      v-else-if="item.id === 'activityFormats'"
      :editable="editable"
      :is-active="activeSectionId === 'activityFormats'"
      @select="$emit('select', $event)"
    />

    <HomeCourseMatcherSection
      v-else-if="item.id === 'courseMatcher'"
      :editable="editable"
      :is-active="activeSectionId === 'courseMatcher'"
      @select="$emit('select', $event)"
      @request-assessment="$emit('request-assessment')"
    />

    <HomeLearningMethodSection
      v-else-if="item.id === 'learningMethod'"
      :editable="editable"
      :is-active="activeSectionId === 'learningMethod'"
      @select="$emit('select', $event)"
    />

    <HomeStudentProjectsSection
      v-else-if="item.id === 'studentProjects'"
      :editable="editable"
      :is-active="activeSectionId === 'studentProjects'"
      @select="$emit('select', $event)"
    />

    <HomeParentProofSection
      v-else-if="item.id === 'parentProof'"
      :editable="editable"
      :is-active="activeSectionId === 'parentProof'"
      @select="$emit('select', $event)"
    />

    <HomeDiscoveryClassSection
      v-else-if="item.id === 'discoveryClass'"
      :editable="editable"
      :is-active="activeSectionId === 'discoveryClass'"
      @select="$emit('select', $event)"
    />

    <HomeQuizSection
      v-else-if="item.id === 'quiz'"
      :editable="editable"
      :is-active="activeSectionId === 'quiz'"
      @select="$emit('select', $event)"
      @open-quiz="$emit('open-quiz')"
    />

    <HomeBranchesSection
      v-else-if="item.id === 'branches'"
      :editable="editable"
      :is-active="activeSectionId === 'branches'"
      @select="$emit('select', $event)"
    />

    <HomeFaqSection
      v-else-if="item.id === 'faq'"
      :editable="editable"
      :is-active="activeSectionId === 'faq'"
      @select="$emit('select', $event)"
    />

    <HomeCtaSection
      v-else-if="item.id === 'cta'"
      :editable="editable"
      :is-active="activeSectionId === 'cta'"
      @select="$emit('select', $event)"
    />

    <PromotionsHeroSection
      v-else-if="item.id === 'promotionsHero'"
      :editable="editable"
      :is-active="activeSectionId === 'promotionsHero'"
      @select="$emit('select', $event)"
    />

    <PromotionsListSection
      v-else-if="item.id === 'promotionsList'"
      :editable="editable"
      :is-active="activeSectionId === 'promotionsList'"
      @select="$emit('select', $event)"
    />

    <PromotionsCtaSection
      v-else-if="item.id === 'promotionsCta'"
      :editable="editable"
      :is-active="activeSectionId === 'promotionsCta'"
      @select="$emit('select', $event)"
    />

    <section
      v-else-if="item.id === 'coursesHero'"
      :id="editable ? 'preview-section-coursesHero' : undefined"
      style="position: relative"
      :class="{
        'admin-preview-section': editable,
        'admin-preview-section--active': editable && activeSectionId === 'coursesHero',
      }"
      @click="editable && $emit('select', 'coursesHero')"
    >
      <PageHero
        :eyebrow="coursesPageData.eyebrow"
        :title="coursesPageData.title"
        :eyebrow-style="getStyleOverride('coursesPage.eyebrow')"
        :title-style="getStyleOverride('coursesPage.title')"
        :editable="editable"
        eyebrow-style-key="coursesPage.eyebrow"
        title-style-key="coursesPage.title"
        @update-eyebrow="(val) => (coursesPageData.eyebrow = val)"
        @update-title="(val) => (coursesPageData.title = val)"
      >
        <p
          :data-style-key="editable ? 'coursesPage.paragraph' : undefined"
          :contenteditable="editable || undefined"
          :class="{ 'admin-inline-editable': editable }"
          :style="getStyleOverride('coursesPage.paragraph')"
          @blur="editable && onTextChange($event, (val) => (coursesPageData.paragraph = val))"
        >
          {{ coursesPageData.paragraph }}
        </p>
      </PageHero>
      <AdminSectionBlockLayer section-id="coursesHero" />
    </section>

    <CoursesListSection
      v-else-if="item.id === 'coursesList'"
      :editable="editable"
      :is-active="activeSectionId === 'coursesList'"
      @select="$emit('select', $event)"
    />

    <section
      v-else-if="item.id === 'resourcesHero'"
      :id="editable ? 'preview-section-resourcesHero' : undefined"
      style="position: relative"
      :class="{
        'admin-preview-section': editable,
        'admin-preview-section--active': editable && activeSectionId === 'resourcesHero',
      }"
      @click="editable && $emit('select', 'resourcesHero')"
    >
      <PageHero
        :eyebrow="resourcesPageData.eyebrow"
        :title="resourcesPageData.title"
        :eyebrow-style="getStyleOverride('resourcesPage.eyebrow')"
        :title-style="getStyleOverride('resourcesPage.title')"
        :editable="editable"
        eyebrow-style-key="resourcesPage.eyebrow"
        title-style-key="resourcesPage.title"
        @update-eyebrow="(val) => (resourcesPageData.eyebrow = val)"
        @update-title="(val) => (resourcesPageData.title = val)"
      >
        <p
          :data-style-key="editable ? 'resourcesPage.paragraph' : undefined"
          :contenteditable="editable || undefined"
          :class="{ 'admin-inline-editable': editable }"
          :style="getStyleOverride('resourcesPage.paragraph')"
          @blur="editable && onTextChange($event, (val) => (resourcesPageData.paragraph = val))"
        >
          {{ resourcesPageData.paragraph }}
        </p>
      </PageHero>
      <AdminSectionBlockLayer section-id="resourcesHero" />
    </section>

    <ResourcesListSection
      v-else-if="item.id === 'resourcesList'"
      :editable="editable"
      :is-active="activeSectionId === 'resourcesList'"
      @select="$emit('select', $event)"
      @open-icon-picker="$emit('open-icon-picker', $event)"
    />

    <section
      v-else-if="item.id === 'aboutHero'"
      :id="editable ? 'preview-section-aboutHero' : undefined"
      style="position: relative"
      :class="{
        'admin-preview-section': editable,
        'admin-preview-section--active': editable && activeSectionId === 'aboutHero',
      }"
      @click="editable && $emit('select', 'aboutHero')"
    >
      <PageHero
        :eyebrow="aboutPageData.eyebrow"
        :title="aboutPageData.title"
        :eyebrow-style="getStyleOverride('aboutPage.eyebrow')"
        :title-style="getStyleOverride('aboutPage.title')"
        :editable="editable"
        eyebrow-style-key="aboutPage.eyebrow"
        title-style-key="aboutPage.title"
        @update-eyebrow="(val) => (aboutPageData.eyebrow = val)"
        @update-title="(val) => (aboutPageData.title = val)"
      >
        <p
          :data-style-key="editable ? 'aboutPage.intro' : undefined"
          :contenteditable="editable || undefined"
          :class="{ 'admin-inline-editable': editable }"
          :style="getStyleOverride('aboutPage.intro')"
          @blur="editable && onTextChange($event, (val) => (aboutPageData.intro = val))"
        >
          {{ aboutPageData.intro }}
        </p>
      </PageHero>
      <AdminSectionBlockLayer section-id="aboutHero" />
    </section>

    <AboutMissionSection
      v-else-if="item.id === 'aboutMission'"
      :editable="editable"
      :is-active="activeSectionId === 'aboutMission'"
      @select="$emit('select', $event)"
    />

    <SiteFooter
      v-else-if="item.id === 'footer'"
      :editable="editable"
      :is-active="activeSectionId === 'footer'"
      @select="$emit('select', $event)"
    />

    <template v-else-if="getCustomBlock(item.id)">
      <PreviewSectionCustomBlock
        v-if="editable"
        :block-id="item.id"
        :is-active="activeSectionId === item.id"
        @select="$emit('select', $event)"
        @open-icon-picker="$emit('open-icon-picker', $event)"
      />
      <CustomSection v-else :id="item.id" :block="getCustomBlock(item.id)!" data-reveal>
        <AdminSectionBlockLayer :section-id="item.id" />
      </CustomSection>
    </template>
  </template>
</template>

<script setup lang="ts">
import SiteHeader from '@/components/landing/SiteHeader.vue';
import SiteFooter from '@/components/landing/SiteFooter.vue';
import PageHero from '@/components/landing/PageHero.vue';
import CustomSection from '@/components/landing/CustomSection.vue';
import HomeHeroSection from '@/components/landing/home/home-hero-section.vue';
import HomeActivityFormatsSection from '@/components/landing/home/home-activity-formats-section.vue';
import HomeCourseMatcherSection from '@/components/landing/home/home-course-matcher-section.vue';
import HomeLearningMethodSection from '@/components/landing/home/home-learning-method-section.vue';
import HomeStudentProjectsSection from '@/components/landing/home/home-student-projects-section.vue';
import HomeParentProofSection from '@/components/landing/home/home-parent-proof-section.vue';
import HomeDiscoveryClassSection from '@/components/landing/home/home-discovery-class-section.vue';
import HomeQuizSection from '@/components/landing/home/home-quiz-section.vue';
import HomeBranchesSection from '@/components/landing/home/home-branches-section.vue';
import HomeFaqSection from '@/components/landing/home/home-faq-section.vue';
import HomeCtaSection from '@/components/landing/home/home-cta-section.vue';
import PromotionsHeroSection from '@/components/landing/sections/promotions-hero-section.vue';
import PromotionsListSection from '@/components/landing/sections/promotions-list-section.vue';
import PromotionsCtaSection from '@/components/landing/sections/promotions-cta-section.vue';
import CoursesListSection from '@/components/landing/sections/courses-list-section.vue';
import ResourcesListSection from '@/components/landing/sections/resources-list-section.vue';
import AboutMissionSection from '@/components/landing/sections/about-mission-section.vue';
import PreviewSectionCustomBlock from '@/components/admin/sections/preview/custom/preview-section-custom-block.vue';
import AdminSectionBlockLayer from '@/components/admin/sections/common/admin-section-block-layer.vue';
import { useWebsiteEditor, type CustomBlockItem } from '@/composables/use-website-editor';
import { onTextChange } from '@/utils/admin-helpers';

withDefaults(
  defineProps<{
    editable?: boolean;
    activeSectionId?: string;
  }>(),
  { editable: false, activeSectionId: '' },
);

defineEmits<{
  (e: 'select', id: string): void;
  (e: 'open-quiz'): void;
  (e: 'request-assessment'): void;
  (e: 'open-icon-picker', cb: (iconName: string) => void): void;
}>();

const {
  coursesPage: coursesPageData,
  resourcesPage: resourcesPageData,
  aboutPage: aboutPageData,
  customBlocks,
  visibleNavSections,
  getStyleOverride,
} = useWebsiteEditor();

function getCustomBlock(id: string): CustomBlockItem | undefined {
  return customBlocks.find((b) => b.id === id);
}
</script>
