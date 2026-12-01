<template>
  <section id="work" ref="workRef" class="relative text-cream py-16 sm:py-20 lg:py-28">
    <div class="shell" :class="{ 'is-visible': isVisible }">

      <!-- Section head -->
      <div class="reveal flex items-center justify-between gap-4 border-b border-line pb-4">
        <p class="eyebrow text-ink-soft">03 — Selected Work</p>
        <p class="eyebrow text-ink-soft">{{ projects.length }} projects · 2026</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 pt-10 sm:pt-14">
        <div class="lg:col-span-7 reveal reveal-left">
          <h2 class="display text-[clamp(2.6rem,5.6vw,5.25rem)] text-cream">
            Things I've<br>shipped<span class="text-accent">.</span>
          </h2>
        </div>
        <p class="lg:col-span-5 lg:pt-4 max-w-md text-ink-soft text-sm sm:text-base leading-relaxed reveal reveal-right">
          Full-stack products, event platforms, and management systems — built end-to-end with Laravel, Nuxt.js, and modern databases.
        </p>
      </div>

      <!-- Catalog -->
      <ol class="mt-10 sm:mt-14 border-b border-line reveal reveal-up">
        <li v-for="(project, i) in projects" :key="project.title">
          <a
            :href="project.link"
            target="_blank"
            rel="noopener noreferrer"
            class="group block border-t border-line transition-colors duration-500 hover:border-accent"
          >
            <div class="grid grid-cols-[2rem_1fr_auto] sm:grid-cols-[3.5rem_1fr_auto] gap-4 sm:gap-8 py-6 sm:py-8">
              <span class="font-mono text-[11px] tracking-[0.14em] text-ink-soft pt-2 transition-colors duration-300 group-hover:text-accent">
                {{ String(i + 1).padStart(2, '0') }}
              </span>

              <div class="min-w-0">
                <h3 class="display text-2xl sm:text-3xl lg:text-[2.35rem] leading-[1.05] text-cream transition-colors duration-300 group-hover:text-accent">
                  {{ project.title }}
                </h3>

                <p class="mt-2.5 max-w-2xl text-ink-soft text-sm leading-relaxed">
                  {{ project.description }}
                </p>

                <div class="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1.5">
                  <span
                    v-for="(tag, t) in project.tags"
                    :key="tag"
                    class="font-mono text-[10px] tracking-[0.12em] uppercase text-ink-soft"
                  >
                    {{ tag }}<span v-if="t < project.tags.length - 1" class="text-line-strong pl-2" aria-hidden="true">/</span>
                  </span>
                </div>
              </div>

              <div class="flex flex-col items-end justify-between gap-4 pt-1.5">
                <span class="font-mono text-[11px] tracking-[0.12em] text-ink-soft">{{ project.year }}</span>
                <span class="font-mono text-lg text-cream link-arrow" aria-hidden="true">↗</span>
              </div>
            </div>
          </a>
        </li>
      </ol>

      <div class="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p class="eyebrow text-ink-soft">More repositories on GitHub</p>
        <a
          href="https://github.com/Rith0068"
          target="_blank"
          rel="noopener noreferrer"
          class="group inline-flex items-center gap-2 border border-cream px-5 py-3 font-mono text-[11px] tracking-[0.16em] uppercase text-cream transition-colors duration-300 hover:bg-cream hover:text-ink"
        >
          github.com/Rith0068
          <span class="link-arrow" aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import projectsData from '~/data/projects.json'

const { target: workRef, isVisible } = useReveal()

const projects = projectsData
</script>
