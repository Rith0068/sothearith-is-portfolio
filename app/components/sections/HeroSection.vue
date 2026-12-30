<template>
  <section id="home" ref="heroRef" class="relative text-cream overflow-hidden">
    <!-- Warm accent wash -->
    <div class="pointer-events-none absolute -top-52 -right-40 w-[46rem] h-[46rem] rounded-full bg-accent/15 blur-[140px]" aria-hidden="true"></div>

    <div class="shell relative pt-8 sm:pt-12 lg:pt-16 pb-10" :class="{ 'is-visible': isVisible }">

      <!-- Meta row -->
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-line-light pb-5">
        <p class="eyebrow text-cream/50">Portfolio — 2026</p>
        <p class="eyebrow flex items-center gap-2 text-cream/50">
          <span class="relative flex h-1.5 w-1.5">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-70"></span>
            <span class="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent"></span>
          </span>
          Available for internships
        </p>
      </div>

      <!-- Headline + portrait -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-10 sm:pt-14 lg:pt-16 items-end">

        <div class="lg:col-span-7 flex flex-col">
          <h1 class="display text-[clamp(3.4rem,10vw,9rem)] text-cream">
            <span class="type-mask type-mask--block">
              <span class="type-line">Koem</span>
            </span>
            <span class="type-mask type-mask--block">
              <span class="type-line">SoTheaRith<span class="text-accent">.</span></span>
            </span>
          </h1>

          <div class="mt-8 sm:mt-10 grid sm:grid-cols-[1.15fr_auto] gap-7 sm:gap-10 items-end border-t border-line-light pt-7">
            <p class="max-w-xl text-cream/70 text-base sm:text-lg leading-relaxed">
              Full Stack Developer building <span class="text-cream">fast</span>,
              <span class="text-cream">scalable</span>, and
              <span class="text-cream">user-friendly</span> web products — from database schema to the last pixel.
            </p>

            <div class="flex flex-wrap gap-3">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 bg-cream text-ink px-5 py-3 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors duration-300 hover:bg-accent hover:text-cream"
              >
                View résumé <span aria-hidden="true">↗</span>
              </a>
              <NuxtLink
                to="#work"
                class="inline-flex items-center gap-2 border border-line-light px-5 py-3 font-mono text-[11px] tracking-[0.16em] uppercase text-cream transition-colors duration-300 hover:border-cream"
              >
                See work
              </NuxtLink>
            </div>
          </div>
        </div>

        <!-- Portrait / documentary frame -->
        <figure class="lg:col-span-5 lg:pl-6">
          <div class="portrait-shell relative p-4 sm:p-5">
            <span class="absolute top-3 left-3 z-20 bg-ink/60 px-1.5 py-0.5 font-mono text-[11px] tracking-[0.14em] text-accent">01</span>

            <!-- Ornate gold + crystal frame -->
            <div class="portrait-frame" aria-hidden="true">
              <svg class="frame-defs" width="0" height="0">
                <defs>
                  <linearGradient id="frame-gold-grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stop-color="var(--frame-gold-light)" />
                    <stop offset="0.5" stop-color="var(--frame-gold)" />
                    <stop offset="1" stop-color="var(--frame-gold-deep)" />
                  </linearGradient>
                  <linearGradient id="frame-ice-grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stop-color="#ffffff" stop-opacity="0.95" />
                    <stop offset="0.45" stop-color="var(--frame-ice)" stop-opacity="0.82" />
                    <stop offset="1" stop-color="var(--frame-ice)" stop-opacity="0.14" />
                  </linearGradient>
                </defs>
              </svg>

              <!-- Layered borders: outer hairline, main gold line, inner ice line, deep gold line -->
              <div class="frame-line frame-line--outer"></div>
              <div class="frame-line"></div>
              <div class="frame-line frame-line--inner"></div>
              <div class="frame-line frame-line--deep"></div>

              <!-- Corner star ornaments with crystal shards -->
              <svg
                v-for="corner in ['tl', 'tr', 'br', 'bl']"
                :key="corner"
                class="frame-corner"
                :class="`frame-corner--${corner}`"
                viewBox="0 0 80 80"
              >
                <!-- icy crystal shards fanning outward -->
                <path
                  d="M 40 40 L 20 16 L 26 2 L 33 15 Z"
                  fill="url(#frame-ice-grad)"
                  stroke="var(--frame-ice)"
                  stroke-width="0.7"
                  stroke-linejoin="round"
                  opacity="0.85"
                />
                <path
                  d="M 40 40 L 16 20 L 2 26 L 14 33 Z"
                  fill="url(#frame-ice-grad)"
                  stroke="var(--frame-ice)"
                  stroke-width="0.7"
                  stroke-linejoin="round"
                  opacity="0.72"
                />
                <path
                  d="M 40 40 L 25 10 L 5 5 L 10 25 Z"
                  fill="url(#frame-ice-grad)"
                  stroke="var(--frame-ice)"
                  stroke-width="0.8"
                  stroke-linejoin="round"
                />
                <path d="M 10 10 L 40 40" stroke="#ffffff" stroke-width="0.7" opacity="0.5" />

                <!-- 8-point gold compass star -->
                <path
                  d="M 20.2 20.2 L 37.9 34.9 L 40 25 L 42.1 34.9 L 59.8 20.2 L 45.1 37.9 L 55 40 L 45.1 42.1 L 59.8 59.8 L 42.1 45.1 L 40 55 L 37.9 45.1 L 20.2 59.8 L 34.9 42.1 L 25 40 L 34.9 37.9 Z"
                  fill="url(#frame-gold-grad)"
                  stroke="var(--frame-gold-deep)"
                  stroke-width="0.7"
                  stroke-linejoin="round"
                />
                <!-- icy jewel core -->
                <path
                  d="M 40 33 L 47 40 L 40 47 L 33 40 Z"
                  fill="var(--frame-ice)"
                  fill-opacity="0.92"
                  stroke="var(--frame-gold-deep)"
                  stroke-width="0.6"
                />

                <!-- filigree bracket + diamond accents -->
                <path
                  d="M 74 50 H 58 C 52 50 50 52 50 58 V 74"
                  fill="none"
                  stroke="url(#frame-gold-grad)"
                  stroke-width="1.1"
                  stroke-linecap="round"
                />
                <path d="M 74 47.2 L 77 50.2 L 74 53.2 L 71 50.2 Z" fill="var(--frame-gold-light)" />
                <path d="M 47.2 74 L 50.2 77 L 53.2 74 L 50.2 71 Z" fill="var(--frame-gold-light)" />
              </svg>

              <!-- Sunburst crest at top centre -->
              <svg class="frame-crest" viewBox="0 0 96 80">
                <path
                  d="M 48 4 L 50.1 34.9 L 57.9 30.1 L 53.1 37.9 L 76 40 L 53.1 42.1 L 57.9 49.9 L 50.1 45.1 L 48 76 L 45.9 45.1 L 38.1 49.9 L 42.9 42.1 L 20 40 L 42.9 37.9 L 38.1 30.1 L 45.9 34.9 Z"
                  fill="url(#frame-gold-grad)"
                  stroke="var(--frame-gold-deep)"
                  stroke-width="0.7"
                  stroke-linejoin="round"
                />
                <path
                  d="M 48 30 L 58 40 L 48 50 L 38 40 Z"
                  fill="var(--frame-ice)"
                  fill-opacity="0.94"
                  stroke="var(--frame-gold-deep)"
                  stroke-width="0.6"
                />
                <path d="M 48 35 L 53 40 L 48 45 L 43 40 Z" fill="var(--frame-gold-light)" opacity="0.9" />
                <path d="M 8 40 L 11 36.5 L 14 40 L 11 43.5 Z" fill="var(--frame-gold)" />
                <path d="M 82 40 L 85 36.5 L 88 40 L 85 43.5 Z" fill="var(--frame-gold)" />
                <circle cx="18" cy="40" r="1.2" fill="var(--frame-gold-light)" />
                <circle cx="78" cy="40" r="1.2" fill="var(--frame-gold-light)" />
              </svg>

              <!-- Bottom pendant -->
              <svg class="frame-pendant" viewBox="0 0 80 40">
                <path
                  d="M 40 2 L 42.8 15.2 L 66 18 L 42.8 20.8 L 40 34 L 37.2 20.8 L 14 18 L 37.2 15.2 Z"
                  fill="url(#frame-gold-grad)"
                  stroke="var(--frame-gold-deep)"
                  stroke-width="0.6"
                  stroke-linejoin="round"
                />
                <path d="M 40 12 L 45 18 L 40 24 L 35 18 Z" fill="var(--frame-ice)" fill-opacity="0.9" stroke="var(--frame-gold-deep)" stroke-width="0.5" />
                <path d="M 6 18 L 9.5 14.5 L 13 18 L 9.5 21.5 Z" fill="var(--frame-gold-light)" />
                <path d="M 67 18 L 70.5 14.5 L 74 18 L 70.5 21.5 Z" fill="var(--frame-gold-light)" />
                <circle cx="1.8" cy="18" r="1.2" fill="var(--frame-ice)" />
                <circle cx="78.2" cy="18" r="1.2" fill="var(--frame-ice)" />
              </svg>

              <!-- Side gem ornaments -->
              <svg class="frame-gem frame-gem--left" viewBox="0 0 24 56">
                <path d="M 12 2 L 19 28 L 12 54 L 5 28 Z" fill="url(#frame-gold-grad)" stroke="var(--frame-gold-deep)" stroke-width="0.6" />
                <path d="M 12 12 L 16 28 L 12 44 L 8 28 Z" fill="var(--frame-ice)" fill-opacity="0.9" stroke="var(--frame-gold-deep)" stroke-width="0.5" />
                <circle cx="12" cy="28" r="2" fill="var(--frame-gold-light)" />
              </svg>
              <svg class="frame-gem frame-gem--right" viewBox="0 0 24 56">
                <path d="M 12 2 L 19 28 L 12 54 L 5 28 Z" fill="url(#frame-gold-grad)" stroke="var(--frame-gold-deep)" stroke-width="0.6" />
                <path d="M 12 12 L 16 28 L 12 44 L 8 28 Z" fill="var(--frame-ice)" fill-opacity="0.9" stroke="var(--frame-gold-deep)" stroke-width="0.5" />
                <circle cx="12" cy="28" r="2" fill="var(--frame-gold-light)" />
              </svg>

              <!-- Hanging crystal drop charms -->
              <svg class="frame-charm frame-charm--tr" viewBox="0 0 32 46">
                <path d="M16 0 V9" stroke="var(--frame-gold)" stroke-width="1" />
                <path d="M16 8 L25 20 L16 42 L7 20 Z" fill="url(#frame-ice-grad)" stroke="var(--frame-ice)" stroke-width="0.8" />
                <path d="M16 8 V42 M7 20 H25" stroke="#ffffff" stroke-width="0.6" opacity="0.5" />
                <circle cx="16" cy="8" r="2.2" fill="var(--frame-gold)" />
              </svg>
              <svg class="frame-charm frame-charm--bl" viewBox="0 0 32 46">
                <path d="M16 0 V9" stroke="var(--frame-gold)" stroke-width="1" />
                <path d="M16 8 L25 20 L16 42 L7 20 Z" fill="url(#frame-ice-grad)" stroke="var(--frame-ice)" stroke-width="0.8" />
                <path d="M16 8 V42 M7 20 H25" stroke="#ffffff" stroke-width="0.6" opacity="0.5" />
                <circle cx="16" cy="8" r="2.2" fill="var(--frame-gold)" />
              </svg>

              <!-- Twinkling sparkles -->
              <svg v-for="n in 8" :key="n" class="frame-spark" :class="`frame-spark--${n}`" viewBox="0 0 16 16">
                <path d="M8 0C8.7 5.2 10.8 7.3 16 8 10.8 8.7 8.7 10.8 8 16 7.3 10.8 5.2 8.7 0 8 5.2 7.3 7.3 5.2 8 0Z" fill="currentColor" />
              </svg>
            </div>

            <div class="relative overflow-hidden border border-line-light aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] shadow-[0_24px_60px_-30px_rgba(0,0,0,0.8)]">
              <img
                src="~/assets/my-photo.jpg"
                alt="Koem SoTheaRith overlooking the Phnom Penh skyline from a rooftop"
                class="w-full h-full object-cover object-[70%_center] contrast-[1.02] saturate-[0.92]"
              >
              <div class="absolute inset-0 ring-1 ring-inset ring-cream/10 pointer-events-none"></div>
            </div>
          </div>
          <figcaption class="mt-2 flex items-start justify-between gap-4 border-t border-line-light pt-3">
            <span class="font-mono text-[10px] tracking-[0.14em] uppercase text-cream/45">Phnom Penh · 2026</span>
            <span class="font-mono text-[10px] tracking-[0.14em] uppercase text-cream/45 text-right">Looking ahead</span>
          </figcaption>
        </figure>
      </div>

      <!-- Spec strip -->
      <div class="mt-12 sm:mt-16">
        <Role />
      </div>

      <!-- Scroll hint -->
      <div class="mt-10 hidden sm:flex items-center justify-between border-t border-line-light pt-4">
        <span class="eyebrow text-cream/35">Scroll to explore</span>
        <span class="eyebrow text-cream/35">↓</span>
      </div>
    </div>
  </section>
