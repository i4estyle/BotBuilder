import type { ComputedRef, Ref } from 'vue';

export type LoadingLocale = 'th-TH' | 'en-US';

export type LoadingPhase = 'idle' | 'loading' | 'completing' | 'done';

export type LoadingStepStatus = 'pending' | 'active' | 'completed';

export interface LoadingStepConfig {
  code: string;
  threshold: number;
  shortLabelTh: string;
  shortLabelEn: string;
  labelTh: string;
  labelEn: string;
}

export interface LoadingMilestone {
  code: string;
  shortLabel: string;
  detailLabel: string;
  threshold: number;
  status: LoadingStepStatus;
}

export interface LoadingMotionConfig {
  pointerLerp: number;
  maxTiltDeg: number;
  spotlightRadiusPx: number;
}

export interface LoadingThemeConfig {
  backdropColor: string;
  surfaceElevated: string;
  surfaceMuted: string;
  borderSubtle: string;
  brandGreen: string;
  brandGreenBright: string;
  brandRed: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  barFillGradient: string;
  gridLineColor: string;
  spotlightColor: string;
  completedBorderColor: string;
  sheenColor: string;
  frameShadow: string;
}

export interface LoadingConfig {
  title: string;
  kicker: string;
  badgeTextTh: string;
  badgeTextEn: string;
  statusLiveTh: string;
  statusLiveEn: string;
  ariaLabelTh: string;
  ariaLabelEn: string;
  progressAriaLabelTh: string;
  progressAriaLabelEn: string;
  localeStorageKey: string;
  defaultLocale: LoadingLocale;
  minDurationMs: number;
  maxTimeoutMs: number;
  completionDurationMs: number;
  fadeDurationMs: number;
  waitingProgress: number;
  contentRoutes: readonly string[];
  logoAssetKey: string;
  motion: LoadingMotionConfig;
  theme: LoadingThemeConfig;
  steps: readonly LoadingStepConfig[];
}

export interface UseAppLoadingReturn {
  surfaceRef: Ref<HTMLElement | null>;
  currentProgress: Ref<number>;
  roundedProgress: ComputedRef<number>;
  formattedPercent: ComputedRef<string>;
  phase: Ref<LoadingPhase>;
  isVisible: Ref<boolean>;
  locale: Ref<LoadingLocale>;
  badgeText: ComputedRef<string>;
  statusLiveText: ComputedRef<string>;
  ariaLabel: ComputedRef<string>;
  progressAriaLabel: ComputedRef<string>;
  displayedStepLabel: ComputedRef<string>;
  isPreviewingStep: ComputedRef<boolean>;
  hoveredStepCode: Ref<string | null>;
  milestones: ComputedRef<readonly LoadingMilestone[]>;
  fadeDurationMs: number;
  setHoveredStep: (code: string | null) => void;
  handlePointerMove: (event: PointerEvent) => void;
  handlePointerLeave: () => void;
}
