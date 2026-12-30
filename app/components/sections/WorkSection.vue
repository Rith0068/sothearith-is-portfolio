<template>
  <section id="work" ref="workRef" class="relative text-cream py-16 sm:py-20 lg:py-28">
    <div class="shell" :class="{ 'is-visible': isVisible }">

      <!-- Section head -->
      <div class="reveal flex items-center justify-between gap-4 border-b border-line pb-4">
        <p class="eyebrow text-ink-soft">03 — Selected Work</p>
        <p class="eyebrow text-ink-soft">{{ filteredProjects.length }} / {{ projects.length }} projects · 2026</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 pt-10 sm:pt-14">
        <div class="lg:col-span-7 reveal reveal-left">
          <h2 class="display text-[clamp(2.6rem,5.6vw,5.25rem)] text-cream">
            Things I've<br>shipped<span class="text-accent">.</span>
          </h2>
        </div>
        <p class="lg:col-span-5 lg:pt-4 max-w-md text-ink-soft text-sm sm:text-base leading-relaxed reveal reveal-right">
          Full-stack products, event platforms, and management systems — built end-to-end with Laravel, Nuxt.js, Next.js, Spring Boot, and modern databases.
        </p>
      </div>

      <!-- Toolbar: search, tech filter, sort -->
      <div class="mt-10 sm:mt-14 border-t border-line pt-4 reveal reveal-up">
        <div class="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
          <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-6">
            <div class="flex flex-col gap-2">
              <label for="project-search" class="eyebrow text-ink-soft">Search projects</label>
              <input
                id="project-search"
                v-model="query"
                type="search"
                placeholder="Type to filter"
                class="w-full sm:w-72 border border-line bg-transparent px-4 py-3 font-mono text-[11px] tracking-[0.16em] uppercase text-cream placeholder:text-ink-soft/60 transition-colors duration-300 focus:border-accent focus:outline-none"
              >
            </div>

            <div class="flex flex-col gap-2">
              <label for="project-tech" class="eyebrow text-ink-soft">Tech</label>
              <div class="relative">
                <select
                  id="project-tech"
                  v-model="activeTag"
                  class="w-full appearance-none border border-line bg-transparent py-3 pl-4 pr-10 font-mono text-[11px] tracking-[0.16em] uppercase text-cream transition-colors duration-300 focus:border-accent focus:outline-none"
                >
                  <option value="all">All tech</option>
                  <option v-for="tag in allTags" :key="tag" :value="tag" class="bg-ink text-cream">
                    {{ tag }} ({{ tagCounts.get(tag) }})
                  </option>
                </select>
                <span class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-mono text-[10px] text-ink-soft" aria-hidden="true">▾</span>
              </div>
            </div>
          </div>

          <div class="flex flex-wrap items-end gap-4 sm:gap-6">
            <div class="flex flex-col gap-2">
              <span class="eyebrow text-ink-soft">Sort</span>
              <div class="inline-flex border border-line" role="group" aria-label="Sort projects">
                <button
                  type="button"
                  class="px-4 py-3 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                  :class="sort === 'curated' ? 'bg-cream text-ink' : 'text-ink-soft hover:text-accent'"
                  :aria-pressed="sort === 'curated'"
                  @click="sort = 'curated'"
                >
                  Curated
                </button>
                <button
                  type="button"
                  class="border-l border-line px-4 py-3 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                  :class="sort === 'az' ? 'bg-cream text-ink' : 'text-ink-soft hover:text-accent'"
                  :aria-pressed="sort === 'az'"
                  @click="sort = 'az'"
                >
                  A–Z
                </button>
              </div>
            </div>

            <button
              v-if="hasActiveFilters"
              type="button"
              class="pb-3 font-mono text-[11px] tracking-[0.16em] uppercase text-ink-soft transition-colors duration-300 hover:text-accent"
              @click="clearFilters"
            >
              Clear filters ×
            </button>
          </div>
        </div>
      </div>

      <p class="sr-only" role="status" aria-live="polite">
        {{ filteredProjects.length }} projects found. Page {{ page }} of {{ totalPages }}.
      </p>

      <!-- Catalog -->
      <ol :key="page" class="mt-6 sm:mt-8 border-b border-line reveal reveal-up">
        <li v-if="!filteredProjects.length" class="border-t border-line py-10 flex flex-wrap items-center justify-between gap-4 text-sm text-ink-soft">
          <span>No projects match your current filters.</span>
          <button
            type="button"
            class="font-mono text-[11px] tracking-[0.16em] uppercase text-cream underline-sweep transition-colors duration-300 hover:text-accent"
            @click="clearFilters"
          >
            Clear filters
          </button>
        </li>
        <li v-for="(project, i) in pageProjects" :key="project.title" class="work-row" :style="{ '--row-i': i }">
          <a
            :href="project.link"
            target="_blank"
            rel="noopener noreferrer"
            class="group block border-t border-line transition-colors duration-500 hover:border-accent"
          >
            <div class="grid grid-cols-[2rem_1fr_auto] sm:grid-cols-[3.5rem_1fr_auto] gap-4 sm:gap-8 py-6 sm:py-8">
              <span class="font-mono text-[11px] tracking-[0.14em] text-ink-soft pt-2 transition-colors duration-300 group-hover:text-accent">
                {{ String(project.order).padStart(2, '0') }}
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

      <!-- Pagination -->
      <nav
        v-if="filteredProjects.length"
        class="mt-6 sm:mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between reveal reveal-up"
        aria-label="Projects pagination"
      >
        <p class="eyebrow text-ink-soft">
          Showing {{ pad(rangeStart) }}–{{ pad(rangeEnd) }} of {{ pad(filteredProjects.length) }}
        </p>

        <div class="flex items-center justify-between sm:justify-end gap-2">
          <button
            type="button"
            class="pg-btn pg-nav"
            :disabled="page === 1"
            aria-label="Previous page"
            @click="goToPage(page - 1)"
          >
            <span aria-hidden="true">←</span> Prev
          </button>

          <div class="flex items-center gap-2">
            <template v-for="(item, idx) in paginationItems" :key="`${item}-${idx}`">
              <span v-if="item === '…'" class="px-1 font-mono text-[11px] text-ink-soft" aria-hidden="true">…</span>
              <button
                v-else
                type="button"
                class="pg-btn pg-num"
                :class="page === item ? 'border-cream bg-cream text-ink' : 'text-ink-soft hover:border-accent hover:text-accent'"
                :aria-label="`Page ${item}`"
                :aria-current="page === item ? 'page' : undefined"
                @click="goToPage(item)"
              >
                {{ pad(item) }}
              </button>
            </template>
          </div>

          <button
            type="button"
            class="pg-btn pg-nav"
            :disabled="page === totalPages"
            aria-label="Next page"
            @click="goToPage(page + 1)"
          >
            Next <span aria-hidden="true">→</span>
          </button>
        </div>
      </nav>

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

