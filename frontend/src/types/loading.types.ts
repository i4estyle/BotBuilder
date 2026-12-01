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
  maxShiftPx: number;
  spotlightRadiusPx: number;
  ringRadius: number;
  ringCircumference: number;
}

export interface LoadingThemeConfig {
  backdropColor: string;
  backdropOverlay: string;
  medallionSurface: string;
  medallionBorder: string;
  medallionShadow: string;
  medallionHoverShadow: string;
  medallionInsetHighlight: string;
  floorShadow: string;
  brandGreen: string;
  brandGreenSoft: string;
  brandGreenBright: string;
  brandRed: string;
  brandRedSoft: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  trackColor: string;
  barFillGradient: string;
  blobGreen: string;
  blobRed: string;
  spotlightColor: string;
  sheenColor: string;
  dotHoverShadow: string;
  dotActiveShadow: string;
}

export interface LoadingConfig {
  title: string;
  badgeTextTh: string;
  badgeTextEn: string;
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
  ringDashOffset: ComputedRef<number>;
  phase: Ref<LoadingPhase>;
  isVisible: Ref<boolean>;
  locale: Ref<LoadingLocale>;
  badgeText: ComputedRef<string>;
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
