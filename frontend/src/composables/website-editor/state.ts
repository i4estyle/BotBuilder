import { reactive, ref } from 'vue';
import { createInitialState, createInitialEnState, INITIAL_NAV_SECTIONS } from './defaults';
import type {
  EditorLocale,
  ActivePage,
  ViewportMode,
  EditMode,
  CustomBlockItem,
  SectionBlockItem,
  SectionNavItem,
  ThemeSettings,
} from './types';

function readStoredLocale(): EditorLocale {
  if (typeof window === 'undefined') return 'th-TH';
  try {
    const stored = window.localStorage.getItem('botbuilder-locale');
    if (stored === 'en-US' || stored === 'th-TH') return stored;
  } catch {
    return 'th-TH';
  }
  return 'th-TH';
}

export const contentStateMap: Record<EditorLocale, ReturnType<typeof createInitialState>> = {
  'th-TH': createInitialState(),
  'en-US': createInitialEnState(),
};

const initialLocale = readStoredLocale();
export const contentState =
  initialLocale === 'en-US' ? createInitialEnState() : createInitialState();
export const editorLocale = ref<EditorLocale>(initialLocale);
export const activePage = ref<ActivePage>('home');

export const isLoading = ref(false);
export const isSaving = ref(false);
export const isUsingFallback = ref(false);
export const lastSyncedVersion = ref<number>(0);
export const hasQuizChanges = ref(false);
export const error = ref<string | null>(null);

export const customBlocks = reactive<CustomBlockItem[]>([]);
export const sectionBlocks = reactive<SectionBlockItem[]>([]);
export const ghostBlockType = ref<'text' | 'image' | 'icon' | 'shape' | null>(null);

export const activeSectionId = ref<string>('');
export const selectedBlockId = ref<string>('');
export const viewportMode = ref<ViewportMode>('desktop');
export const editMode = ref<EditMode>('view');
export const isDirty = ref(false);
export const isMobileNavOpen = ref(false);

export const themeSettings = reactive<ThemeSettings>({
  primaryColor: '#c00000',
  accentColor: '#1c871e',
  fontFamily: 'Noto Sans Thai, sans-serif',
});

export const navSections = reactive<SectionNavItem[]>([...INITIAL_NAV_SECTIONS]);

export const historyStack = ref<string[]>([]);
export const redoStack = ref<string[]>([]);
export const maxHistory = 40;
