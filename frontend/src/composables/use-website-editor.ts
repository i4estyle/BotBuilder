export * from './website-editor/types';
export * from './website-editor/defaults';
export * from './website-editor/state';
export * from './website-editor/history';
export * from './website-editor/nav';
export * from './website-editor/content-mutations';
export * from './website-editor/free-blocks';
export * from './website-editor/style-overrides';
export * from './website-editor/custom-sections';

import { computed, effectScope, nextTick, watch } from 'vue';
import axios from 'axios';
import type {
  ActivePage,
  EditorLocale,
  PageDataResponse,
  SectionNavItem,
} from './website-editor/types';
import {
  createInitialState,
  createInitialEnState,
  SECTION_TITLE_MAP,
  IMAGE_BLOCK_SIZES,
  PAGE_ROUTE_MAP,
  getDefaultImageSrcs,
  AVAILABLE_ICONS,
  getFallbackNavSections,
} from './website-editor/defaults';
import {
  contentState,
  contentStateMap,
  editorLocale,
  activePage,
  customBlocks,
  sectionBlocks,
  activeSectionId,
  selectedBlockId,
  viewportMode,
  editMode,
  themeSettings,
  navSections,
  ghostBlockType,
  isLoading,
  isSaving,
  isUsingFallback,
  lastSyncedVersion,
  hasQuizChanges,
  isDirty,
  error,
  isMobileNavOpen,
} from './website-editor/state';
import {
  styleOverrides,
  getStyleOverride,
  setStyleOverride,
  removeStyleOverride,
  clearStyleOverrides,
  clearPageStyleOverrides,
  type StyleOverrideItem,
} from './website-editor/style-overrides';
import {
  saveHistorySnapshot,
  canUndo,
  canRedo,
  undo,
  redo,
  clearHistory,
} from './website-editor/history';
import {
  setActivePage,
  saveCurrentStateToMap,
  syncActiveContentToTarget,
  addCustomSection,
  duplicateCustomSection,
  toggleSectionHidden,
  syncCustomSectionTitle,
  LOCKED_SECTION_IDS,
  updateSectionTitle,
  updateSectionIcon,
  moveSectionUp,
  moveSectionDown,
  reorderNavSections,
  removeSection,
} from './website-editor/nav';
import {
  addBenefitItem,
  removeBenefitItem,
  moveBenefitItem,
  addActivityFormatItem,
  removeActivityFormatItem,
  moveActivityFormatItem,
  addActivityGroup,
  removeActivityGroup,
  moveActivityGroup,
  addGalleryPhoto,
  removeGalleryPhoto,
  moveGalleryPhoto,
  addBranchItem,
  removeBranchItem,
  addHeroSkill,
  removeHeroSkill,
  addPromotionItem,
  removePromotionItem,
  addCourseItem,
  removeCourseItem,
  addResourceItem,
  removeResourceItem,
} from './website-editor/content-mutations';
import {
  startPlacingBlock,
  cancelPlacingBlock,
  dropBlockAtSection,
  addCustomTextBlock,
  addCustomImageBlock,
  addCustomIconBlock,
  addBlockToSection,
  removeSectionBlock,
  getSectionBlocks,
  updateBlockPosition,
  updateBlockSize,
  bringToFront,
  sendToBack,
} from './website-editor/free-blocks';
import { applyHomeNavigationPolicy } from './website-editor/home-navigation-policy';
import { pageSectionsApiService } from '@/services/page-sections-api.service';
import { APP_CONTENT_READY_EVENT } from '@/constants/loading-constants';

const liveSyncChannel =
  typeof window !== 'undefined' && 'BroadcastChannel' in window
    ? new BroadcastChannel('botbuilder-live-sync')
    : null;

const SHARED_SECTION_KEYS = ['header', 'footer'] as const;