</template>

<script setup>
import Role from '~/components/role.vue'

const { target: heroRef, isVisible } = useReveal({ threshold: 0 })
</script>

<style scoped>
.portrait-frame {
  position: absolute;
  inset: 0;
  z-index: 10;
  pointer-events: none;
}

.frame-defs {
  position: absolute;
}

.frame-line {
  position: absolute;
  inset: 6px;
  border: 1px solid var(--frame-gold);
  border-radius: 2px;
  box-shadow:
    0 0 16px color-mix(in srgb, var(--frame-gold) 30%, transparent),
    inset 0 0 14px color-mix(in srgb, var(--frame-ice) 12%, transparent);
}

.frame-line--outer {
  inset: 2px;
  border-color: color-mix(in srgb, var(--frame-gold) 52%, transparent);
  box-shadow: 0 0 10px color-mix(in srgb, var(--frame-gold) 18%, transparent);
}

.frame-line--inner {
  inset: 10px;
  border-color: color-mix(in srgb, var(--frame-ice) 60%, transparent);
  box-shadow: inset 0 0 10px color-mix(in srgb, var(--frame-ice) 20%, transparent);
  opacity: 0.85;
}

.frame-line--deep {
  inset: 14px;
  border-color: color-mix(in srgb, var(--frame-gold) 62%, transparent);
  box-shadow:
    0 0 12px color-mix(in srgb, var(--frame-gold) 18%, transparent),
    inset 0 0 10px color-mix(in srgb, var(--frame-gold) 12%, transparent);
}

