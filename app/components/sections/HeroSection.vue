<template>
  <section id="home" ref="heroRef" class="relative text-cream overflow-hidden">
    <!-- Warm accent wash -->
    <div class="pointer-events-none absolute -top-52 -right-40 w-[46rem] h-[46rem] rounded-full bg-accent/15 blur-[140px]" aria-hidden="true"></div>
    <div class="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" aria-hidden="true"></div>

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
          <div class="relative">
            <span class="absolute -top-3 -left-3 z-10 font-mono text-[11px] tracking-[0.14em] text-accent">01</span>
            <div class="relative overflow-hidden border border-line-light aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3]">
              <img
                src="~/assets/my-photo.jpg"
                alt="Koem SoTheaRith overlooking the Phnom Penh skyline from a rooftop"
                class="w-full h-full object-cover object-[70%_center] contrast-[1.02] saturate-[0.92]"
              >
              <div class="absolute inset-0 ring-1 ring-inset ring-cream/10 pointer-events-none"></div>
            </div>
          </div>
          <figcaption class="mt-3 flex items-start justify-between gap-4 border-t border-line-light pt-3">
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