const PAGE_SECTION_KEYS: Record<ActivePage, readonly string[]> = {
  home: [
    'hero',
    'activityFormats',
    'courseMatcher',
    'learningMethod',
    'studentProjects',
    'parentProof',
    'discoveryClass',
    'quiz',
    'branches',
    'faq',
    'cta',
  ],
  promotions: ['promotionsPage'],
  courses: ['coursesPage'],
  resources: ['resourcesPage'],
  about: ['aboutPage'],
};

const ALL_CONTENT_SECTION_KEYS = [
  'header',
  'hero',
  'activityFormats',
  'courseMatcher',
  'learningMethod',
  'studentProjects',
  'parentProof',
  'discoveryClass',
  'quiz',
  'branches',
  'faq',
  'cta',
  'footer',
  'promotionsPage',
  'coursesPage',
  'resourcesPage',
  'aboutPage',
] as const;

const RETIRED_SECTION_IDS = new Set(['benefits', 'gallery', 'learningJourney', 'activityGallery']);

let dirtyTrackingSuspended = 0;
let dirtyWatcherStarted = false;
let fetchSequence = 0;
let activeFetchController: AbortController | null = null;

function createFreshLocaleState(locale: EditorLocale): ReturnType<typeof createInitialState> {
  return locale === 'en-US' ? createInitialEnState() : createInitialState();
}

function deepClone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function mergeRecordWithDefault(
  defaults: Record<string, unknown>,
  incoming: Record<string, unknown>,
): Record<string, unknown> {
  const result = deepClone(defaults);
  for (const [key, value] of Object.entries(incoming)) {
    if (value === undefined) continue;
    const defaultValue = result[key];
    if (isPlainRecord(defaultValue) && isPlainRecord(value)) {
      result[key] = mergeRecordWithDefault(defaultValue, value);
    } else {
      result[key] = deepClone(value);
    }
  }
  return result;
}

function pickPageSections(
  page: ActivePage,
  state: ReturnType<typeof createInitialState>,
  includeQuiz: boolean,
): Record<string, unknown> {
  const source = state as unknown as Record<string, unknown>;
  const keys = new Set<string>([...SHARED_SECTION_KEYS, ...(PAGE_SECTION_KEYS[page] || [])]);
  if (includeQuiz) {
    keys.add('quiz');
  }
  return Object.fromEntries(
    Array.from(keys)
      .filter((key) => key in source)
      .map((key) => [key, deepClone(source[key])]),
  );
}

function startDirtyTracking(): void {
  if (dirtyWatcherStarted) return;
  dirtyWatcherStarted = true;
  effectScope(true).run(() => {
    watch(
      () => [contentState, navSections, customBlocks, sectionBlocks, styleOverrides, themeSettings],
      () => {
        if (dirtyTrackingSuspended === 0 && editMode.value === 'edit') {
          isDirty.value = true;
        }
      },
      { deep: true },
    );
  });
}

function markDirty(): void {
  if (editMode.value === 'edit') isDirty.value = true;
}

function syncStateObjects(
  target: ReturnType<typeof createInitialState>,
  locale: EditorLocale,
  source?: Record<string, unknown> | null,
): void {
  if (!source) return;
  const freshDefaults = createFreshLocaleState(locale);
  const targetRecord = target as unknown as Record<string, Record<string, unknown>>;
  const defaultsRecord = freshDefaults as unknown as Record<string, Record<string, unknown>>;

  for (const key of ALL_CONTENT_SECTION_KEYS) {
    const incoming = source[key];
    if (isPlainRecord(incoming) && targetRecord[key] && defaultsRecord[key]) {
      Object.assign(targetRecord[key], mergeRecordWithDefault(defaultsRecord[key], incoming));
    }
  }
}

