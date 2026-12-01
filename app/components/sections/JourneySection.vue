<template>
  <section id="journey" ref="journeyRef" class="relative text-cream py-16 sm:py-20 lg:py-28">
    <div class="shell" :class="{ 'is-visible': isVisible }">

      <!-- Section head -->
      <div class="reveal flex items-center justify-between gap-4 border-b border-line-light pb-4">
        <p class="eyebrow text-cream/50">04 — Journey</p>
        <p class="eyebrow text-cream/50">2025 — Present</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 pt-10 sm:pt-14">
        <div class="lg:col-span-7 reveal reveal-left">
          <h2 class="display text-[clamp(2.6rem,5.6vw,5.25rem)] text-cream">
            The path<br>so far<span class="text-accent">.</span>
          </h2>
        </div>
        <p class="lg:col-span-5 lg:pt-4 max-w-md text-cream/60 text-sm sm:text-base leading-relaxed reveal reveal-right">
          From coursework to shipping real products — and now looking for a team to learn from and build with.
        </p>
      </div>

      <!-- Timeline rows -->
      <ol class="mt-10 sm:mt-14 border-b border-line-light reveal reveal-up">
        <li
          v-for="step in journey"
          :key="step.title"
          class="group border-t border-line-light transition-colors duration-500 hover:border-accent"
        >
          <div class="grid sm:grid-cols-[7rem_1fr] gap-3 sm:gap-10 py-7 sm:py-9">
            <span class="font-mono text-[11px] tracking-[0.14em] uppercase text-accent pt-2">
              {{ step.year }}
            </span>
            <div class="grid lg:grid-cols-[1.05fr_1fr] gap-3 lg:gap-10 items-start">
              <h3 class="display text-2xl sm:text-3xl lg:text-[2.35rem] leading-[1.05] text-cream transition-colors duration-300 group-hover:text-accent">
                {{ step.title }}
              </h3>
              <p class="text-cream/60 text-sm sm:text-base leading-relaxed lg:pt-1.5">
                {{ step.description }}
              </p>
            </div>
          </div>
        </li>
      </ol>

      <div class="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-line-light pt-5">
        <p class="eyebrow text-cream/40">Next — an internship where I can contribute and grow</p>
        <NuxtLink
          to="#contact"
          class="font-mono text-[11px] tracking-[0.16em] uppercase text-cream/80 underline-sweep hover:text-accent transition-colors duration-300"
        >
          Say hello
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup>
const { target: journeyRef, isVisible } = useReveal()

const journey = [
  {
    year: '2025',
    title: 'Started full stack',
    description: 'Began with HTML, CSS, and JavaScript, then moved into Vue.js and Nuxt.js on the frontend before picking up Laravel, PHP, and MySQL to understand the backend properly.'
  },
  {
    year: '2025',
    title: 'Turned coursework into products',
    description: 'Stopped stopping at tutorials and started shipping — responsive frontends, admin dashboards, and CRUD systems backed by real schemas and migrations.'
  },
  {
    year: '2026',
    title: 'Going deeper into the backend',
    description: 'Focused on business logic, database design, and authentication — building role-based systems like the Smart Locker platform in Laravel with Blade and Tailwind CSS.'
  },
  {
    year: 'Present',
    title: 'Looking for an internship',
    description: 'Actively seeking a team where I can work alongside experienced developers, get my code reviewed, and keep shipping work that real people use.'
  }
]
</script>
