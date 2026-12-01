<template>
  <div class="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
    <!-- Near-black night sky with soft pink and red glows -->
    <div class="absolute inset-0 sakura-sky" />

    <!-- Falling sakura petals -->
    <canvas ref="canvas" class="absolute inset-0 h-full w-full" />

    <!-- Fine paper grain -->
    <div class="absolute inset-0 grain" />
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const canvas = ref(null)
const PETAL_COUNT = 60
const COLORS = ['#ffb7c5', '#ffc8d6', '#ff9fb8', '#f8d7e0']

let ctx = null
let width = 0
let height = 0
let petals = []
let last = 0
let raf = 0

function makePetal(anywhereY) {
  // depth 0 = far (small, slow, faint), 1 = near (large, fast, bright)
  const depth = Math.random()
  return {
    x: Math.random() * width,
    y: anywhereY ? Math.random() * height : -20,
    size: (5 + Math.random() * 5) * (0.6 + depth * 0.6),
    speed: (15 + Math.random() * 25) * (0.6 + depth * 0.8),
    sway: 10 + Math.random() * 20,
    phase: Math.random() * Math.PI * 2,
    rot: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 1.5,
    alpha: 0.35 + depth * 0.45,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
  }
}

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  width = window.innerWidth
  height = window.innerHeight
  canvas.value.width = width * dpr
  canvas.value.height = height * dpr
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  petals = Array.from({ length: PETAL_COUNT }, () => makePetal(true))
}

function draw(now) {
  const dt = Math.min((now - last) / 1000, 0.05)
  last = now
  ctx.clearRect(0, 0, width, height)

  for (const p of petals) {
    p.y += p.speed * dt
    p.phase += dt
    p.x += Math.sin(p.phase) * p.sway * dt
    p.rot += p.spin * dt
    if (p.y > height + 20) Object.assign(p, makePetal(false))

    ctx.save()
    ctx.translate(p.x, p.y)
    ctx.rotate(p.rot)
    ctx.globalAlpha = p.alpha
    ctx.fillStyle = p.color
    // Sakura petal: rounded body with a notch at the top
    const s = p.size
    ctx.beginPath()
    ctx.moveTo(0, -s * 0.45)
    ctx.bezierCurveTo(s * 0.9, -s * 1.1, s * 1.1, s * 0.3, 0, s * 0.7)
    ctx.bezierCurveTo(-s * 1.1, s * 0.3, -s * 0.9, -s * 1.1, 0, -s * 0.45)
    ctx.fill()
    ctx.restore()
  }

  raf = requestAnimationFrame(draw)
}

onMounted(() => {
  // Users who prefer reduced motion keep the static sky and get no animation.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  ctx = canvas.value.getContext('2d')
  resize()
  window.addEventListener('resize', resize)
  last = performance.now()
  raf = requestAnimationFrame(draw)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  window.removeEventListener('resize', resize)
})
</script>

<style scoped>
.sakura-sky {
  background:
    radial-gradient(ellipse 70% 45% at 50% 100%, rgb(232 64 28 / 0.12), transparent 70%),
    radial-gradient(ellipse 60% 40% at 80% 0%, rgb(255 159 184 / 0.1), transparent 70%),
    linear-gradient(180deg, #050505 0%, #08080a 55%, #120a0c 100%);
}
</style>