function applyPageData(
  targetPage: ActivePage,
  targetLocale: EditorLocale,
  data: PageDataResponse,
  initialSections: SectionNavItem[],
): void {
  if (typeof data.version === 'number') {
    lastSyncedVersion.value = data.version;
  }

  if (data.sections) {
    syncStateObjects(contentStateMap[targetLocale], targetLocale, data.sections);
    if (editorLocale.value === targetLocale) {
      syncActiveContentToTarget(contentStateMap[targetLocale]);
    }
  }

  if (Array.isArray(data.customBlocks)) {
    customBlocks.splice(0, customBlocks.length, ...deepClone(data.customBlocks));
  } else {
    customBlocks.splice(0, customBlocks.length);
  }

  if (Array.isArray(data.navSections) && data.navSections.length > 0) {
    const customIds = new Set(customBlocks.map((block) => block.id));
    navSections.splice(
      0,
      navSections.length,
      ...data.navSections
        .filter(
          (section) =>
            !RETIRED_SECTION_IDS.has(section.id) &&
            (!section.isCustomPage || customIds.has(section.id)),
        )
        .map((section) => ({ ...section })),
    );
    const existingIds = new Set(navSections.map((section) => section.id));
    const missingSections = initialSections.filter((section) => !existingIds.has(section.id));
    if (missingSections.length > 0) {
      const footerIndex = navSections.findIndex((section) => section.id === 'footer');
      navSections.splice(footerIndex < 0 ? navSections.length : footerIndex, 0, ...missingSections);
      applyHomeNavigationPolicy(
        targetPage,
        navSections,
        new Set(missingSections.map((section) => section.id)),
      );
    }
  } else {
    navSections.splice(0, navSections.length, ...initialSections);
    applyHomeNavigationPolicy(targetPage, navSections);
  }

  if (data.themeSettings) {
    Object.assign(themeSettings, data.themeSettings);
  }

  if (Array.isArray(data.sectionBlocks)) {
    sectionBlocks.splice(0, sectionBlocks.length, ...deepClone(data.sectionBlocks));
  } else {
    sectionBlocks.splice(0, sectionBlocks.length);
  }

  clearStyleOverrides();
  if (data.styleOverrides && typeof data.styleOverrides === 'object') {
    Object.assign(styleOverrides, deepClone(data.styleOverrides));
  }
}

function applyCleanFallback(targetPage: ActivePage, targetLocale: EditorLocale): void {
  const freshState = createFreshLocaleState(targetLocale);
  const targetRecord = contentStateMap[targetLocale] as unknown as Record<
    string,
    Record<string, unknown>
  >;
  const freshRecord = freshState as unknown as Record<string, Record<string, unknown>>;
  const keysToReset = [...SHARED_SECTION_KEYS, ...(PAGE_SECTION_KEYS[targetPage] || [])];

  for (const key of keysToReset) {
    if (targetRecord[key] && freshRecord[key]) {
      Object.assign(targetRecord[key], deepClone(freshRecord[key]));
    }
  }

  syncActiveContentToTarget(contentStateMap[targetLocale]);
  const fallbackNav = getFallbackNavSections(targetPage, targetLocale);
  navSections.splice(0, navSections.length, ...fallbackNav);
  applyHomeNavigationPolicy(targetPage, navSections);
  customBlocks.splice(0, customBlocks.length);
  sectionBlocks.splice(0, sectionBlocks.length);
  clearPageStyleOverrides(false);
}

