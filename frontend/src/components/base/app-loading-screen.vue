<template>
  <aside
    v-if="isVisible"
    ref="surfaceRef"
    class="bb-loading-screen"
    :class="{ 'bb-loading-screen--exit': phase === 'completing' }"
    :style="screenStyle"
    :aria-busy="phase === 'loading'"
    :aria-label="ariaLabel"
    @pointermove.passive="handlePointerMove"
    @pointerleave="handlePointerLeave"
  >
    <section class="bb-loading-ambient" aria-hidden="true">
      <span class="bb-loading-blob bb-loading-blob--green" />
      <span class="bb-loading-blob bb-loading-blob--red" />
      <span class="bb-loading-blob bb-loading-blob--green-soft" />
    </section>

    <section class="bb-loader" :style="progressStyle">
      <figure class="bb-loader-emblem">
        <span class="bb-loader-emblem__floor" aria-hidden="true" />
        <section class="bb-loader-emblem__rig">
          <svg class="bb-loader-emblem__arc" viewBox="0 0 212 212" aria-hidden="true">
            <defs>
              <linearGradient :id="arcGradientId" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" :stop-color="LOADING_CONFIG.theme.brandRed" />
                <stop offset="55%" :stop-color="LOADING_CONFIG.theme.brandGreen" />
                <stop offset="100%" :stop-color="LOADING_CONFIG.theme.brandGreenBright" />
              </linearGradient>
            </defs>
            <circle
              class="bb-loader-emblem__arc-track"
              cx="106"
              cy="106"
              :r="LOADING_CONFIG.motion.ringRadius"
            />
            <circle
              class="bb-loader-emblem__arc-fill"
              cx="106"
              cy="106"
              :r="LOADING_CONFIG.motion.ringRadius"
              :stroke="`url(#${arcGradientId})`"
              :stroke-dasharray="LOADING_CONFIG.motion.ringCircumference"
              :stroke-dashoffset="ringDashOffset"
            />
          </svg>

          <span class="bb-loader-emblem__ring bb-loader-emblem__ring--outer" aria-hidden="true" />
          <span class="bb-loader-emblem__ring bb-loader-emblem__ring--inner" aria-hidden="true" />

          <span class="bb-loader-emblem__disc">
            <img
              class="bb-loader-emblem__logo"
              :src="LOADING_CONFIG.logoAssetKey"
              :alt="LOADING_CONFIG.title"
              decoding="sync"
              fetchpriority="high"
            />
          </span>
        </section>
      </figure>

      <section class="bb-loader-info">
        <p
          class="bb-loader-info__message"
          :class="{ 'bb-loader-info__message--preview': isPreviewingStep }"
          aria-live="polite"
        >
          {{ displayedStepLabel }}
        </p>
        <p class="bb-loader-info__subtitle">{{ badgeText }}</p>

        <section
          class="bb-loader-meter"
          role="progressbar"
          :aria-label="progressAriaLabel"
          :aria-valuemin="0"
          :aria-valuemax="100"
          :aria-valuenow="roundedProgress"
        >
          <span class="bb-loader-meter__track">
            <span class="bb-loader-meter__fill" />
          </span>
          <span class="bb-loader-meter__percent">{{ formattedPercent }}%</span>
        </section>

        <ol class="bb-loader-dots" :aria-label="progressAriaLabel">
          <li
            v-for="milestone in milestones"
            :key="milestone.code"
            class="bb-loader-dot"
            :class="[
              `bb-loader-dot--${milestone.status}`,
              { 'bb-loader-dot--hovered': hoveredStepCode === milestone.code },
            ]"
            tabindex="0"
            @mouseenter="setHoveredStep(milestone.code)"
            @mouseleave="setHoveredStep(null)"
            @focus="setHoveredStep(milestone.code)"
            @blur="setHoveredStep(null)"
          >
            <span class="bb-loader-dot__pip" aria-hidden="true" />
            <span class="bb-loader-dot__label">{{ milestone.shortLabel }}</span>
          </li>
        </ol>
      </section>
    </section>
  </aside>
</template>

<script setup lang="ts">
import { computed, useId } from 'vue';
import { LOADING_CONFIG } from '@/constants/loading-constants';
import { useAppLoading } from '@/composables/use-app-loading';

const {
  surfaceRef,
  currentProgress,
  roundedProgress,
  formattedPercent,
  ringDashOffset,
  phase,
  isVisible,
  badgeText,
  ariaLabel,
  progressAriaLabel,
  displayedStepLabel,
  isPreviewingStep,
  hoveredStepCode,
  milestones,
  fadeDurationMs,
  setHoveredStep,
  handlePointerMove,
  handlePointerLeave,
} = useAppLoading();

