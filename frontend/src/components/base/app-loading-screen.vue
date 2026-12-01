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
    <span class="bb-loading-curtain bb-loading-curtain--top" aria-hidden="true" />
    <span class="bb-loading-curtain bb-loading-curtain--bottom" aria-hidden="true" />
    <span class="bb-loading-seam" aria-hidden="true" />

    <section class="bb-loader">
      <figure class="bb-loader-emblem">
        <span class="bb-loader-emblem__halo" aria-hidden="true" />
        <span class="bb-loader-emblem__floor" aria-hidden="true" />

        <section class="bb-loader-emblem__rig">
          <svg class="bb-loader-emblem__arc" viewBox="0 0 128 128" aria-hidden="true">
            <defs>
              <linearGradient :id="arcGradientId" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" :stop-color="LOADING_CONFIG.theme.brandRed" />
                <stop offset="56%" :stop-color="LOADING_CONFIG.theme.brandGreen" />
                <stop offset="100%" :stop-color="LOADING_CONFIG.theme.brandGreenBright" />
              </linearGradient>
            </defs>
            <circle
              class="bb-loader-emblem__arc-track"
              cx="64"
              cy="64"
              :r="LOADING_CONFIG.motion.ringRadius"
            />
            <circle
              class="bb-loader-emblem__arc-fill"
              cx="64"
              cy="64"
              :r="LOADING_CONFIG.motion.ringRadius"
              :stroke="`url(#${arcGradientId})`"
              :stroke-dasharray="LOADING_CONFIG.motion.ringCircumference"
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
        <p class="bb-loader-info__kicker">{{ LOADING_CONFIG.kicker }}</p>

        <Transition name="bb-step-fade" mode="out-in">
          <p :key="currentStepIndex" class="bb-loader-info__message" aria-live="polite">
            {{ currentStepLabel }}
          </p>
        </Transition>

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
      </section>
    </section>
  </aside>
</template>

<script setup lang="ts">
import { useId } from 'vue';
import { LOADING_CONFIG } from '@/constants/loading-constants';
import { useAppLoading } from '@/composables/use-app-loading';

const {
  surfaceRef,
  roundedProgress,
  formattedPercent,
  phase,
  isVisible,
  currentStepIndex,
  currentStepLabel,
  badgeText,
  ariaLabel,
  progressAriaLabel,
  curtainDelayMs,
  curtainDurationMs,
  seamDurationMs,
  handlePointerMove,
  handlePointerLeave,
} = useAppLoading();

const arcGradientId = `${useId()}-arc-gradient`;

const screenStyle: Record<string, string> = {
  '--loader-curtain-delay': `${curtainDelayMs}ms`,
  '--loader-curtain-duration': `${curtainDurationMs}ms`,
  '--loader-seam-duration': `${seamDurationMs}ms`,
  '--loader-bg-solid': LOADING_CONFIG.theme.backdropBase,
  '--loader-curtain-top': LOADING_CONFIG.theme.curtainTopSurface,
  '--loader-curtain-bottom': LOADING_CONFIG.theme.curtainBottomSurface,
  '--loader-curtain-edge': LOADING_CONFIG.theme.curtainEdgeColor,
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
  '--loader-track': LOADING_CONFIG.theme.trackColor,
  '--loader-gradient': LOADING_CONFIG.theme.barFillGradient,
  '--loader-bar-shimmer': LOADING_CONFIG.theme.barShimmerGradient,
  '--loader-sheen': LOADING_CONFIG.theme.sheenColor,
  '--loader-halo': LOADING_CONFIG.theme.haloColor,
  '--ring-offset': String(LOADING_CONFIG.motion.ringCircumference),
  '--loader-scale': '0',
};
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
.bb-loading-screen {
  position: fixed;
  inset: 0;
  z-index: 99999;
  isolation: isolate;
  contain: layout paint style;
  display: grid;
  place-items: center;
  overflow: hidden;
  padding: max(24px, env(safe-area-inset-top)) max(24px, env(safe-area-inset-right))
    max(24px, env(safe-area-inset-bottom)) max(24px, env(safe-area-inset-left));
  font-family: 'Sarabun', 'Noto Sans Thai', sans-serif;

  &--exit {
    pointer-events: none;

    .bb-loader {
      opacity: 0;
      transform: translate3d(0, -14px, 0) scale(0.95);
    }

    .bb-loading-seam {
      opacity: 0;
      transform: scaleX(1);
    }

    .bb-loading-curtain--top {
      transform: translate3d(0, -102%, 0);
      border-bottom-color: var(--loader-curtain-edge);
    }

    .bb-loading-curtain--bottom {
      transform: translate3d(0, 102%, 0);
      border-top-color: var(--loader-curtain-edge);
    }

    .bb-loader-meter__fill::after {
      animation: none;
    }
  }
}

