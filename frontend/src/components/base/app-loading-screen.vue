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
    <section class="bb-loader-frame" :style="progressStyle">
      <header class="bb-loader-header">
        <figure class="bb-loader-brand">
          <img
            class="bb-loader-brand__logo"
            :src="LOADING_CONFIG.logoAssetKey"
            :alt="LOADING_CONFIG.title"
            decoding="sync"
            fetchpriority="high"
          />
        </figure>

        <section class="bb-loader-meta">
          <span class="bb-loader-meta__badge">{{ badgeText }}</span>
          <span class="bb-loader-meta__status">
            <span class="bb-loader-meta__dot" aria-hidden="true" />
            <span>{{ statusLiveText }}</span>
          </span>
        </section>
      </header>

      <section class="bb-loader-stage">
        <section class="bb-loader-copy">
          <span class="bb-loader-copy__rule" aria-hidden="true" />
          <p class="bb-loader-copy__kicker">{{ LOADING_CONFIG.kicker }}</p>
          <p
            class="bb-loader-copy__message"
            :class="{ 'bb-loader-copy__message--preview': isPreviewingStep }"
            aria-live="polite"
          >
            {{ displayedStepLabel }}
          </p>
        </section>

        <figure class="bb-loader-counter" aria-hidden="true">
          <span class="bb-loader-counter__value">{{ formattedPercent }}</span>
          <span class="bb-loader-counter__unit">%</span>
        </figure>
      </section>

      <section
        class="bb-loader-progress"
        role="progressbar"
        :aria-label="progressAriaLabel"
        :aria-valuemin="0"
        :aria-valuemax="100"
        :aria-valuenow="roundedProgress"
      >
        <span class="bb-loader-progress__track">
          <span class="bb-loader-progress__fill" />
        </span>
      </section>

      <ol class="bb-loader-steps" :aria-label="progressAriaLabel">
        <li
          v-for="milestone in milestones"
          :key="milestone.code"
          class="bb-loader-step"
          :class="[
            `bb-loader-step--${milestone.status}`,
            { 'bb-loader-step--hovered': hoveredStepCode === milestone.code },
          ]"
          tabindex="0"
          @mouseenter="setHoveredStep(milestone.code)"
          @mouseleave="setHoveredStep(null)"
          @focus="setHoveredStep(milestone.code)"
          @blur="setHoveredStep(null)"
        >
          <span class="bb-loader-step__head">
            <span class="bb-loader-step__code">{{ milestone.code }}</span>
            <span class="bb-loader-step__indicator" aria-hidden="true" />
          </span>
          <span class="bb-loader-step__label">{{ milestone.shortLabel }}</span>
        </li>
      </ol>
    </section>
  </aside>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { LOADING_CONFIG } from '@/constants/loading-constants';
import { useAppLoading } from '@/composables/use-app-loading';

const {
  surfaceRef,
  currentProgress,
  roundedProgress,
  formattedPercent,
  phase,
  isVisible,
  badgeText,
  statusLiveText,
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

const screenStyle: Record<string, string> = {
  '--loader-fade': `${fadeDurationMs}ms`,
  '--loader-bg': LOADING_CONFIG.theme.backdropColor,
  '--loader-surface': LOADING_CONFIG.theme.surfaceElevated,
  '--loader-muted-bg': LOADING_CONFIG.theme.surfaceMuted,
  '--loader-border': LOADING_CONFIG.theme.borderSubtle,
  '--loader-green': LOADING_CONFIG.theme.brandGreen,
  '--loader-green-bright': LOADING_CONFIG.theme.brandGreenBright,
  '--loader-red': LOADING_CONFIG.theme.brandRed,
  '--loader-ink': LOADING_CONFIG.theme.textPrimary,
  '--loader-secondary': LOADING_CONFIG.theme.textSecondary,
  '--loader-muted': LOADING_CONFIG.theme.textMuted,
  '--loader-gradient': LOADING_CONFIG.theme.barFillGradient,
  '--loader-grid': LOADING_CONFIG.theme.gridLineColor,
  '--loader-spotlight': LOADING_CONFIG.theme.spotlightColor,
  '--loader-completed-border': LOADING_CONFIG.theme.completedBorderColor,
  '--loader-sheen': LOADING_CONFIG.theme.sheenColor,
  '--loader-shadow': LOADING_CONFIG.theme.frameShadow,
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
.bb-loading-screen {
  position: fixed;
  inset: 0;
  z-index: 99999;
  display: grid;
  place-items: center;
  overflow: hidden;
  padding: max(24px, env(safe-area-inset-top)) max(24px, env(safe-area-inset-right))
    max(24px, env(safe-area-inset-bottom)) max(24px, env(safe-area-inset-left));
  background-color: var(--loader-bg);
  background-image:
    linear-gradient(to right, var(--loader-grid) 1px, transparent 1px),
    linear-gradient(to bottom, var(--loader-grid) 1px, transparent 1px);
  background-size: 40px 40px;
  font-family: 'Sarabun', 'Noto Sans Thai', sans-serif;
  transform: translate3d(0, 0, 0);
  transition: transform var(--loader-fade) cubic-bezier(0.76, 0, 0.24, 1);
  will-change: transform;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(
      var(--loader-spotlight-radius) circle at var(--pointer-x, 50%) var(--pointer-y, 50%),
      var(--loader-spotlight),
      transparent 72%
    );
    opacity: var(--pointer-opacity, 0);
    pointer-events: none;
    transition: opacity 220ms ease;
  }

  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 3px;
    background: var(--loader-gradient);
    pointer-events: none;
  }

  &--exit {
    transform: translate3d(0, -100%, 0);
    pointer-events: none;

    .bb-loader-frame {
      opacity: 0;
      transform: translate3d(0, -24px, 0);
      transition:
        opacity 260ms ease,
        transform 320ms cubic-bezier(0.76, 0, 0.24, 1);
    }
  }
}