const arcGradientId = `${useId()}-arc-gradient`;

const screenStyle: Record<string, string> = {
  '--loader-fade': `${fadeDurationMs}ms`,
  '--loader-bg': LOADING_CONFIG.theme.backdropColor,
  '--loader-overlay': LOADING_CONFIG.theme.backdropOverlay,
  '--loader-medallion': LOADING_CONFIG.theme.medallionSurface,
  '--loader-medallion-border': LOADING_CONFIG.theme.medallionBorder,
  '--loader-medallion-shadow': LOADING_CONFIG.theme.medallionShadow,
  '--loader-medallion-hover-shadow': LOADING_CONFIG.theme.medallionHoverShadow,
  '--loader-medallion-inset': LOADING_CONFIG.theme.medallionInsetHighlight,
  '--loader-floor-shadow': LOADING_CONFIG.theme.floorShadow,
  '--loader-green': LOADING_CONFIG.theme.brandGreen,
  '--loader-green-soft': LOADING_CONFIG.theme.brandGreenSoft,
  '--loader-green-bright': LOADING_CONFIG.theme.brandGreenBright,
  '--loader-red': LOADING_CONFIG.theme.brandRed,
  '--loader-red-soft': LOADING_CONFIG.theme.brandRedSoft,
  '--loader-ink': LOADING_CONFIG.theme.textPrimary,
  '--loader-secondary': LOADING_CONFIG.theme.textSecondary,
  '--loader-muted': LOADING_CONFIG.theme.textMuted,
  '--loader-track': LOADING_CONFIG.theme.trackColor,
  '--loader-gradient': LOADING_CONFIG.theme.barFillGradient,
  '--loader-blob-green': LOADING_CONFIG.theme.blobGreen,
  '--loader-blob-red': LOADING_CONFIG.theme.blobRed,
  '--loader-spotlight': LOADING_CONFIG.theme.spotlightColor,
  '--loader-sheen': LOADING_CONFIG.theme.sheenColor,
  '--loader-dot-hover-shadow': LOADING_CONFIG.theme.dotHoverShadow,
  '--loader-dot-active-shadow': LOADING_CONFIG.theme.dotActiveShadow,
  '--loader-spotlight-radius': `${LOADING_CONFIG.motion.spotlightRadiusPx}px`,
};

const progressStyle = computed((): Record<string, string> => ({
  '--loader-scale': String(currentProgress.value / 100),
}));
</script>

<style lang="scss">
html {
  scrollbar-gutter: stable;
}

html.bb-loading-active,
html.bb-loading-active body {
  overflow: hidden;
  overscroll-behavior: none;
}
</style>

<style scoped lang="scss">
$_grain: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");

.bb-loading-screen {
  position: fixed;
  inset: 0;
  z-index: 99999;
  isolation: isolate;
  display: grid;
  place-items: center;
  overflow: hidden;
  padding: max(24px, env(safe-area-inset-top)) max(24px, env(safe-area-inset-right))
    max(24px, env(safe-area-inset-bottom)) max(24px, env(safe-area-inset-left));
  background: var(--loader-overlay);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  font-family: 'Sarabun', 'Noto Sans Thai', sans-serif;
  transition:
    opacity var(--loader-fade) cubic-bezier(0.22, 1, 0.36, 1),
    transform var(--loader-fade) cubic-bezier(0.22, 1, 0.36, 1);

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    background: radial-gradient(
      var(--loader-spotlight-radius) circle at var(--pointer-x, 50%) var(--pointer-y, 50%),
      var(--loader-spotlight),
      transparent 72%
    );
    opacity: var(--pointer-opacity, 0);
    pointer-events: none;
    transition: opacity 240ms ease;
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    background-image: $_grain;
    background-size: 220px 220px;
    opacity: 0.028;
    mix-blend-mode: multiply;
    pointer-events: none;
  }

  &--exit {
    opacity: 0;
    transform: scale(1.03);
    pointer-events: none;

    .bb-loader-emblem__rig {
      transform: perspective(1000px) scale(1.08);
      transition: transform var(--loader-fade) cubic-bezier(0.22, 1, 0.36, 1);
    }
  }
}

.bb-loading-ambient {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  background: var(--loader-bg);
  pointer-events: none;
}