const PAGE_SIZE = 5

const { target: workRef, isVisible } = useReveal()

const projects = computed(() => projectsData)

const query = ref('')
const activeTag = ref('all')
const sort = ref('curated')
const page = ref(1)

const pad = (n) => String(n).padStart(2, '0')

const tagCounts = computed(() => {
  const counts = new Map()
  for (const project of projects.value) {
    for (const tag of project.tags ?? []) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1)
    }
  }
  return counts
})

const allTags = computed(() =>
  [...tagCounts.value.keys()].sort(
    (a, b) => tagCounts.value.get(b) - tagCounts.value.get(a) || a.localeCompare(b)
  )
)

const filteredProjects = computed(() => {
  const q = query.value.trim().toLowerCase()
  const tag = activeTag.value

  let list = projects.value.filter((project) => {
    if (tag !== 'all' && !(project.tags ?? []).includes(tag)) return false
    if (!q) return true
    return [project.title, project.description, ...(project.tags ?? [])]
      .join(' ')
      .toLowerCase()
      .includes(q)
  })

  if (sort.value === 'az') {
    list = [...list].sort((a, b) => a.title.localeCompare(b.title))
  }
  return list
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredProjects.value.length / PAGE_SIZE)))

const pageProjects = computed(() => {
  const start = (page.value - 1) * PAGE_SIZE
  return filteredProjects.value
    .slice(start, start + PAGE_SIZE)
    .map((project, i) => ({ ...project, order: start + i + 1 }))
})

const rangeStart = computed(() => (filteredProjects.value.length ? (page.value - 1) * PAGE_SIZE + 1 : 0))
const rangeEnd = computed(() => Math.min(page.value * PAGE_SIZE, filteredProjects.value.length))

const paginationItems = computed(() => {
  const total = totalPages.value
  const current = page.value
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)

  const wanted = new Set([1, total, current - 1, current, current + 1])
  const pages = [...wanted].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b)
  const items = []
  let prev = 0
  for (const p of pages) {
    if (prev && p - prev > 1) items.push('…')
    items.push(p)
    prev = p
  }
  return items
})

const hasActiveFilters = computed(
  () => query.value.trim() !== '' || activeTag.value !== 'all' || sort.value !== 'curated'
)

watch([query, activeTag, sort], () => {
  page.value = 1
})

watch(totalPages, (total) => {
  if (page.value > total) page.value = total
})

const goToPage = (target) => {
  if (target < 1 || target > totalPages.value || target === page.value) return
  page.value = target

  const el = workRef.value
  if (!el) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
}

const clearFilters = () => {
  query.value = ''
  activeTag.value = 'all'
  sort.value = 'curated'
  page.value = 1
}
</script>

<style scoped>
.pg-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 2.75rem;
  height: 2.75rem;
  padding-inline: 0.75rem;
  border: 1px solid var(--line);
  background: transparent;
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--cream);
  transition: color 0.3s ease, border-color 0.3s ease, background-color 0.3s ease;
}

.pg-btn:focus-visible {
  outline: none;
  box-shadow: 0 0 0 1px var(--accent);
}

.pg-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.pg-nav {
  gap: 0.5rem;
}

.pg-num {
  padding-inline: 0;
}

.work-row {
  animation: work-row-in 0.55s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: calc(var(--row-i, 0) * 70ms);
}

@keyframes work-row-in {
  from {
    opacity: 0;
    transform: translate3d(0, 14px, 0);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .work-row {
    animation: none;
  }
}
</style>