.frame-corner {
  position: absolute;
  width: 68px;
  height: 68px;
  filter: drop-shadow(0 0 6px color-mix(in srgb, var(--frame-gold) 55%, transparent));
}

.frame-corner--tl {
  top: -28px;
  left: -28px;
}

.frame-corner--tr {
  top: -28px;
  right: -28px;
  transform: rotate(90deg);
}

.frame-corner--br {
  right: -28px;
  bottom: -28px;
  transform: rotate(180deg);
}

.frame-corner--bl {
  left: -28px;
  bottom: -28px;
  transform: rotate(270deg);
}

.frame-crest {
  position: absolute;
  top: -27px;
  left: 50%;
  width: 80px;
  height: auto;
  transform: translateX(-50%);
  filter: drop-shadow(0 0 8px color-mix(in srgb, var(--frame-gold) 60%, transparent));
}

.frame-pendant {
  position: absolute;
  bottom: -12px;
  left: 50%;
  width: 64px;
  height: auto;
  transform: translateX(-50%);
  filter: drop-shadow(0 0 7px color-mix(in srgb, var(--frame-gold) 55%, transparent));
}

.frame-gem {
  position: absolute;
  top: 50%;
  width: 20px;
  height: auto;
  transform: translateY(-50%);
  filter: drop-shadow(0 0 7px color-mix(in srgb, var(--frame-ice) 70%, transparent));
}

