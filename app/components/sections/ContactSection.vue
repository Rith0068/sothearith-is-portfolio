<template>
  <section id="contact" ref="contactRef" class="relative text-cream py-16 sm:py-20 lg:py-28">
    <div class="shell" :class="{ 'is-visible': isVisible }">

      <!-- Section head -->
      <div class="reveal flex items-center justify-between gap-4 border-b border-line pb-4">
        <p class="eyebrow text-ink-soft">05 — Contact</p>
        <p class="eyebrow text-ink-soft">Phnom Penh · UTC+7</p>
      </div>

      <div class="pt-10 sm:pt-14 reveal reveal-left">
        <h2 class="display text-[clamp(2.8rem,6.6vw,6.5rem)] max-w-5xl text-cream">
          Let's make something<br>worth keeping<span class="text-accent">.</span>
        </h2>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 pt-10 sm:pt-14">

        <!-- Contact rows -->
        <div class="lg:col-span-7 reveal reveal-up">
          <div class="border-b border-line">
            <a
              v-for="channel in channels"
              :key="channel.label"
              :href="channel.link"
              :target="channel.link.startsWith('http') ? '_blank' : undefined"
              :rel="channel.link.startsWith('http') ? 'noopener noreferrer' : undefined"
              class="group flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-6 border-t border-line py-5 transition-colors duration-500 hover:border-accent"
            >
              <span class="eyebrow text-ink-soft">{{ channel.label }}</span>
              <span class="flex items-center gap-4 text-cream text-sm sm:text-base break-all transition-colors duration-300 group-hover:text-accent">
                {{ channel.contact }}
                <span class="link-arrow text-lg" aria-hidden="true">↗</span>
              </span>
            </a>
          </div>

          <div class="mt-8 flex flex-wrap gap-3">
            <a
              href="mailto:sothearithkoem@gmail.com"
              class="inline-flex items-center gap-2 bg-cream text-ink px-5 py-3 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors duration-300 hover:bg-accent hover:text-cream"
            >
              Send an email <span aria-hidden="true">↗</span>
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 border border-cream px-5 py-3 font-mono text-[11px] tracking-[0.16em] uppercase text-cream transition-colors duration-300 hover:bg-cream hover:text-ink"
            >
              View résumé <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <!-- Note + quick info -->
        <div class="lg:col-span-5 reveal reveal-right" style="--reveal-delay: 100ms">
          <p class="text-ink-soft text-sm sm:text-base leading-relaxed max-w-md">
            I'm open to internship opportunities, freelance work, and collaborations. If you have a project in mind — or just want to say hello — reach out. I reply to every message.
          </p>

          <div class="mt-8">
            <Information />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import Information from '~/components/Information.vue'

const { target: contactRef, isVisible } = useReveal()

const channels = [
  {
    label: 'Gmail',
    contact: 'sothearithkoem@gmail.com',
    link: 'mailto:sothearithkoem@gmail.com'
  },
  {
    label: 'Phone',
    contact: '068 617 960',
    link: 'tel:+85568617960'
  },
  {
    label: 'GitHub',
    contact: 'github.com/Rith0068',
    link: 'https://github.com/Rith0068'
  },
  {
    label: 'Telegram',
    contact: '@Shikichirih',
    link: 'https://t.me/Shikichirih'
  }
]
</script>
