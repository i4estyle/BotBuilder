<template>
  <header
    :id="editable ? 'preview-section-header' : undefined"
    class="site-header"
    :class="{
      'site-header--scrolled': !editable && isScrolled,
      'admin-preview-section': editable,
      'admin-preview-section--active': editable && isActive,
    }"
    @click="editable && $emit('select', 'header')"
  >
    <a
      v-if="editable"
      href="javascript:void(0)"
      class="site-header__brand admin-image-hover-trigger"
      data-image-key="header.logo"
      data-style-key="header.logo"
      :style="getStyleOverride('header.logo')"
      @click.prevent
    >
      <img
        :src="resolveAssetUrl(headerData.logo)"
        alt="BotBuilder Thailand"
        class="site-header__logo"
      />
    </a>
    <RouterLink
      v-else
      to="/"
      class="site-header__brand"
      aria-label="BotBuilder home"
      :style="getStyleOverride('header.logo')"
      @click="isMobileMenuOpen = false"
    >
      <img
        :src="resolveAssetUrl(headerData.logo)"
        alt="BotBuilder Thailand"
        class="site-header__logo"
      />
    </RouterLink>

    <nav class="site-header__nav" aria-label="Main navigation">
      <template v-if="editable">
        <a
          v-for="link in navItems"
          :key="link.key"
          href="javascript:void(0)"
          :data-style-key="`header.nav.${link.key}`"
          contenteditable="true"
          class="admin-inline-editable"
          :style="getStyleOverride(`header.nav.${link.key}`)"
          @click.prevent
          @blur="(e) => onTextChange(e, (val) => (headerData.nav[link.key] = val))"
          >{{ headerData.nav?.[link.key] || link.fallback }}</a
        >
      </template>
      <template v-else>
        <RouterLink
          v-for="link in navItems"
          :key="link.key"
          :to="link.to"
          :style="getStyleOverride(`header.nav.${link.key}`)"
          >{{ headerData.nav?.[link.key] || link.fallback }}</RouterLink
        >
      </template>
    </nav>

    <div class="site-header__lang" role="group" aria-label="Language switch">
      <button
        type="button"
        class="site-header__lang-btn"
        :class="{ 'site-header__lang-btn--active': editorLocale === 'th-TH' }"
        @click="!editable && setEditorLocale('th-TH')"
      >
        TH
      </button>
      <span class="site-header__lang-divider">|</span>
      <button
        type="button"
        class="site-header__lang-btn"
        :class="{ 'site-header__lang-btn--active': editorLocale === 'en-US' }"
        @click="!editable && setEditorLocale('en-US')"
      >
        EN
      </button>
    </div>

    <q-btn
      flat
      round
      dense
      :icon="!editable && isMobileMenuOpen ? 'close' : 'menu'"
      class="site-header__menu"
      :aria-label="!editable && isMobileMenuOpen ? 'Close menu' : 'Open menu'"
      @click="!editable && (isMobileMenuOpen = !isMobileMenuOpen)"
    />
    <AdminSectionBlockLayer section-id="header" />

    <transition
      v-if="!editable"
      enter-active-class="animated fadeIn"
      leave-active-class="animated fadeOut"
    >
      <aside
        v-if="isMobileMenuOpen"
        class="site-header__mobile-drawer"
        aria-label="Mobile navigation"
      >
        <nav class="site-header__mobile-nav">
          <RouterLink
            v-for="link in navItems"
            :key="link.key"
            :to="link.to"
            @click="isMobileMenuOpen = false"
          >
            {{ headerData.nav?.[link.key] || link.fallback }}
          </RouterLink>
        </nav>
        <div class="site-header__mobile-footer">
          <div class="site-header__lang" role="group" aria-label="Language switch">
            <button
              type="button"
              class="site-header__lang-btn"
              :class="{ 'site-header__lang-btn--active': editorLocale === 'th-TH' }"
              @click="setEditorLocale('th-TH')"
            >
              TH
            </button>
            <span class="site-header__lang-divider">|</span>
            <button
              type="button"
              class="site-header__lang-btn"
              :class="{ 'site-header__lang-btn--active': editorLocale === 'en-US' }"
              @click="setEditorLocale('en-US')"
            >
              EN
            </button>
          </div>
          <q-btn
            unelevated
            color="primary"
            to="/courses"
            :label="editorLocale === 'en-US' ? 'View Courses' : 'ดูคอร์สเรียน'"
            no-caps
            rounded
            @click="isMobileMenuOpen = false"
          />
        </div>
      </aside>
    </transition>
  </header>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import { useQuasar } from 'quasar';
import AdminSectionBlockLayer from '@/components/admin/sections/common/admin-section-block-layer.vue';
import { useWebsiteEditor, type HeaderState } from '@/composables/use-website-editor';
import { onTextChange } from '@/utils/admin-helpers';
import { resolveAssetUrl } from '@/utils/asset-helper';

const props = withDefaults(
  defineProps<{
    editable?: boolean;
    isActive?: boolean;
  }>(),
  { editable: false, isActive: false },
);

defineEmits<{
  (e: 'select', id: string): void;
}>();

const $q = useQuasar();
const route = useRoute();
const isMobileMenuOpen = ref(false);
const isScrolled = ref(false);

const navItems: Array<{ key: keyof HeaderState['nav']; to: string; fallback: string }> = [
  { key: 'home', to: '/', fallback: 'หน้าหลัก' },
  { key: 'promotions', to: '/promotions', fallback: 'โปรโมชั่น' },
  { key: 'courses', to: '/courses', fallback: 'คอร์สเรียน' },
  { key: 'resources', to: '/resources', fallback: 'คลังความรู้' },
  { key: 'about', to: '/about-us', fallback: 'เกี่ยวกับเรา' },
];

const { header: headerData, editorLocale, setEditorLocale, getStyleOverride } = useWebsiteEditor();

function handleScroll(): void {
  isScrolled.value = window.scrollY > 15;
}

onMounted(() => {
  if (!props.editable) {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }
});

onBeforeUnmount(() => {
  if (!props.editable) {
    window.removeEventListener('scroll', handleScroll);
  }
});

watch(
  () => route.path,
  () => {
    isMobileMenuOpen.value = false;
  },
);

watch(
  () => $q.screen.gt.sm,
  (isDesktop) => {
    if (isDesktop) isMobileMenuOpen.value = false;
  },
);
</script>
