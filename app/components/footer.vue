<template>
  <footer class="relative z-10 bg-ink/95 backdrop-blur-sm text-cream overflow-hidden border-t border-line">
    <div class="shell pt-16 sm:pt-20 pb-8">

      <!-- Contact columns -->
      <div class="flex flex-col lg:flex-row lg:justify-between gap-12 border-b border-line-light pb-12">
        <div class="max-w-md">
          <p class="eyebrow text-cream/50">Get in touch</p>
          <a
            href="mailto:sothearithkoem@gmail.com"
            class="mt-5 inline-block display text-3xl sm:text-4xl underline-sweep text-cream hover:text-accent transition-colors duration-300 break-all"
          >
            sothearithkoem@gmail.com
          </a>
          <p class="mt-4 text-cream/60 text-sm leading-relaxed">
            Open to internships, freelance work, and collaborations. I reply to every message.
          </p>
        </div>

        <div class="grid grid-cols-2 gap-10 sm:gap-16">
          <nav aria-label="Footer sections">
            <p class="eyebrow text-cream/50 mb-4">Menu</p>
            <ul class="flex flex-col gap-2.5">
              <li v-for="item in nav" :key="item.href">
                <NuxtLink :to="item.href" class="text-sm text-cream/80 hover:text-accent transition-colors duration-300">
                  {{ item.label }}
                </NuxtLink>
              </li>
            </ul>
          </nav>

          <div>
            <p class="eyebrow text-cream/50 mb-4">Elsewhere</p>
            <ul class="flex flex-col gap-2.5">
              <li>
                <a href="https://github.com/Rith0068" target="_blank" rel="noopener noreferrer" class="text-sm text-cream/80 hover:text-accent transition-colors duration-300">GitHub ↗</a>
              </li>
              <li>
                <a href="https://t.me/Shikichirih" target="_blank" rel="noopener noreferrer" class="text-sm text-cream/80 hover:text-accent transition-colors duration-300">Telegram ↗</a>
              </li>
              <li>
                <a href="tel:+85568617960" class="text-sm text-cream/80 hover:text-accent transition-colors duration-300">068 617 960</a>
              </li>
              <li>
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" class="text-sm text-cream/80 hover:text-accent transition-colors duration-300">Résumé ↗</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Giant wordmark -->
      <div class="pt-10 sm:pt-14" aria-hidden="true">
        <p class="display text-[clamp(3rem,13.5vw,12.5rem)] leading-[0.78] tracking-[-0.05em] whitespace-nowrap">
          SoTheaRith<span class="text-accent">.</span>
        </p>
      </div>

      <!-- Meta row -->
      <div class="mt-10 border-t border-line-light pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p class="font-mono text-[11px] tracking-[0.12em] uppercase text-cream/45">
          © 2026 Koem SoTheaRith — Full Stack Developer
        </p>
        <div class="flex items-center gap-6">
          <p class="font-mono text-[11px] tracking-[0.12em] uppercase text-cream/45">
            Phnom Penh, Cambodia · UTC+7
          </p>
          <a href="#home" class="font-mono text-[11px] tracking-[0.12em] uppercase text-cream/70 hover:text-accent transition-colors duration-300">
            Back to top ↑
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
const nav = [
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Work', href: '#work' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' }
]
</script>