.bb-loader-frame {
  position: relative;
  z-index: 1;
  width: min(860px, 100%);
  padding: clamp(24px, 4vw, 44px);
  background: var(--loader-surface);
  border: 1px solid var(--loader-border);
  border-radius: 4px;
  box-shadow: var(--loader-shadow);
  transform: perspective(1200px) rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg));
  transition: opacity 260ms ease;
  will-change: transform, opacity;

  &::before,
  &::after {
    content: '';
    position: absolute;
    width: 18px;
    height: 18px;
    pointer-events: none;
  }

  &::before {
    top: -1px;
    left: -1px;
    border-top: 2px solid var(--loader-red);
    border-left: 2px solid var(--loader-red);
  }

  &::after {
    right: -1px;
    bottom: -1px;
    border-right: 2px solid var(--loader-green);
    border-bottom: 2px solid var(--loader-green);
  }
}

.bb-loader-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px 24px;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--loader-border);
}

.bb-loader-brand {
  position: relative;
  margin: 0;
  padding: 8px 12px;
  border: 1px solid transparent;
  border-radius: 3px;
  overflow: hidden;
  transition:
    border-color 180ms ease,
    background-color 180ms ease,
    transform 180ms cubic-bezier(0.22, 1, 0.36, 1);

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(110deg, transparent 20%, var(--loader-sheen) 50%, transparent 80%);
    transform: translateX(-120%);
    pointer-events: none;
  }

  &:hover {
    background-color: var(--loader-bg);
    border-color: var(--loader-border);
    transform: translateY(-1px);

    &::after {
      animation: bb-brand-sheen 650ms cubic-bezier(0.22, 1, 0.36, 1);
    }
  }
}

.bb-loader-brand__logo {
  display: block;
  height: clamp(42px, 6vw, 56px);
  width: auto;
  object-fit: contain;
}

.bb-loader-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
}

.bb-loader-meta__badge {
  color: var(--loader-secondary);
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.4;
  text-align: right;
}

.bb-loader-meta__status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 10px;
  border: 1px solid var(--loader-border);
  border-radius: 2px;
  background: var(--loader-bg);
  color: var(--loader-ink);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  line-height: 1.3;
}

.bb-loader-meta__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--loader-green-bright);
  animation: bb-status-pulse 2s ease-in-out infinite;
}

.bb-loader-stage {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: end;
  gap: 20px 36px;
  padding: clamp(24px, 4vw, 38px) 0 clamp(20px, 3vw, 28px);
}

.bb-loader-copy {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}

.bb-loader-copy__rule {
  display: inline-block;
  width: 56px;
  height: 4px;
  border-radius: 99px;
  background: var(--loader-red);
}

.bb-loader-copy__kicker {
  margin: 0;
  color: var(--loader-green);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  line-height: 1.4;
}

.bb-loader-copy__message {
  margin: 0;
  min-height: 2.2em;
  color: var(--loader-ink);
  font-size: clamp(1.1rem, 2.2vw, 1.4rem);
  font-weight: 600;
  line-height: 1.45;
  transition: color 180ms ease;

  &--preview {
    color: var(--loader-green);
  }
}

.bb-loader-counter {
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
  margin: 0;
  font-family: 'Montserrat', sans-serif;
  font-variant-numeric: tabular-nums;
  user-select: none;
}