.bb-loading-blob {
  position: absolute;
  border-radius: 9999px;
  filter: blur(72px);
  will-change: transform;

  &--green {
    top: -12%;
    left: -8%;
    width: clamp(280px, 42vw, 520px);
    height: clamp(280px, 42vw, 520px);
    background: var(--loader-blob-green);
    transform: translate3d(calc(var(--shift-x, 0px) * -0.9), calc(var(--shift-y, 0px) * -0.9), 0);
  }

  &--red {
    right: -10%;
    bottom: -14%;
    width: clamp(260px, 38vw, 480px);
    height: clamp(260px, 38vw, 480px);
    background: var(--loader-blob-red);
    transform: translate3d(calc(var(--shift-x, 0px) * 1.1), calc(var(--shift-y, 0px) * 1.1), 0);
  }

  &--green-soft {
    top: 48%;
    left: 56%;
    width: clamp(220px, 30vw, 380px);
    height: clamp(220px, 30vw, 380px);
    background: var(--loader-blob-green);
    opacity: 0.55;
    transform: translate3d(
      calc(-50% + var(--shift-x, 0px) * 0.5),
      calc(-50% + var(--shift-y, 0px) * 0.5),
      0
    );
  }
}

.bb-loader {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28px;
  width: min(520px, 100%);
}

.bb-loader-emblem {
  position: relative;
  display: grid;
  place-items: center;
  width: clamp(188px, 44vw, 224px);
  height: clamp(188px, 44vw, 224px);
  margin: 0;
  cursor: pointer;

  &:hover {
    .bb-loader-emblem__disc {
      transform: translateZ(26px) scale(1.045);
      box-shadow: var(--loader-medallion-hover-shadow), var(--loader-medallion-inset);

      &::after {
        animation: bb-medallion-sheen 720ms cubic-bezier(0.22, 1, 0.36, 1);
      }
    }

    .bb-loader-emblem__floor {
      transform: translate3d(calc(var(--shift-x, 0px) * -0.35), 0, 0) scaleX(0.88);
      opacity: 0.72;
    }

    .bb-loader-emblem__ring--outer {
      border-top-color: var(--loader-green-bright);
    }
  }
}

.bb-loader-emblem__floor {
  position: absolute;
  bottom: -16px;
  width: 66%;
  height: 18px;
  border-radius: 50%;
  background: var(--loader-floor-shadow);
  filter: blur(6px);
  transform: translate3d(calc(var(--shift-x, 0px) * -0.35), 0, 0);
  transition:
    transform 280ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 280ms ease;
  pointer-events: none;
}

.bb-loader-emblem__rig {
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transform: perspective(1000px) rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg));
  will-change: transform;
}

.bb-loader-emblem__arc {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transform: translateZ(4px) rotate(-90deg);
  pointer-events: none;
}

.bb-loader-emblem__arc-track {
  fill: none;
  stroke: var(--loader-track);
  stroke-width: 2.5;
}

.bb-loader-emblem__arc-fill {
  fill: none;
  stroke-width: 3.5;
  stroke-linecap: round;
}

.bb-loader-emblem__ring {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;

  &--outer {
    width: 86%;
    height: 86%;
    border: 3.5px solid var(--loader-green-soft);
    border-top-color: var(--loader-green);
    transform: translateZ(10px);
    animation: bb-spin-outer 1.35s cubic-bezier(0.5, 0, 0.5, 1) infinite;
    transition: border-top-color 220ms ease;
  }

  &--inner {
    width: 72%;
    height: 72%;
    border: 3px solid var(--loader-red-soft);
    border-bottom-color: var(--loader-red);
    transform: translateZ(14px);
    animation: bb-spin-inner 0.95s cubic-bezier(0.5, 0, 0.5, 1) infinite reverse;
  }
}

.bb-loader-emblem__disc {
  position: relative;
  display: grid;
  place-items: center;
  width: 60%;
  height: 60%;
  padding: 18px;
  border: 1px solid var(--loader-medallion-border);
  border-radius: 50%;
  background: var(--loader-medallion);
  box-shadow: var(--loader-medallion-shadow), var(--loader-medallion-inset);
  overflow: hidden;
  transform: translateZ(20px);
  transform-style: preserve-3d;
  transition:
    transform 280ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 280ms cubic-bezier(0.22, 1, 0.36, 1);

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(115deg, transparent 18%, var(--loader-sheen) 50%, transparent 82%);
    transform: translateX(-130%);
    pointer-events: none;
  }
}

