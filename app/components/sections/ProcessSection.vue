<template>
  <section id="process" ref="processRef" class="relative text-cream py-16 sm:py-20 lg:py-28 border-y border-line">
    <div class="shell" :class="{ 'is-visible': isVisible }">

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">

        <!-- Sticky heading -->
        <div class="lg:col-span-4 lg:sticky lg:top-28 self-start reveal reveal-left">
          <div class="border-b border-line pb-4">
            <p class="eyebrow text-ink-soft">02 — Process</p>
          </div>
          <h2 class="display mt-6 text-[clamp(2.6rem,5vw,4.75rem)] text-cream">
            How I work<span class="text-accent">.</span>
          </h2>
          <p class="mt-5 max-w-sm text-ink-soft text-sm sm:text-base leading-relaxed">
            A simple loop: understand the problem, build the right thing, then keep raising the bar.
          </p>
        </div>

        <!-- Numbered list -->
        <div class="lg:col-span-8 reveal reveal-up" style="--reveal-delay: 100ms">
          <ol class="border-b border-line">
            <li
              v-for="(item, i) in process"
              :key="item.step"
              class="group border-t border-line transition-colors duration-500 hover:border-accent"
            >
              <div class="grid grid-cols-[auto_1fr] gap-5 sm:gap-10 py-7 sm:py-9">
                <span class="font-mono text-[11px] tracking-[0.14em] text-ink-soft pt-1.5 transition-colors duration-300 group-hover:text-accent">
                  {{ item.step }}
                </span>
                <div class="grid sm:grid-cols-[1fr_1.05fr] gap-3 sm:gap-10 items-start">
                  <h3 class="display text-2xl sm:text-3xl lg:text-[2.5rem] text-cream transition-colors duration-300 group-hover:text-accent">
                    {{ item.title }}
                  </h3>
                  <p class="text-ink-soft text-sm sm:text-base leading-relaxed sm:pt-1.5">
                    {{ item.text }}
                  </p>
                </div>
              </div>
            </li>
          </ol>

          <div class="mt-8 flex items-center justify-between border-t border-line pt-4">
            <span class="eyebrow text-ink-soft">The loop continues</span>
            <span class="font-mono text-[11px] text-ink-soft">03 steps</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const { target: processRef, isVisible } = useReveal()

const process = [
  {
    step: '01',
    title: 'Plan before building',
    text: 'I start by understanding the goal and designing the experience before writing code, so what ships is intuitive, maintainable, and aligned with what people actually need.'
  },
  {
    step: '02',
    title: 'Build scalable solutions',
    text: 'I work across frontend and backend, with a focus on business logic, database design, and responsive, secure interfaces that hold up as the product grows.'
  },
  {
    step: '03',
    title: 'Learn without limits',
    text: 'I keep stretching into new frameworks, mobile development, and security — and I value code review from experienced developers as the fastest way to grow.'
  }
]
</script>
