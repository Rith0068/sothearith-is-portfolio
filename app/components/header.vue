<template>
  <header class="sticky top-0 z-50 bg-ink/85 backdrop-blur-md border-b border-line">
    <div class="shell flex items-center justify-between h-[72px] gap-6">

      <!-- Brand -->
      <NuxtLink to="#home" class="flex items-center gap-3 group shrink-0" aria-label="Koem SoTheaRith — back to top">
        <span class="grid place-items-center w-8 h-8 bg-cream text-ink font-mono text-[10px] tracking-tight transition-colors duration-300 group-hover:bg-accent group-hover:text-cream">
          KS
        </span>
        <span class="hidden sm:block font-mono text-[11px] tracking-[0.18em] uppercase text-cream">
          Koem SoTheaRith
        </span>
      </NuxtLink>

      <!-- Desktop nav -->
      <nav class="hidden md:flex items-center gap-7 lg:gap-9" aria-label="Sections">
        <NuxtLink
          v-for="item in nav"
          :key="item.href"
          :to="item.href"
          class="font-mono text-[11px] tracking-[0.16em] uppercase text-ink-soft hover:text-accent transition-colors duration-300"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <!-- Right side -->
      <div class="flex items-center gap-3 sm:gap-5 shrink-0">
        <!-- Theme toggle -->
        <button
          type="button"
          class="inline-flex items-center justify-center w-9 h-9 border border-line text-cream transition-colors duration-300 hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
          :aria-label="isLight ? 'Switch to dark mode' : 'Switch to light mode'"
          :title="isLight ? 'Switch to dark mode' : 'Switch to light mode'"
          @click="toggleTheme"
        >
          <Transition name="theme-icon" mode="out-in">
            <svg
              v-if="isLight"
              key="moon"
              class="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
            <svg
              v-else
              key="sun"
              class="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
          </Transition>
        </button>

        <div class="hidden lg:flex items-center gap-6">
          <span class="flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] uppercase text-ink-soft">
            <span class="relative flex h-1.5 w-1.5">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60"></span>
              <span class="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent"></span>
            </span>
            Open to work
          </span>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 border border-cream px-4 py-2 font-mono text-[11px] tracking-[0.16em] uppercase text-cream transition-colors duration-300 hover:bg-cream hover:text-ink"
          >
            Résumé
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <!-- Mobile toggle -->
        <button
          class="md:hidden flex flex-col justify-center gap-[5px] w-10 h-10"
          @click="isOpen = !isOpen"
          aria-label="Toggle menu"
          :aria-expanded="isOpen"
          aria-controls="mobile-menu"
        >
          <span class="h-px w-6 bg-cream transition-transform duration-300" :class="{ 'translate-y-[6px] rotate-45': isOpen }"></span>
          <span class="h-px w-6 bg-cream transition-opacity duration-300" :class="{ 'opacity-0': isOpen }"></span>
          <span class="h-px w-6 bg-cream transition-transform duration-300" :class="{ '-translate-y-[6px] -rotate-45': isOpen }"></span>
        </button>
      </div>
    </div>

    <!-- Scroll progress -->
    <div class="absolute bottom-0 left-0 h-px w-full bg-line" aria-hidden="true">
      <div
        class="h-full origin-left bg-accent"
        :style="{ transform: `scaleX(${progress})` }"
      ></div>
    </div>

    <!-- Mobile menu -->
    <Transition name="menu">
      <div
        v-if="isOpen"
        id="mobile-menu"
        class="md:hidden bg-ink border-t border-line"
      >
        <nav class="shell flex flex-col py-6" aria-label="Sections">
          <NuxtLink
            v-for="(item, i) in nav"
            :key="item.href"
            :to="item.href"
            class="group flex items-baseline justify-between border-b border-line py-4 last:border-b-0"
            @click="isOpen = false"
          >
            <span class="display text-3xl text-cream group-hover:text-accent transition-colors duration-300">{{ item.label }}</span>
            <span class="font-mono text-[11px] text-ink-soft">0{{ i + 1 }}</span>
          </NuxtLink>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-6 inline-flex items-center justify-between bg-cream px-4 py-3 font-mono text-[11px] tracking-[0.16em] uppercase text-ink"
            @click="isOpen = false"
          >
            View résumé <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const { isLight, toggleTheme } = useTheme()

const isOpen = ref(false)
const progress = ref(0)

const nav = [
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Work', href: '#work' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' }
]

let raf = null

const updateProgress = () => {
  raf = null
  const max = document.documentElement.scrollHeight - window.innerHeight
  progress.value = max > 0 ? Math.min(1, window.scrollY / max) : 0
}

const onScroll = () => {
  if (!raf) raf = requestAnimationFrame(updateProgress)
}

onMounted(() => {
  updateProgress()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (raf) cancelAnimationFrame(raf)
})
</script>

<style scoped>
.menu-enter-active,
.menu-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.theme-icon-enter-active,
.theme-icon-leave-active {
  transition: opacity 0.2s ease, transform 0.3s ease;
}

.theme-icon-enter-from {
  opacity: 0;
  transform: rotate(-90deg) scale(0.6);
}

.theme-icon-leave-to {
  opacity: 0;
  transform: rotate(90deg) scale(0.6);
}
</style>