.frame-gem--left {
  left: -4px;
}

.frame-gem--right {
  right: -4px;
}

.frame-charm {
  position: absolute;
  width: 26px;
  height: auto;
  transform-origin: 50% 2px;
  filter: drop-shadow(0 0 7px color-mix(in srgb, var(--frame-ice) 75%, transparent));
  animation: frame-sway 5.5s ease-in-out infinite alternate;
}

.frame-charm--tr {
  top: -30px;
  right: 13%;
}

.frame-charm--bl {
  bottom: -30px;
  left: 11%;
  animation-delay: 1.8s;
}

.frame-spark {
  position: absolute;
  width: 14px;
  height: 14px;
  color: var(--frame-gold-light);
  filter: drop-shadow(0 0 6px color-mix(in srgb, var(--frame-gold) 75%, transparent));
  animation: frame-twinkle 3.4s ease-in-out infinite alternate;
}

.frame-spark--1 {
  top: -2px;
  left: 21%;
  animation-delay: 0s;
}

.frame-spark--2 {
  top: 31%;
  right: -2px;
  color: var(--frame-ice);
  animation-delay: 0.8s;
}

.frame-spark--3 {
  bottom: -2px;
  left: 72%;
  animation-delay: 1.6s;
}

.frame-spark--4 {
  bottom: 31%;
  left: -2px;
  color: var(--frame-ice);
  animation-delay: 2.3s;
}

