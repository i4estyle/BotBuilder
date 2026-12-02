import { getFallbackNavSections, type createInitialState } from './defaults';
import {
  activePage,
  activeSectionId,
  navSections,
  customBlocks,
  editorLocale,
  contentStateMap,
  contentState,
} from './state';
import { saveHistorySnapshot } from './history';
import { createCustomSection, getCustomSectionIcon } from './custom-sections';
import type { ActivePage, CustomBlockItem, CustomSectionLayout } from './types';

const ALL_CONTENT_KEYS = [
  'header',
  'hero',
  'benefits',
  'activityFormats',
  'courseMatcher',
  'learningMethod',
  'studentProjects',
  'parentProof',
  'discoveryClass',
  'gallery',
  'activityGallery',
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

function deepClone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export function setActivePage(page: ActivePage): void {
  activePage.value = page;
  const sections = getFallbackNavSections(page, editorLocale.value);
  navSections.splice(0, navSections.length, ...sections);
  activeSectionId.value = '';
}

export function syncActiveContentToTarget(
  targetState: ReturnType<typeof createInitialState>,
): void {
  for (const key of ALL_CONTENT_KEYS) {
    if (targetState[key]) {
      Object.assign(contentState[key], deepClone(targetState[key]));
    }
  }
}

export function saveCurrentStateToMap(): void {
  const current = contentStateMap[editorLocale.value];
  for (const key of ALL_CONTENT_KEYS) {
    if (contentState[key]) {
      Object.assign(current[key], deepClone(contentState[key]));
    }
  }
}

export const LOCKED_SECTION_IDS = new Set(['header', 'footer']);

function createCustomSectionId(): string {
  return `custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function addCustomSection(layout: CustomSectionLayout, afterSectionId?: string): string {
  saveHistorySnapshot();
  const id = createCustomSectionId();
  const block = createCustomSection(id, layout);
  customBlocks.push(block);

  let insertPos = navSections.length;
  const afterIndex = afterSectionId ? navSections.findIndex((s) => s.id === afterSectionId) : -1;
  if (afterIndex >= 0) {
    insertPos = afterIndex + 1;
  } else {
    const footerIndex = navSections.findIndex((s) => s.id === 'footer');
    if (footerIndex >= 0) insertPos = footerIndex;
  }
  const headerIndex = navSections.findIndex((s) => s.id === 'header');
  if (headerIndex >= 0 && insertPos <= headerIndex) insertPos = headerIndex + 1;
  const footerIndex = navSections.findIndex((s) => s.id === 'footer');
  if (footerIndex >= 0 && insertPos > footerIndex) insertPos = footerIndex;

  navSections.splice(insertPos, 0, {
    id,
    title: block.title,
    icon: getCustomSectionIcon(layout),
    color: 'green',
    isCustomPage: true,
  });

  activeSectionId.value = id;
  return id;
}

export function duplicateCustomSection(id: string): string {
  const source = customBlocks.find((b) => b.id === id);
  const navIndex = navSections.findIndex((s) => s.id === id);
  const navItem = navSections[navIndex];
  if (!source || !navItem) return '';
  saveHistorySnapshot();
  const newId = createCustomSectionId();
  const copy: CustomBlockItem = deepClone(source);
  copy.id = newId;
  copy.title = `${source.title} (สำเนา)`;
  customBlocks.push(copy);
  navSections.splice(navIndex + 1, 0, { ...navItem, id: newId, title: copy.title, hidden: false });
  activeSectionId.value = newId;
  return newId;
}

export function toggleSectionHidden(id: string): void {
  if (LOCKED_SECTION_IDS.has(id)) return;
  const item = navSections.find((s) => s.id === id);
  if (!item) return;
  saveHistorySnapshot();
  item.hidden = !item.hidden;
  if (item.hidden && activeSectionId.value === id) {
    activeSectionId.value = '';
  }
}

export function syncCustomSectionTitle(id: string, title: string): void {
  const item = navSections.find((s) => s.id === id);
  if (item && item.isCustomPage && title.trim()) {
    item.title = title.trim();
  }
}

export function updateSectionTitle(id: string, newTitle: string): void {
  saveHistorySnapshot();
  const item = navSections.find((s) => s.id === id);
  if (item) {
    item.title = newTitle;
  }
  const block = customBlocks.find((b) => b.id === id);
  if (block) {
    block.title = newTitle;
  }
}

export function updateSectionIcon(id: string, newIcon: string): void {
  saveHistorySnapshot();
  const item = navSections.find((s) => s.id === id);
  if (item) {
    item.icon = newIcon;
  }
}

export function moveSectionUp(id: string): void {
  const index = navSections.findIndex((s) => s.id === id);
  const current = navSections[index];
  const prev = navSections[index - 1];
  if (index > 0 && current && prev) {
    saveHistorySnapshot();
    navSections[index] = prev;
    navSections[index - 1] = current;
  }
}

export function moveSectionDown(id: string): void {
  const index = navSections.findIndex((s) => s.id === id);
  const current = navSections[index];
  const next = navSections[index + 1];
  if (index !== -1 && index < navSections.length - 1 && current && next) {
    saveHistorySnapshot();
    navSections[index] = next;
    navSections[index + 1] = current;
  }
}

export function reorderNavSections(fromIndex: number, toIndex: number): void {
  if (
    fromIndex < 0 ||
    fromIndex >= navSections.length ||
    toIndex < 0 ||
    toIndex >= navSections.length ||
    fromIndex === toIndex
  ) {
    return;
  }
  const item = navSections[fromIndex];
  if (!item || LOCKED_SECTION_IDS.has(item.id)) return;
  const headerIndex = navSections.findIndex((s) => s.id === 'header');
  const footerIndex = navSections.findIndex((s) => s.id === 'footer');
  let target = toIndex;
  if (headerIndex >= 0 && target <= headerIndex) target = headerIndex + 1;
  if (footerIndex >= 0 && target >= footerIndex) target = footerIndex - 1;
  if (target === fromIndex) return;
  saveHistorySnapshot();
  navSections.splice(fromIndex, 1);
  navSections.splice(target, 0, item);
}

export function removeSection(id: string): void {
  const navItem = navSections.find((s) => s.id === id);
  if (!navItem?.isCustomPage) return;
  saveHistorySnapshot();
  const index = customBlocks.findIndex((b) => b.id === id);
  if (index !== -1) {
    customBlocks.splice(index, 1);
  }
  const navIndex = navSections.findIndex((s) => s.id === id);
  if (navIndex !== -1) {
    navSections.splice(navIndex, 1);
  }
  if (activeSectionId.value === id) {
    activeSectionId.value = '';
  }
}