.bb-loading-curtain {
  position: absolute;
  left: 0;
  right: 0;
  z-index: 0;
  height: calc(50% + 2px);
  background-color: var(--loader-bg-solid);
  pointer-events: none;
  will-change: transform;
  transition:
    transform var(--loader-curtain-duration) cubic-bezier(0.76, 0, 0.24, 1)
      var(--loader-curtain-delay),
    border-color 140ms ease var(--loader-curtain-delay);

  &--top {
    top: 0;
    background-image: var(--loader-curtain-top);
    border-bottom: 1px solid transparent;
    transform: translate3d(0, 0, 0);
  }

  &--bottom {
    bottom: 0;
    background-image: var(--loader-curtain-bottom);
    border-top: 1px solid transparent;
    transform: translate3d(0, 0, 0);
  }
}

.bb-loading-seam {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  z-index: 1;
  height: 2px;
  margin-top: -1px;
  background: var(--loader-gradient);
  opacity: 0.9;
  transform: scaleX(0);
  transform-origin: center center;
  pointer-events: none;
  will-change: transform, opacity;
  transition:
    transform var(--loader-seam-duration) cubic-bezier(0.22, 1, 0.36, 1),
    opacity 160ms ease var(--loader-curtain-delay);
}

.bb-loader {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  width: min(360px, 100%);
  transition:
    opacity 200ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
  will-change: opacity, transform;
}

.bb-loader-emblem {
  position: relative;
  display: grid;
  place-items: center;
  width: 128px;
  height: 128px;
  margin: 0;
  cursor: pointer;

  &:hover {
    .bb-loader-emblem__disc {
      transform: translate3d(0, -2px, 0) scale(1.06);
      box-shadow: var(--loader-medallion-hover-shadow), var(--loader-medallion-inset);

      &::after {
        animation: bb-medallion-sheen 640ms cubic-bezier(0.22, 1, 0.36, 1);
      }
    }

    .bb-loader-emblem__floor {
      transform: scaleX(0.84);
      opacity: 0.65;
    }

    .bb-loader-emblem__halo {
      transform: scale(1.12);
      opacity: 1;
    }

    .bb-loader-emblem__ring--outer {
      border-top-color: var(--loader-green-bright);
    }
  }
}

.bb-loader-emblem__halo {
  position: absolute;
  inset: -14px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--loader-halo) 0%, transparent 68%);
  opacity: 0.55;
  transform: scale(0.96);
  transition:
    transform 280ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 280ms ease;
  pointer-events: none;
}

.bb-loader-emblem__floor {
  position: absolute;
  bottom: -14px;
  width: 68%;
  height: 14px;
  border-radius: 50%;
  background: var(--loader-floor-shadow);
  transition:
    transform 260ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 260ms ease;
  pointer-events: none;
}

.bb-loader-emblem__rig {
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  transform: perspective(720px) rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg));
  will-change: transform;
}

.bb-loader-emblem__arc {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
  pointer-events: none;
}

.bb-loader-emblem__arc-track {
  fill: none;
  stroke: var(--loader-track);
  stroke-width: 2;
}

.bb-loader-emblem__arc-fill {
  fill: none;
  stroke-width: 2.75;
  stroke-linecap: round;
  stroke-dashoffset: var(--ring-offset);
}