.frame-spark--5 {
  bottom: -2px;
  left: 16%;
  color: var(--frame-ice);
  animation-delay: 1.1s;
}

.frame-spark--6 {
  top: -2px;
  left: 76%;
  color: var(--frame-ice);
  animation-delay: 2.7s;
}

.frame-spark--7 {
  bottom: -2px;
  left: 31%;
  animation-delay: 0.4s;
}

.frame-spark--8 {
  top: 63%;
  right: -2px;
  animation-delay: 1.9s;
}

@keyframes frame-twinkle {
  from {
    opacity: 0.35;
    transform: scale(0.7) rotate(0deg);
  }
  to {
    opacity: 1;
    transform: scale(1.15) rotate(45deg);
  }
}

@keyframes frame-sway {
  from {
    transform: rotate(-7deg);
  }
  to {
    transform: rotate(7deg);
  }
}

@media (max-width: 640px) {
  .frame-corner {
    width: 56px;
    height: 56px;
  }

  .frame-corner--tl {
    top: -22px;
    left: -22px;
  }

  .frame-corner--tr {
    top: -22px;
    right: -22px;
  }

  .frame-corner--br {
    right: -22px;
    bottom: -22px;
  }

  .frame-corner--bl {
    left: -22px;
    bottom: -22px;
  }

  .frame-crest {
    top: -20px;
    width: 64px;
  }

  .frame-pendant {
    bottom: -9px;
    width: 50px;
  }

  .frame-gem {
    width: 16px;
  }

  .frame-gem--left {
    left: -2px;
  }

  .frame-gem--right {
    right: -2px;
  }

  .frame-charm {
    width: 20px;
  }

  .frame-charm--tr {
    top: -23px;
  }

  .frame-charm--bl {
    bottom: -23px;
  }

  .frame-spark {
    width: 11px;
    height: 11px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .frame-spark,
  .frame-charm {
    animation: none;
  }
}
</style>