.bb-loader-counter__value {
  color: var(--loader-ink);
  font-size: clamp(3rem, 7vw, 5rem);
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 0.9;
}

.bb-loader-counter__unit {
  color: var(--loader-green);
  font-size: clamp(1.1rem, 2vw, 1.5rem);
  font-weight: 700;
  line-height: 1;
}

.bb-loader-progress {
  padding-bottom: 24px;
}

.bb-loader-progress__track {
  position: relative;
  display: block;
  width: 100%;
  height: 4px;
  overflow: hidden;
  border-radius: 2px;
  background: var(--loader-muted-bg);
}

.bb-loader-progress__fill {
  display: block;
  width: 100%;
  height: 100%;
  background: var(--loader-gradient);
  transform: scaleX(var(--loader-scale, 0));
  transform-origin: left center;
  will-change: transform;
}

.bb-loader-steps {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.bb-loader-step {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px 14px;
  border: 1px solid var(--loader-border);
  border-radius: 3px;
  background: var(--loader-bg);
  cursor: pointer;
  overflow: hidden;
  transition:
    border-color 180ms ease,
    background-color 180ms ease,
    transform 180ms cubic-bezier(0.22, 1, 0.36, 1);

  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 2px;
    background: var(--loader-green);
    transform: scaleX(0);
    transform-origin: left center;
    transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  &:hover,
  &:focus-visible {
    outline: none;
    background: var(--loader-surface);
    border-color: var(--loader-green);
    transform: translateY(-2px);

    &::after {
      transform: scaleX(1);
    }

    .bb-loader-step__code {
      color: var(--loader-green);
    }
  }

  &--completed {
    border-color: var(--loader-completed-border);
    background: var(--loader-surface);

    .bb-loader-step__code {
      color: var(--loader-green);
    }

    .bb-loader-step__indicator {
      border-color: var(--loader-green);
      background: var(--loader-green);
    }

    .bb-loader-step__label {
      color: var(--loader-ink);
    }
  }

  &--active {
    border-color: var(--loader-red);
    background: var(--loader-surface);

    &::after {
      background: var(--loader-red);
      transform: scaleX(1);
    }

    .bb-loader-step__code {
      color: var(--loader-red);
    }

    .bb-loader-step__indicator {
      border-color: var(--loader-red);
      background: var(--loader-red);
      animation: bb-step-pulse 1.6s ease-in-out infinite;
    }

    .bb-loader-step__label {
      color: var(--loader-ink);
      font-weight: 700;
    }
  }

  &--pending {
    .bb-loader-step__code,
    .bb-loader-step__label {
      color: var(--loader-muted);
    }
  }
}

.bb-loader-step__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.bb-loader-step__code {
  font-family: 'Montserrat', sans-serif;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  line-height: 1;
  transition: color 180ms ease;
}

.bb-loader-step__indicator {
  width: 7px;
  height: 7px;
  border: 1.5px solid var(--loader-border);
  border-radius: 50%;
  background: transparent;
  transition:
    background-color 180ms ease,
    border-color 180ms ease;
}

.bb-loader-step__label {
  font-size: 0.85rem;
  font-weight: 600;
  line-height: 1.35;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 180ms ease;
}

@keyframes bb-brand-sheen {
  from {
    transform: translateX(-120%);
  }
  to {
    transform: translateX(120%);
  }
}

@keyframes bb-status-pulse {
  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.45;
    transform: scale(0.85);
  }
}

@keyframes bb-step-pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.4;
  }
}

@media (max-width: 720px) {
  .bb-loader-header {
    flex-direction: column;
    align-items: flex-start;
    padding-bottom: 18px;
  }

  .bb-loader-meta {
    align-items: flex-start;
  }

  .bb-loader-meta__badge {
    text-align: left;
  }

  .bb-loader-stage {
    grid-template-columns: 1fr;
    gap: 16px;
    padding: 20px 0;
  }

  .bb-loader-steps {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-height: 560px) {
  .bb-loader-frame {
    padding: 18px 22px;
  }

  .bb-loader-header {
    padding-bottom: 14px;
  }

  .bb-loader-stage {
    padding: 16px 0;
  }

  .bb-loader-progress {
    padding-bottom: 16px;
  }

  .bb-loader-counter__value {
    font-size: 2.6rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .bb-loading-screen,
  .bb-loader-frame,
  .bb-loader-brand,
  .bb-loader-step,
  .bb-loader-step::after {
    transition: none;
  }

  .bb-loading-screen::before {
    display: none;
  }

  .bb-loader-meta__dot,
  .bb-loader-step--active .bb-loader-step__indicator,
  .bb-loader-brand:hover::after {
    animation: none;
  }
}
</style>