.bb-loader-emblem__ring {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  will-change: transform;

  &--outer {
    width: 86%;
    height: 86%;
    border: 2.5px solid var(--loader-green-soft);
    border-top-color: var(--loader-green);
    animation: bb-spin 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite;
    transition: border-top-color 200ms ease;
  }

  &--inner {
    width: 74%;
    height: 74%;
    border: 2px solid var(--loader-red-soft);
    border-bottom-color: var(--loader-red);
    animation: bb-spin 0.85s cubic-bezier(0.5, 0, 0.5, 1) infinite reverse;
  }
}

.bb-loader-emblem__disc {
  position: relative;
  display: grid;
  place-items: center;
  width: 62%;
  height: 62%;
  padding: 9px;
  border: 1px solid var(--loader-medallion-border);
  border-radius: 50%;
  background: var(--loader-medallion);
  box-shadow: var(--loader-medallion-shadow), var(--loader-medallion-inset);
  overflow: hidden;
  transition:
    transform 260ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 260ms cubic-bezier(0.22, 1, 0.36, 1);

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
  animation: bb-logo-breathe 2.2s ease-in-out infinite;
  will-change: transform, opacity;
}

.bb-loader-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  width: 100%;
  text-align: center;
}

.bb-loader-info__kicker {
  margin: 0;
  color: var(--loader-green);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.22em;
  line-height: 1.2;
}

.bb-loader-info__message {
  margin: 0;
  min-height: 1.45em;
  color: var(--loader-ink);
  font-size: clamp(1rem, 2.4vw, 1.125rem);
  font-weight: 700;
  letter-spacing: 0.01em;
  line-height: 1.45;
}

.bb-loader-info__subtitle {
  margin: 0;
  color: var(--loader-secondary);
  font-size: 0.82rem;
  font-weight: 500;
  line-height: 1.4;
}

.bb-loader-meter {
  display: flex;
  align-items: center;
  gap: 10px;
  width: min(240px, 100%);
  margin-top: 6px;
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
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: inherit;
  background: var(--loader-gradient);
  transform: translate3d(calc((var(--loader-scale) - 1) * 100%), 0, 0);
  will-change: transform;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    width: 45%;
    background: var(--loader-bar-shimmer);
    animation: bb-bar-shimmer 1.15s cubic-bezier(0.4, 0, 0.2, 1) infinite;
    will-change: transform;
  }
}

.bb-loader-meter__percent {
  flex: none;
  min-width: 3.8ch;
  color: var(--loader-ink);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.76rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  text-align: right;
}

.bb-step-fade-enter-active,
.bb-step-fade-leave-active {
  transition:
    opacity 160ms ease,
    transform 160ms cubic-bezier(0.22, 1, 0.36, 1);
}

.bb-step-fade-enter-from {
  opacity: 0;
  transform: translateY(4px);
}

.bb-step-fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

@keyframes bb-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes bb-logo-breathe {
  0%,
  100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.045);
    opacity: 0.9;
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

@keyframes bb-bar-shimmer {
  from {
    transform: translate3d(-110%, 0, 0);
  }
  to {
    transform: translate3d(260%, 0, 0);
  }
}

@media (max-height: 480px) {
  .bb-loader {
    gap: 16px;
  }

  .bb-loader-emblem {
    width: 104px;
    height: 104px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .bb-loading-curtain,
  .bb-loading-seam,
  .bb-loader,
  .bb-loader-emblem__disc,
  .bb-loader-emblem__floor,
  .bb-loader-emblem__halo,
  .bb-step-fade-enter-active,
  .bb-step-fade-leave-active {
    transition: none;
  }

  .bb-loader-emblem__ring--outer,
  .bb-loader-emblem__ring--inner,
  .bb-loader-emblem__logo,
  .bb-loader-meter__fill::after,
  .bb-loader-emblem:hover .bb-loader-emblem__disc::after {
    animation: none;
  }
}
</style>