.bb-loader-emblem__logo {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
  transform: translateZ(12px);
  animation: bb-logo-breathe 2.4s ease-in-out infinite;
}

.bb-loader-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  width: 100%;
  text-align: center;
}

.bb-loader-info__message {
  margin: 0;
  min-height: 1.5em;
  color: var(--loader-ink);
  font-size: clamp(1.05rem, 2.5vw, 1.25rem);
  font-weight: 700;
  letter-spacing: 0.015em;
  line-height: 1.45;
  transition: color 180ms ease;

  &--preview {
    color: var(--loader-green);
  }
}

.bb-loader-info__subtitle {
  margin: 0;
  color: var(--loader-secondary);
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  line-height: 1.4;
}

.bb-loader-meter {
  display: flex;
  align-items: center;
  gap: 12px;
  width: min(280px, 100%);
  margin-top: 4px;
}

.bb-loader-meter__track {
  position: relative;
  flex: 1 1 auto;
  height: 4px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--loader-track);
}

.bb-loader-meter__fill {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: inherit;
  background: var(--loader-gradient);
  transform: scaleX(var(--loader-scale, 0));
  transform-origin: left center;
  will-change: transform;
}

.bb-loader-meter__percent {
  flex: none;
  min-width: 4ch;
  color: var(--loader-ink);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.8rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  text-align: right;
}

.bb-loader-dots {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin: 6px 0 0;
  padding: 0;
  list-style: none;
}

.bb-loader-dot {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 11px;
  border: 1px solid var(--loader-medallion-border);
  border-radius: 999px;
  background: var(--loader-overlay);
  color: var(--loader-muted);
  font-size: 0.78rem;
  font-weight: 600;
  line-height: 1.2;
  cursor: pointer;
  transition:
    transform 200ms cubic-bezier(0.22, 1, 0.36, 1),
    border-color 180ms ease,
    color 180ms ease,
    box-shadow 200ms ease;

  &:hover,
  &:focus-visible {
    outline: none;
    color: var(--loader-ink);
    border-color: var(--loader-green);
    transform: translateY(-2px);
    box-shadow: var(--loader-dot-hover-shadow);
  }

  &--completed {
    color: var(--loader-green);
    border-color: var(--loader-green-soft);

    .bb-loader-dot__pip {
      background: var(--loader-green);
      border-color: var(--loader-green);
    }
  }

  &--active {
    color: var(--loader-ink);
    border-color: var(--loader-red);
    box-shadow: var(--loader-dot-active-shadow);

    .bb-loader-dot__pip {
      background: var(--loader-red);
      border-color: var(--loader-red);
      animation: bb-pip-pulse 1.5s ease-in-out infinite;
    }
  }
}

.bb-loader-dot__pip {
  width: 6px;
  height: 6px;
  border: 1.5px solid var(--loader-muted);
  border-radius: 50%;
  background: transparent;
  transition:
    background-color 180ms ease,
    border-color 180ms ease;
}

@keyframes bb-spin-outer {
  from {
    transform: translateZ(10px) rotate(0deg);
  }
  to {
    transform: translateZ(10px) rotate(360deg);
  }
}

@keyframes bb-spin-inner {
  from {
    transform: translateZ(14px) rotate(0deg);
  }
  to {
    transform: translateZ(14px) rotate(360deg);
  }
}

@keyframes bb-logo-breathe {
  0%,
  100% {
    transform: translateZ(12px) scale(1);
    opacity: 1;
  }
  50% {
    transform: translateZ(12px) scale(1.04);
    opacity: 0.92;
  }
}

@keyframes bb-medallion-sheen {
  from {
    transform: translateX(-130%);
  }
  to {
    transform: translateX(130%);
  }
}

@keyframes bb-pip-pulse {
  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.45;
    transform: scale(0.8);
  }
}

@media (max-height: 540px) {
  .bb-loader {
    gap: 18px;
  }

  .bb-loader-emblem {
    width: 152px;
    height: 152px;
  }

  .bb-loader-dots {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .bb-loading-screen,
  .bb-loader-emblem__disc,
  .bb-loader-emblem__floor,
  .bb-loader-dot {
    transition: none;
  }

  .bb-loading-screen::before {
    display: none;
  }

  .bb-loader-emblem__ring--outer,
  .bb-loader-emblem__ring--inner,
  .bb-loader-emblem__logo,
  .bb-loader-dot--active .bb-loader-dot__pip,
  .bb-loader-emblem:hover .bb-loader-emblem__disc::after {
    animation: none;
  }
}
</style>
