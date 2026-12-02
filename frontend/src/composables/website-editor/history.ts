import { computed } from 'vue';
import {
  contentState,
  activePage,
  customBlocks,
  sectionBlocks,
  navSections,
  historyStack,
  redoStack,
  maxHistory,
} from './state';
import { styleOverrides } from './style-overrides';

const SECTION_KEYS = [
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

export function getFullSnapshotString(): string {
  const payload: Record<string, unknown> = {
    activePage: activePage.value,
    customBlocks,
    sectionBlocks,
    navSections,
    styleOverrides,
  };
  for (const key of SECTION_KEYS) {
    payload[key] = contentState[key];
  }
  return JSON.stringify(payload);
}

export function clearHistory(): void {
  historyStack.value = [];
  redoStack.value = [];
}

export function saveHistorySnapshot(): void {
  const currentSnapshot = getFullSnapshotString();

  if (
    historyStack.value.length > 0 &&
    historyStack.value[historyStack.value.length - 1] === currentSnapshot
  ) {
    return;
  }

  historyStack.value.push(currentSnapshot);
  if (historyStack.value.length > maxHistory) {
    historyStack.value.shift();
  }
  redoStack.value = [];
}

export const canUndo = computed((): boolean => historyStack.value.length > 0);
export const canRedo = computed((): boolean => redoStack.value.length > 0);

export function applySnapshot(snapshotStr: string): void {
  try {
    const data = JSON.parse(snapshotStr) as Record<string, unknown>;
    for (const key of SECTION_KEYS) {
      const val = data[key];
      if (val && typeof val === 'object') {
        Object.assign(contentState[key], val);
      }
    }
    if (Array.isArray(data.customBlocks)) {
      customBlocks.splice(0, customBlocks.length, ...data.customBlocks);
    }
    if (Array.isArray(data.sectionBlocks)) {
      sectionBlocks.splice(0, sectionBlocks.length, ...data.sectionBlocks);
    }
    if (Array.isArray(data.navSections)) {
      navSections.splice(0, navSections.length, ...data.navSections);
    }
    if (data.styleOverrides && typeof data.styleOverrides === 'object') {
      for (const key of Object.keys(styleOverrides)) delete styleOverrides[key];
      Object.assign(styleOverrides, data.styleOverrides);
    }
    if (typeof data.activePage === 'string') {
      activePage.value = data.activePage as typeof activePage.value;
    }
  } catch (err) {
    console.error('Failed to parse snapshot:', err);
  }
}

export function undo(): void {
  if (historyStack.value.length === 0) return;
  const current = getFullSnapshotString();
  redoStack.value.push(current);

  const prev = historyStack.value.pop();
  if (prev) {
    applySnapshot(prev);
  }
}

export function redo(): void {
  if (redoStack.value.length === 0) return;
  const current = getFullSnapshotString();
  historyStack.value.push(current);

  const next = redoStack.value.pop();
  if (next) {
    applySnapshot(next);
  }
}
