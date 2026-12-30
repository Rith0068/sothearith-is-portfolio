<template>
  <section id="about" ref="aboutRef" class="relative text-cream py-16 sm:py-20 lg:py-28">
    <div class="shell" :class="{ 'is-visible': isVisible }">

      <!-- Section head -->
      <div class="reveal flex items-center justify-between gap-4 border-b border-line pb-4">
        <p class="eyebrow text-ink-soft">01 — About</p>
        <p class="eyebrow hidden sm:block text-ink-soft">Profile</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 pt-10 sm:pt-14">

        <!-- Statement -->
        <div class="lg:col-span-7 reveal reveal-left">
          <h2 class="display text-[clamp(2.6rem,5.6vw,5.25rem)] text-cream">
            Code with intent.<br>
            Build for people<span class="text-accent">.</span>
          </h2>

          <div class="mt-8 sm:mt-10 grid sm:grid-cols-2 gap-x-8 gap-y-6 max-w-2xl">
            <p
              v-for="(me, i) in aboutMe"
              :key="i"
              class="text-ink-soft text-sm sm:text-base leading-relaxed"
            >
              {{ me }}
            </p>
          </div>

          <div class="mt-10 flex flex-wrap items-center gap-4">
            <NuxtLink
              to="#contact"
              class="inline-flex items-center gap-2 bg-cream text-ink px-5 py-3 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors duration-300 hover:bg-accent hover:text-cream"
            >
              Work with me <span aria-hidden="true">↗</span>
            </NuxtLink>
            <a
              href="https://github.com/Rith0068"
              target="_blank"
              rel="noopener noreferrer"
              class="font-mono text-[11px] tracking-[0.16em] uppercase text-ink-soft underline-sweep hover:text-cream transition-colors duration-300"
            >
              GitHub profile
            </a>
          </div>
        </div>

        <!-- Documentary photos -->
        <div class="lg:col-span-5 reveal reveal-right" style="--reveal-delay: 120ms">
          <figure>
            <div class="photo-frame">
              <div class="overflow-hidden border border-line aspect-[4/3]">
                <img
                  src="~/assets/group.jpg"
                  alt="Classmates gathered at an English Speaking Day event"
                  decoding="sync"
                  class="w-full h-full object-cover grayscale-[25%] transition-all duration-700 hover:grayscale-0 hover:scale-[1.03]"
                >
              </div>
            </div>
            <figcaption class="mt-2.5 flex items-baseline justify-between gap-4 border-b border-line pb-2.5">
              <span class="font-mono text-[10px] tracking-[0.14em] uppercase text-ink-soft">01 / Community</span>
              <span class="font-mono text-[10px] tracking-[0.14em] uppercase text-ink-soft text-right">Learning in public</span>
            </figcaption>
          </figure>

          <figure class="mt-8 sm:mt-10">
            <div class="photo-frame">
              <div class="overflow-hidden border border-line aspect-[5/4]">
                <img
                  src="~/assets/travel.jpg"
                  alt="Koem SoTheaRith with family in Phnom Penh"
                  decoding="sync"
                  class="w-full h-full object-cover object-top grayscale-[25%] transition-all duration-700 hover:grayscale-0 hover:scale-[1.03]"
                >
              </div>
            </div>
            <figcaption class="mt-2.5 flex items-baseline justify-between gap-4 border-b border-line pb-2.5">
              <span class="font-mono text-[10px] tracking-[0.14em] uppercase text-ink-soft">02 / Family</span>
              <span class="font-mono text-[10px] tracking-[0.14em] uppercase text-ink-soft text-right">Phnom Penh</span>
            </figcaption>
          </figure>
        </div>
      </div>

      <!-- Facts strip -->
      <dl class="mt-14 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line reveal reveal-up">
        <div v-for="row in facts" :key="row.title" class="bg-ink px-4 sm:px-6 py-5 group">
          <dt class="eyebrow text-ink-soft transition-colors duration-300 group-hover:text-accent">{{ row.title }}</dt>
          <dd class="mt-2 text-cream text-sm sm:text-base">{{ row.value }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<script setup>
const { target: aboutRef, isVisible } = useReveal()

const aboutMe = [
  "I'm a Full Stack Developer who enjoys building modern, responsive, and user-friendly applications across both frontend and backend.",
  "I've been learning and shipping with HTML, CSS, JavaScript, Tailwind CSS, Vue.js, Nuxt.js, Laravel, PHP, MySQL, and PostgreSQL — strengthening my problem-solving along the way.",
  "Beyond code, I explore new technologies and build projects that push me to grow. I'm looking for an internship or collaboration where I can learn from experienced developers."
]

const facts = [
  { title: 'Years learning', value: '2+' },
  { title: 'Projects built', value: '14+' },
  { title: 'Specialties', value: 'Full Stack · Web & Mobile' },
  { title: 'Currently', value: 'Open to internships' }
]
</script>

<style scoped>
.photo-frame {
  position: relative;
  padding: 8px;
  border: 1px solid color-mix(in srgb, var(--frame-gold) 78%, transparent);
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--frame-gold) 10%, transparent),
    transparent 48%,
    color-mix(in srgb, var(--frame-ice) 10%, transparent)
  );
  box-shadow: 0 0 22px -8px color-mix(in srgb, var(--frame-gold) 40%, transparent);
}

.photo-frame::after {
  content: '';
  position: absolute;
  inset: 4px;
  border: 1px solid color-mix(in srgb, var(--frame-ice) 55%, transparent);
  pointer-events: none;
}

@media (max-width: 640px) {
  .photo-frame {
    padding: 6px;
  }

  .photo-frame::after {
    inset: 3px;
  }
}
</style>