export function useWebsiteEditor() {
  startDirtyTracking();

  const fetchPageData = async (
    pageName?: string,
    locale?: string,
    options?: { silent?: boolean },
  ): Promise<void> => {
    const targetPage: ActivePage = (pageName as ActivePage) || activePage.value || 'home';
    const targetLocale = (locale || editorLocale.value || 'th-TH') as EditorLocale;
    const isPageSwitch = activePage.value !== targetPage;
    const silent = Boolean(options?.silent);

    activeFetchController?.abort();
    const controller = new AbortController();
    activeFetchController = controller;
    const requestId = ++fetchSequence;

    if (!silent) {
      isLoading.value = true;
    }
    error.value = null;
    dirtyTrackingSuspended++;

    try {
      if (isPageSwitch) {
        activePage.value = targetPage;
        const initialSections = getFallbackNavSections(targetPage, targetLocale);
        navSections.splice(0, navSections.length, ...initialSections);
        applyHomeNavigationPolicy(targetPage, navSections);
        customBlocks.splice(0, customBlocks.length);
        sectionBlocks.splice(0, sectionBlocks.length);
        clearPageStyleOverrides(true);
      }

      const initialSections = getFallbackNavSections(targetPage, targetLocale);

      try {
        const data = await pageSectionsApiService.getPageData(
          targetPage,
          targetLocale,
          controller.signal,
        );
        if (requestId !== fetchSequence) return;
        isUsingFallback.value = false;
        applyPageData(targetPage, targetLocale, data, initialSections);
      } catch (err: unknown) {
        if (
          axios.isCancel(err) ||
          (err instanceof DOMException && err.name === 'AbortError') ||
          requestId !== fetchSequence
        ) {
          return;
        }
        isUsingFallback.value = true;
        error.value =
          err instanceof Error ? err.message : 'Database unavailable, using fallback mock';
        applyCleanFallback(targetPage, targetLocale);
      }
    } finally {
      if (requestId === fetchSequence) {
        if (!silent) {
          clearHistory();
          isLoading.value = false;
        }
        await nextTick();
        dirtyTrackingSuspended = Math.max(0, dirtyTrackingSuspended - 1);
        if (!silent) {
          isDirty.value = false;
          hasQuizChanges.value = false;
        }
        window.dispatchEvent(
          new CustomEvent(APP_CONTENT_READY_EVENT, {
            detail: { pageName: targetPage, locale: targetLocale },
          }),
        );
      } else {
        dirtyTrackingSuspended = Math.max(0, dirtyTrackingSuspended - 1);
      }
    }
  };

  const setEditorLocale = async (newLocale: EditorLocale): Promise<void> => {
    if (editorLocale.value === newLocale) return;
    saveCurrentStateToMap();
    editorLocale.value = newLocale;
    syncActiveContentToTarget(contentStateMap[newLocale]);
    try {
      localStorage.setItem('botbuilder-locale', newLocale);
    } catch {
      void 0;
    }
    await fetchPageData(activePage.value, newLocale);
  };

  const saveToBackend = async (): Promise<boolean> => {
    if (isUsingFallback.value) {
      error.value = 'ไม่สามารถบันทึกได้ขณะฐานข้อมูลไม่พร้อมใช้งาน';
      return false;
    }

    saveCurrentStateToMap();
    isSaving.value = true;
    error.value = null;
    const pageName: ActivePage = activePage.value || 'home';
    const locale = editorLocale.value;

    try {
      const saved = await pageSectionsApiService.bulkSave({
        pageName,
        locale,
        sections: pickPageSections(pageName, contentStateMap[locale], hasQuizChanges.value),
        navSections,
        themeSettings,
        customBlocks,
        sectionBlocks,
        styleOverrides,
      });

      if (typeof saved.version === 'number') {
        lastSyncedVersion.value = saved.version;
      }

      isDirty.value = false;
      hasQuizChanges.value = false;

      liveSyncChannel?.postMessage({
        type: 'content-saved',
        pageName,
        locale,
        sharedUpdated: true,
        version: saved.version ?? Date.now(),
        timestamp: Date.now(),
      });

      if (typeof window !== 'undefined') {
        window.dispatchEvent(
          new CustomEvent('website-content-saved', { detail: { pageName, locale } }),
        );
      }

      return true;
    } catch (err: unknown) {
      error.value = err instanceof Error ? err.message : 'Failed to save to database';
      return false;
    } finally {
      isSaving.value = false;
    }
  };

  const resetAll = (): void => {
    saveHistorySnapshot();
    const page = activePage.value;
    const locale = editorLocale.value;
    applyCleanFallback(page, locale);
    themeSettings.primaryColor = '#c00000';
    themeSettings.accentColor = '#1c871e';
    activeSectionId.value = '';
    selectedBlockId.value = '';
    markDirty();
  };

  const selectActivePage = async (page: ActivePage): Promise<void> => {
    setActivePage(page);
    await fetchPageData(page, editorLocale.value);
  };

  const visibleNavSections = computed((): SectionNavItem[] =>
    navSections.filter((section) => !section.hidden),
  );

  const toggleMobileNav = (): void => {
    isMobileNavOpen.value = !isMobileNavOpen.value;
  };

  return {
    isMobileNavOpen,
    toggleMobileNav,
    activePage,
    pageRouteMap: PAGE_ROUTE_MAP,
    setActivePage: selectActivePage,
    header: contentState.header,
    hero: contentState.hero,
    benefits: contentState.benefits,
    activityFormats: contentState.activityFormats,
    courseMatcher: contentState.courseMatcher,
    learningMethod: contentState.learningMethod,
    studentProjects: contentState.studentProjects,
    parentProof: contentState.parentProof,
    discoveryClass: contentState.discoveryClass,
    gallery: contentState.gallery,
    activityGallery: contentState.activityGallery,
    quiz: contentState.quiz,
    branches: contentState.branches,
    faq: contentState.faq,
    cta: contentState.cta,
    footer: contentState.footer,
    promotionsPage: contentState.promotionsPage,
    coursesPage: contentState.coursesPage,
    resourcesPage: contentState.resourcesPage,
    aboutPage: contentState.aboutPage,
    customBlocks,
    sectionBlocks,
    navSections,
    visibleNavSections,
    activeSectionId,
    selectedBlockId,
    viewportMode,
    editMode,
    themeSettings,
    editorLocale,
    setEditorLocale,
    saveCurrentStateToMap,
    contentStateMap,
    canUndo,
    canRedo,
    sectionTitleMap: SECTION_TITLE_MAP,
    availableIcons: AVAILABLE_ICONS,
    imageBlockSizes: IMAGE_BLOCK_SIZES,
    getDefaultImageSrcs,
    ghostBlockType,
    isLoading,
    isSaving,
    isUsingFallback,
    lastSyncedVersion,
    hasQuizChanges,
    isDirty,
    markDirty,
    error,
    fetchPageData,
    saveToBackend,
    startPlacingBlock,
    cancelPlacingBlock,
    dropBlockAtSection,
    saveHistorySnapshot,
    undo,
    redo,
    addCustomTextBlock,
    addCustomImageBlock,
    addCustomIconBlock,
    addCustomSection,
    duplicateCustomSection,
    toggleSectionHidden,
    syncCustomSectionTitle,
    lockedSectionIds: LOCKED_SECTION_IDS,
    addBlockToSection,
    removeSectionBlock,
    getSectionBlocks,
    updateBlockPosition,
    updateBlockSize,
    bringToFront,
    sendToBack,
    addBenefitItem,
    removeBenefitItem,
    moveBenefitItem,
    addActivityFormatItem,
    removeActivityFormatItem,
    moveActivityFormatItem,
    addActivityGroup,
    removeActivityGroup,
    moveActivityGroup,
    addGalleryPhoto,
    removeGalleryPhoto,
    moveGalleryPhoto,
    addBranchItem,
    removeBranchItem,
    addHeroSkill,
    removeHeroSkill,
    addPromotionItem,
    removePromotionItem,
    addCourseItem,
    removeCourseItem,
    addResourceItem,
    removeResourceItem,
    updateSectionTitle,
    updateSectionIcon,
    moveSectionUp,
    moveSectionDown,
    reorderNavSections,
    removeSection,
    resetAll,
    styleOverrides,
    getStyleOverride,
    setStyleOverride,
    removeStyleOverride,
    clearStyleOverrides,
  };
}

export type { StyleOverrideItem };
