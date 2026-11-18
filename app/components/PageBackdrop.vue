<template>
  <div class="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
    <!-- Ambient brand glow behind the content -->
    <div class="absolute inset-0 transform-gpu backdrop-glow" />

    <!-- Line grid, masked so it fades below the hero and never turns noisy -->
    <div class="absolute inset-0 transform-gpu backdrop-grid" />
  </div>
</template>

<style scoped>
.backdrop-glow {
  background:
    radial-gradient(ellipse 70% 50% at 50% 0%, rgb(74 222 128 / 0.1), transparent 65%),
    radial-gradient(ellipse 45% 35% at 85% 55%, rgb(74 222 128 / 0.06), transparent 70%),
    radial-gradient(ellipse 45% 35% at 10% 85%, rgb(74 222 128 / 0.05), transparent 70%);
  mix-blend-mode: screen;
}

.backdrop-grid {
  background-image:
    linear-gradient(to right, rgb(74 222 128 / 0.07) 1px, transparent 1px),
    linear-gradient(to bottom, rgb(74 222 128 / 0.07) 1px, transparent 1px);
  background-size: 44px 44px;
  mask-image: radial-gradient(ellipse 120% 70% at 50% 15%, black 20%, transparent 85%);
  -webkit-mask-image: radial-gradient(ellipse 120% 70% at 50% 15%, black 20%, transparent 85%);
}
</style>
