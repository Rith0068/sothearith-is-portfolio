<template>
  <div class="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
    <!-- Dreamy sakura sky -->
    <div class="absolute inset-0 sakura-sky" />

    <!-- Hazy mountains on the horizon -->
    <canvas ref="mountainCanvas" class="absolute inset-0 h-full w-full mountains" />

    <!-- Static depth-of-field layer: bokeh, branches, blossom clusters -->
    <canvas ref="sceneCanvas" class="absolute inset-0 h-full w-full scene" />

    <!-- Falling petals and blossoms -->
    <canvas ref="canvas" class="absolute inset-0 h-full w-full petals" />

    <!-- Fine paper grain -->
    <div class="absolute inset-0 grain" />
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

const { isLight } = useTheme()

const canvas = ref(null)
const sceneCanvas = ref(null)
const mountainCanvas = ref(null)

const PETAL_COUNT = 60
const BLOSSOM_COUNT = 8
const SPRITE_BOX = 128
const BLOSSOM_BOX = 256
const BLOSSOM_RADIUS = BLOSSOM_BOX * 0.36
const BASE_VIEWPORT = 1440 * 900
// Render natively up to 4K (3840 x 2160) on hi-DPI screens.
const MAX_RENDER_PIXELS = 3840 * 2160

const PALETTES = {
  light: {
    petals: [
      ['#cf6288', '#f2a3bc', '#fff0f5'],
      ['#c25579', '#ed92ae', '#ffe3ec'],
      ['#dd7a9c', '#f7b8ca', '#fff5f8'],
      ['#b94e73', '#e98aa7', '#fdd9e4'],
    ],
    blossom: {
      core: '#a3385b',
      center: '#d16d8e',
      mid: '#f4b0c4',
      pale: '#fff3f6',
      stamen: '#b25a75',
      pollen: '#e9c577',
    },
    branch: 'rgba(84, 50, 54, 0.6)',
    branchHighlight: 'rgba(255, 240, 232, 0.26)',
    barkLight: 'rgba(170, 128, 118, 0.38)',
    barkDark: 'rgba(48, 28, 30, 0.45)',
    bokeh: [
      [255, 236, 224],
      [255, 205, 177],
      [255, 176, 196],
      [248, 152, 166],
      [255, 247, 240],
    ],
    bokehAlpha: [0.03, 0.12],
    mountains: {
      glow: 'rgba(255, 234, 224, 0.42)',
      glowFade: 'rgba(255, 234, 224, 0)',
      sun: 'rgba(255, 254, 250, 0.98)',
      sunEdge: 'rgba(255, 222, 210, 0.96)',
      ridge: 'rgba(122, 152, 190, 0.48)',
      ridgeFade: 'rgba(122, 152, 190, 0.03)',
      fuji: 'rgba(82, 114, 164, 0.82)',
      fujiFade: 'rgba(118, 146, 188, 0.08)',
      snow: 'rgba(255, 254, 252, 0.96)',
      snowFade: 'rgba(255, 252, 250, 0.2)',
      snowStreak: 'rgba(255, 255, 255, 0.45)',
      cloud: 'rgba(255, 252, 248, 0.5)',
      cloudFade: 'rgba(255, 252, 248, 0)',
      mist: 'rgba(228, 238, 252, 0.22)',
      mistFade: 'rgba(228, 238, 252, 0)',
      hill: 'rgba(156, 172, 204, 0.42)',
      hillFade: 'rgba(156, 172, 204, 0.04)',
    },
  },
  dark: {
    petals: [
      ['#7d2c49', '#c05f82', '#f6c4d5'],
      ['#8c3352', '#cd6f90', '#f9d2de'],
      ['#6f2440', '#b55276', '#f0b3c7'],
      ['#953b5c', '#d77e9c', '#fbdae5'],
    ],
    blossom: {
      core: '#5e1c30',
      center: '#a33f5d',
      mid: '#d17896',
      pale: '#f6c3d3',
      stamen: '#c07a8e',
      pollen: '#d9b26a',
    },
    branch: 'rgba(34, 20, 28, 0.9)',
    branchHighlight: 'rgba(255, 220, 232, 0.2)',
    barkLight: 'rgba(132, 92, 112, 0.36)',
    barkDark: 'rgba(6, 3, 8, 0.6)',
    bokeh: [
      [255, 196, 168],
      [255, 146, 174],
      [214, 100, 132],
      [255, 224, 210],
    ],
    bokehAlpha: [0.025, 0.08],
    mountains: {
      glow: 'rgba(255, 198, 208, 0.26)',
      glowFade: 'rgba(255, 198, 208, 0)',
      sun: 'rgba(255, 248, 242, 0.98)',
      sunEdge: 'rgba(255, 216, 204, 0.94)',
      ridge: 'rgba(120, 150, 206, 0.52)',
      ridgeFade: 'rgba(120, 150, 206, 0.03)',
      fuji: 'rgba(56, 90, 150, 0.96)',
      fujiFade: 'rgba(70, 104, 160, 0.1)',
      snow: 'rgba(234, 244, 255, 0.94)',
      snowFade: 'rgba(224, 238, 255, 0.14)',
      snowStreak: 'rgba(226, 240, 255, 0.42)',
      cloud: 'rgba(190, 204, 236, 0.12)',
      cloudFade: 'rgba(190, 204, 236, 0)',
      mist: 'rgba(128, 158, 208, 0.16)',
      mistFade: 'rgba(128, 158, 208, 0)',
      hill: 'rgba(28, 22, 48, 0.8)',
      hillFade: 'rgba(32, 24, 52, 0.16)',
    },
  },
}

const palette = computed(() => (isLight.value ? PALETTES.light : PALETTES.dark))

let ctx = null
let width = 0
let height = 0
let petals = []
let blossoms = []
let petalSprites = []
let blossomSprites = null
let last = 0
let raf = 0

// Scroll-driven camera dolly: the scene keeps moving toward the viewer for
// the whole page, with nearer layers growing faster (petals > branches > Fuji).
const zoom = { mountains: 1, scene: 1, petals: 1 }

function updateZoom(dt) {
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
  const eased = Math.min(1, Math.max(0, window.scrollY / max))
  const targets = {
    mountains: 1 + eased * 0.42,
    scene: 1 + eased * 0.82,
    petals: 1 + eased * 1.05,
  }
  const k = 1 - Math.exp(-dt * 6)

  zoom.mountains += (targets.mountains - zoom.mountains) * k
  zoom.scene += (targets.scene - zoom.scene) * k
  zoom.petals += (targets.petals - zoom.petals) * k

  if (mountainCanvas.value) {
    mountainCanvas.value.style.transform = `scale(${zoom.mountains.toFixed(4)})`
  }
  if (sceneCanvas.value) {
    sceneCanvas.value.style.transform = `scale(${zoom.scene.toFixed(4)})`
  }
  if (canvas.value) {
    canvas.value.style.transform = `scale(${zoom.petals.toFixed(4)})`
  }
}

function getRenderScale() {
  const dpr = window.devicePixelRatio || 1
  const fit = Math.sqrt(MAX_RENDER_PIXELS / (window.innerWidth * window.innerHeight))
  return Math.max(1, Math.min(dpr, fit))
}

function getParticleCounts() {
  const factor = Math.sqrt((window.innerWidth * window.innerHeight) / BASE_VIEWPORT)
  return {
    petals: Math.round(Math.min(140, Math.max(36, PETAL_COUNT * factor))),
    blossoms: Math.round(Math.min(14, Math.max(5, BLOSSOM_COUNT * factor))),
  }
}

function mulberry32(seed) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Sakura petal silhouette: rounded body with the classic notch at the tip.
function petalPath(g, s) {
  g.beginPath()
  g.moveTo(0, s * 0.16)
  g.bezierCurveTo(s * 0.64, s * 0.04, s * 0.58, -s * 0.72, s * 0.27, -s * 0.98)
  g.quadraticCurveTo(0, -s * 0.8, -s * 0.27, -s * 0.98)
  g.bezierCurveTo(-s * 0.58, -s * 0.72, -s * 0.64, s * 0.04, 0, s * 0.16)
  g.closePath()
}

function paintPetal(g, stops) {
  g.translate(SPRITE_BOX / 2, SPRITE_BOX * 0.56)

  const s = SPRITE_BOX * 0.36
  const grad = g.createLinearGradient(0, s * 0.16, 0, -s)
  grad.addColorStop(0, stops[0])
  grad.addColorStop(0.52, stops[1])
  grad.addColorStop(1, stops[2])

  g.fillStyle = grad
  petalPath(g, s)
  g.fill()
  g.strokeStyle = 'rgba(150, 62, 92, 0.22)'
  g.lineWidth = 0.9
  g.stroke()

  // Central vein and soft side veins for a photographic feel.
  g.strokeStyle = 'rgba(255, 255, 255, 0.42)'
  g.lineWidth = 1
  g.beginPath()
  g.moveTo(0, s * 0.1)
  g.quadraticCurveTo(s * 0.05, -s * 0.42, 0, -s * 0.82)
  g.stroke()

  g.strokeStyle = 'rgba(255, 255, 255, 0.2)'
  g.lineWidth = 0.7
  for (const dir of [-1, 1]) {
    g.beginPath()
    g.moveTo(0, -s * 0.12)
    g.quadraticCurveTo(dir * s * 0.22, -s * 0.4, dir * s * 0.18, -s * 0.62)
    g.stroke()
  }
}

function createPetalSprite(stops, soft = false) {
  const dpr = 3
  const c = document.createElement('canvas')
  c.width = SPRITE_BOX * dpr
  c.height = SPRITE_BOX * dpr
  const g = c.getContext('2d')

  if (soft) {
    // Paint tiny, then upscale for a natural out-of-focus edge.
    const low = document.createElement('canvas')
    low.width = 36
    low.height = 36
    const lg = low.getContext('2d')
    lg.scale(36 / SPRITE_BOX, 36 / SPRITE_BOX)
    paintPetal(lg, stops)
    g.scale(dpr, dpr)
    g.imageSmoothingEnabled = true
    g.drawImage(low, 0, 0, SPRITE_BOX, SPRITE_BOX)
  } else {
    g.scale(dpr, dpr)
    paintPetal(g, stops)
  }

  return c
}

function paintBlossom(g, pal) {
  g.translate(BLOSSOM_BOX / 2, BLOSSOM_BOX / 2)

  const r = BLOSSOM_RADIUS
  const angles = [0.05, 1.31, 2.56, 3.83, 5.08]

  for (const angle of angles) {
    g.save()
    g.rotate(angle)

    const grad = g.createLinearGradient(0, 0, 0, -r)
    grad.addColorStop(0, pal.center)
    grad.addColorStop(0.48, pal.mid)
    grad.addColorStop(1, pal.pale)
    g.fillStyle = grad
    petalPath(g, r)
    g.fill()
    g.strokeStyle = 'rgba(160, 70, 98, 0.2)'
    g.lineWidth = 1.1
    g.stroke()

    g.strokeStyle = 'rgba(255, 255, 255, 0.3)'
    g.lineWidth = 1.4
    g.beginPath()
    g.moveTo(0, -r * 0.08)
    g.quadraticCurveTo(r * 0.04, -r * 0.45, 0, -r * 0.86)
    g.stroke()
    g.restore()
  }

  const core = g.createRadialGradient(0, 0, 0, 0, 0, r * 0.2)
  core.addColorStop(0, pal.core)
  core.addColorStop(1, pal.center)
  g.fillStyle = core
  g.beginPath()
  g.arc(0, 0, r * 0.16, 0, Math.PI * 2)
  g.fill()

  const rand = mulberry32(0x1234ab)
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + rand() * 0.2
    const len = r * (0.2 + rand() * 0.14)
    const x = Math.cos(a) * len
    const y = Math.sin(a) * len

    g.strokeStyle = pal.stamen
    g.globalAlpha = 0.75
    g.lineWidth = 1.2
    g.beginPath()
    g.moveTo(Math.cos(a) * r * 0.06, Math.sin(a) * r * 0.06)
    g.lineTo(x, y)
    g.stroke()

    g.globalAlpha = 1
    g.fillStyle = pal.pollen
    g.beginPath()
    g.arc(x, y, 2, 0, Math.PI * 2)
    g.fill()
  }
}

function createBlossomSprite(pal, soft = false) {
  const dpr = 2
  const c = document.createElement('canvas')
  c.width = BLOSSOM_BOX * dpr
  c.height = BLOSSOM_BOX * dpr
  const g = c.getContext('2d')

  if (soft) {
    const low = document.createElement('canvas')
    low.width = 80
    low.height = 80
    const lg = low.getContext('2d')
    lg.scale(80 / BLOSSOM_BOX, 80 / BLOSSOM_BOX)
    paintBlossom(lg, pal)
    g.scale(dpr, dpr)
    g.imageSmoothingEnabled = true
    g.drawImage(low, 0, 0, BLOSSOM_BOX, BLOSSOM_BOX)
  } else {
    g.scale(dpr, dpr)
    paintBlossom(g, pal)
  }

  return c
}

function buildSprites() {
  const pal = palette.value
  petalSprites = pal.petals.map((stops) => ({
    sharp: createPetalSprite(stops),
    soft: createPetalSprite(stops, true),
  }))
  blossomSprites = {
    sharp: createBlossomSprite(pal.blossom),
    soft: createBlossomSprite(pal.blossom, true),
  }
}

function makePetal(anywhereY) {
  const depth = Math.random()
  return {
    x: Math.random() * width,
    y: anywhereY ? Math.random() * height : -30,
    size: (7 + Math.random() * 8) * (0.65 + depth * 0.6),
    speed: (18 + Math.random() * 26) * (0.65 + depth * 0.7),
    sway: 12 + Math.random() * 24,
    swaySpeed: 0.7 + Math.random() * 0.9,
    phase: Math.random() * Math.PI * 2,
    rot: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 1.6,
    flutter: Math.random() * Math.PI * 2,
    flutterSpeed: 1.6 + Math.random() * 2.2,
    alpha: 0.4 + depth * 0.5,
    sprite: Math.floor(Math.random() * palette.value.petals.length),
    soft: Math.random() < 0.32,
  }
}

function makeBlossom(anywhereY) {
  const depth = Math.random()
  return {
    x: Math.random() * width,
    y: anywhereY ? Math.random() * height : -90,
    r: (9 + Math.random() * 12) * (0.7 + depth * 0.6),
    speed: (11 + Math.random() * 16) * (0.7 + depth * 0.7),
    sway: 12 + Math.random() * 24,
    swaySpeed: 0.5 + Math.random() * 0.7,
    phase: Math.random() * Math.PI * 2,
    rot: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.45,
    flutter: Math.random() * Math.PI * 2,
    flutterSpeed: 0.8 + Math.random() * 1.2,
    alpha: 0.45 + depth * 0.4,
    soft: Math.random() < 0.28,
  }
}

function drawBranchBlossom(g, x, y, r, rot, alpha) {
  if (!blossomSprites) return
  const f = r / BLOSSOM_RADIUS
  g.save()
  g.translate(x, y)
  g.rotate(rot)
  g.globalAlpha = alpha
  g.drawImage(
    blossomSprites.sharp,
    -(BLOSSOM_BOX / 2) * f,
    -(BLOSSOM_BOX / 2) * f,
    BLOSSOM_BOX * f,
    BLOSSOM_BOX * f
  )
  g.restore()
}

function drawBranchTree(g, x, y, angle, length, thickness, depth, rand, flowerScale = 1) {
  if (depth <= 0 || length < 7) return

  const sway = (rand() - 0.5) * 0.55
  const endX = x + Math.cos(angle + sway) * length
  const endY = y + Math.sin(angle + sway) * length
  const midX = x + Math.cos(angle + sway * 0.3) * length * 0.5
  const midY = y + Math.sin(angle + sway * 0.3) * length * 0.5
  const pal = palette.value

  g.strokeStyle = pal.branch
  g.lineWidth = thickness
  g.lineCap = 'round'
  g.beginPath()
  g.moveTo(x, y)
  g.quadraticCurveTo(midX, midY, endX, endY)
  g.stroke()

  g.strokeStyle = pal.branchHighlight
  g.lineWidth = Math.max(thickness * 0.35, 0.6)
  g.beginPath()
  g.moveTo(x, y - thickness * 0.18)
  g.quadraticCurveTo(midX, midY - thickness * 0.18, endX, endY - thickness * 0.18)
  g.stroke()

  // Bark flecks for texture on the thicker limbs.
  if (thickness > 1.8) {
    const flecks = Math.max(1, Math.floor(length / 26))
    for (let i = 0; i < flecks; i++) {
      const t = 0.1 + rand() * 0.8
      const bx = x + (endX - x) * t + (rand() - 0.5) * thickness * 0.5
      const by = y + (endY - y) * t + (rand() - 0.5) * thickness * 0.5
      const fleckAngle = angle + Math.PI / 2 + (rand() - 0.5) * 0.8
      const fleckLength = Math.max(1.5, thickness * (0.35 + rand() * 0.5))

      g.strokeStyle = rand() > 0.45 ? pal.barkLight : pal.barkDark
      g.lineWidth = Math.max(0.5, thickness * 0.16)
      g.beginPath()
      g.moveTo(bx, by)
      g.lineTo(
        bx + Math.cos(fleckAngle) * fleckLength,
        by + Math.sin(fleckAngle) * fleckLength
      )
      g.stroke()
    }
  }

  if (depth <= 2) {
    const flowers = 1 + Math.floor(rand() * 2)
    for (let i = 0; i < flowers; i++) {
      const t = 0.4 + rand() * 0.6
      const fx = x + (endX - x) * t + (rand() - 0.5) * 14
      const fy = y + (endY - y) * t + (rand() - 0.5) * 14
      drawBranchBlossom(
        g,
        fx,
        fy,
        (5 + rand() * 8) * flowerScale,
        rand() * Math.PI * 2,
        0.55 + rand() * 0.35
      )
    }
  }

  const children = depth > 2 ? 2 : rand() > 0.35 ? 2 : 1
  for (let i = 0; i < children; i++) {
    drawBranchTree(
      g,
      endX,
      endY,
      angle + sway + (rand() - 0.5) * 1.2 + 0.1,
      length * (0.58 + rand() * 0.16),
      thickness * 0.62,
      depth - 1,
      rand,
      flowerScale
    )
  }
}

function ridgePoints(w, baseY, amplitude, rand) {
  let points = [
    { x: -30, y: baseY },
    { x: w + 30, y: baseY },
  ]
  let disp = amplitude

  for (let pass = 0; pass < 6; pass++) {
    const next = []
    for (let i = 0; i < points.length - 1; i++) {
      const a = points[i]
      const b = points[i + 1]
      const x = (a.x + b.x) / 2
      const taper = Math.sin(Math.PI * Math.min(1, Math.max(0, x / w)))
      const y = (a.y + b.y) / 2 - rand() * disp * (0.35 + taper * 0.65)
      next.push(a, { x, y })
    }
    next.push(points[points.length - 1])
    points = next
    disp *= 0.52
  }

  return points
}

function drawRidge(g, w, h, baseY, amplitude, fill, rand) {
  const points = ridgePoints(w, baseY, amplitude, rand)

  g.beginPath()
  g.moveTo(points[0].x, baseY + h)
  g.lineTo(points[0].x, points[0].y)
  for (const p of points) g.lineTo(p.x, p.y)
  g.lineTo(points[points.length - 1].x, baseY + h)
  g.closePath()
  g.fillStyle = fill
  g.fill()
}

function fujiPath(g, cx, peakY, baseY, halfWidth) {
  const rise = baseY - peakY
  const summit = halfWidth * 0.035

  g.beginPath()
  g.moveTo(cx - halfWidth, baseY)
  g.bezierCurveTo(
    cx - halfWidth * 0.55,
    baseY - rise * 0.02,
    cx - halfWidth * 0.16,
    peakY + rise * 0.18,
    cx - summit,
    peakY
  )
  g.lineTo(cx + summit, peakY)
  g.bezierCurveTo(
    cx + halfWidth * 0.16,
    peakY + rise * 0.18,
    cx + halfWidth * 0.55,
    baseY - rise * 0.02,
    cx + halfWidth,
    baseY
  )
  g.closePath()
}

function drawClouds(g, w, h, pal) {
  const rand = mulberry32(0xc10d5)

  for (let i = 0; i < 7; i++) {
    const x = w * (0.05 + rand() * 0.9)
    const y = h * (0.28 + rand() * 0.34)
    const rx = w * (0.16 + rand() * 0.22)
    const ry = h * (0.02 + rand() * 0.03)

    g.save()
    g.translate(x, y)
    g.scale(rx, ry)
    const grad = g.createRadialGradient(0, 0, 0, 0, 0, 1)
    grad.addColorStop(0, pal.cloud)
    grad.addColorStop(1, pal.cloudFade)
    g.fillStyle = grad
    g.beginPath()
    g.arc(0, 0, 1, 0, Math.PI * 2)
    g.fill()
    g.restore()
  }
}

function drawMountains() {
  const el = mountainCanvas.value
  if (!el) return

  const w = window.innerWidth
  const h = window.innerHeight
  const scale = getRenderScale()
  el.width = Math.round(w * scale)
  el.height = Math.round(h * scale)

  const g = el.getContext('2d')
  g.setTransform(scale, 0, 0, scale, 0, 0)
  g.clearRect(0, 0, w, h)

  const pal = palette.value.mountains
  const horizon = h * 0.78

  // Crisp sun/moon disc with a soft halo for a clear focal point in the sky.
  const sunX = w * 0.8
  const sunY = h * 0.24
  const sunRadius = Math.max(18, Math.min(w, h) * 0.038)
  const halo = g.createRadialGradient(sunX, sunY, sunRadius * 0.4, sunX, sunY, sunRadius * 7)
  halo.addColorStop(0, pal.glow)
  halo.addColorStop(1, pal.glowFade)
  g.fillStyle = halo
  g.beginPath()
  g.arc(sunX, sunY, sunRadius * 7, 0, Math.PI * 2)
  g.fill()

  const sunGrad = g.createRadialGradient(
    sunX - sunRadius * 0.25,
    sunY - sunRadius * 0.25,
    sunRadius * 0.1,
    sunX,
    sunY,
    sunRadius
  )
  sunGrad.addColorStop(0, pal.sun)
  sunGrad.addColorStop(1, pal.sunEdge)
  g.fillStyle = sunGrad
  g.beginPath()
  g.arc(sunX, sunY, sunRadius, 0, Math.PI * 2)
  g.fill()

  // Wispy high clouds.
  drawClouds(g, w, h, pal)

  // Distant, cool ridge line.
  const ridgeGrad = g.createLinearGradient(0, horizon - h * 0.22, 0, horizon + h * 0.05)
  ridgeGrad.addColorStop(0, pal.ridge)
  ridgeGrad.addColorStop(1, pal.ridgeFade)
  drawRidge(g, w, h, horizon - h * 0.09, h * 0.16, ridgeGrad, mulberry32(0x7a11ce))

  // Mount Fuji silhouette with a crisp snow cap.
  const cx = w * 0.58
  const peakY = h * 0.57
  const halfWidth = Math.min(w * 0.22, h * 0.56)
  const rise = horizon - peakY

  const fujiGrad = g.createLinearGradient(0, peakY, 0, horizon + h * 0.06)
  fujiGrad.addColorStop(0, pal.fuji)
  fujiGrad.addColorStop(0.72, pal.fuji)
  fujiGrad.addColorStop(1, pal.fujiFade)
  g.fillStyle = fujiGrad
  fujiPath(g, cx, peakY, horizon, halfWidth)
  g.fill()

  g.save()
  fujiPath(g, cx, peakY, horizon, halfWidth)
  g.clip()

  const capDepth = rise * 0.4
  const capGrad = g.createLinearGradient(0, peakY, 0, peakY + capDepth)
  capGrad.addColorStop(0, pal.snow)
  capGrad.addColorStop(1, pal.snowFade)
  g.fillStyle = capGrad

  g.beginPath()
  g.moveTo(cx - halfWidth, peakY - 20)
  g.lineTo(cx + halfWidth, peakY - 20)
  g.lineTo(cx + halfWidth, peakY + capDepth)
  const teeth = 10
  for (let i = teeth; i >= 0; i--) {
    const t = i / teeth
    const x = cx - halfWidth + 2 * halfWidth * t
    const jag = (i % 2 === 0 ? 0 : capDepth * 0.28) + Math.sin(t * Math.PI) * capDepth * 0.12
    g.lineTo(x, peakY + capDepth * 0.72 + jag)
  }
  g.closePath()
  g.fill()

  // Snow gullies running down from the cap.
  const streakRand = mulberry32(0x5eed)
  g.strokeStyle = pal.snowStreak
  g.lineCap = 'round'
  g.lineWidth = Math.max(1, halfWidth * 0.006)
  for (let i = 0; i < 5; i++) {
    const t = 0.22 + streakRand() * 0.56
    const x = cx - halfWidth + 2 * halfWidth * t
    const y0 = peakY + rise * 0.04
    const y1 = peakY + capDepth * (0.9 + streakRand() * 0.8)
    g.beginPath()
    g.moveTo(x, y0)
    g.quadraticCurveTo(
      x + (streakRand() - 0.5) * halfWidth * 0.04,
      (y0 + y1) / 2,
      x + (streakRand() - 0.5) * halfWidth * 0.06,
      y1
    )
    g.stroke()
  }
  g.restore()

  // Atmospheric haze over the mountain base (kept light so the silhouette stays clear).
  const mist = g.createLinearGradient(0, horizon - h * 0.08, 0, horizon + h * 0.08)
  mist.addColorStop(0, pal.mistFade)
  mist.addColorStop(0.5, pal.mist)
  mist.addColorStop(1, pal.mistFade)
  g.fillStyle = mist
  g.fillRect(0, horizon - h * 0.08, w, h * 0.16)

  // Low foothills in front of the peak for a clear foreground plane.
  const hillGrad = g.createLinearGradient(0, horizon - h * 0.02, 0, horizon + h * 0.12)
  hillGrad.addColorStop(0, pal.hill)
  hillGrad.addColorStop(1, pal.hillFade)
  drawRidge(g, w, h, horizon + h * 0.045, h * 0.055, hillGrad, mulberry32(0x0badf00d))
}

function drawScene() {
  drawMountains()

  const el = sceneCanvas.value
  if (!el) return

  const w = window.innerWidth
  const h = window.innerHeight
  const scale = getRenderScale()
  el.width = Math.round(w * scale)
  el.height = Math.round(h * scale)

  const g = el.getContext('2d')
  g.setTransform(scale, 0, 0, scale, 0, 0)
  g.clearRect(0, 0, w, h)

  const pal = palette.value
  const rand = mulberry32(0x5a6b7c)

  // Soft bokeh lights, kept subtle so the sky reads clean and uncluttered.
  const bokehCount = Math.round((w * h) / 60000)
  for (let i = 0; i < bokehCount; i++) {
    const x = rand() * w
    const y = rand() * h
    const radius = 8 + Math.pow(rand(), 1.6) * Math.min(w, h) * 0.085
    const col = pal.bokeh[Math.floor(rand() * pal.bokeh.length)]
    const a = pal.bokehAlpha[0] + rand() * (pal.bokehAlpha[1] - pal.bokehAlpha[0])

    const grad = g.createRadialGradient(x, y, 0, x, y, radius)
    grad.addColorStop(0, `rgba(${col[0]}, ${col[1]}, ${col[2]}, ${a})`)
    grad.addColorStop(0.65, `rgba(${col[0]}, ${col[1]}, ${col[2]}, ${a * 0.55})`)
    grad.addColorStop(1, `rgba(${col[0]}, ${col[1]}, ${col[2]}, 0)`)
    g.fillStyle = grad
    g.beginPath()
    g.arc(x, y, radius, 0, Math.PI * 2)
    g.fill()
  }

  // Cherry-blossom branches hanging in from the top corners, scaled up for large displays.
  const branchScale = Math.max(1, Math.min(2, w / 1600))
  const branchRand = mulberry32(0x51f00d)
  drawBranchTree(
    g,
    w + 10,
    -14,
    Math.PI * 0.67,
    Math.min(w * 0.2, 250 * branchScale),
    11 * branchScale,
    5,
    branchRand,
    branchScale
  )
  drawBranchTree(
    g,
    -14,
    -10,
    Math.PI * 0.33,
    Math.min(w * 0.13, 165 * branchScale),
    7 * branchScale,
    4,
    branchRand,
    branchScale
  )

  // Matching branch reaching up from the bottom-right corner.
  drawBranchTree(
    g,
    w + 10,
    h + 14,
    -Math.PI * 0.67,
    Math.min(w * 0.15, 185 * branchScale),
    8 * branchScale,
    4,
    branchRand,
    branchScale
  )
}

function resize() {
  width = window.innerWidth
  height = window.innerHeight

  drawScene()

  if (!ctx) return

  const scale = getRenderScale()
  canvas.value.width = Math.round(width * scale)
  canvas.value.height = Math.round(height * scale)
  ctx.setTransform(scale, 0, 0, scale, 0, 0)

  const counts = getParticleCounts()
  petals = Array.from({ length: counts.petals }, () => makePetal(true))
  blossoms = Array.from({ length: counts.blossoms }, () => makeBlossom(true))
}

function draw(now) {
  const dt = Math.min((now - last) / 1000, 0.05)
  last = now

  updateZoom(dt)
  ctx.clearRect(0, 0, width, height)

  const petalScale = SPRITE_BOX * 0.36

  for (const b of blossoms) {
    b.y += b.speed * dt
    b.phase += b.swaySpeed * dt
    b.flutter += b.flutterSpeed * dt
    b.x += Math.sin(b.phase) * b.sway * dt + 5 * dt
    b.rot += b.spin * dt
    if (b.y > height + 90) Object.assign(b, makeBlossom(false))

    if (!blossomSprites) continue
    const f = (b.r / BLOSSOM_RADIUS) * (b.soft ? 1.12 : 1)
    const twist = 0.72 + 0.28 * Math.abs(Math.sin(b.flutter))

    ctx.save()
    ctx.translate(b.x, b.y)
    ctx.rotate(b.rot)
    ctx.scale(twist, 1)
    ctx.globalAlpha = b.alpha * (b.soft ? 0.9 : 1)
    ctx.drawImage(
      b.soft ? blossomSprites.soft : blossomSprites.sharp,
      -(BLOSSOM_BOX / 2) * f,
      -(BLOSSOM_BOX / 2) * f,
      BLOSSOM_BOX * f,
      BLOSSOM_BOX * f
    )
    ctx.restore()
  }

  for (const p of petals) {
    p.y += p.speed * dt
    p.phase += p.swaySpeed * dt
    p.flutter += p.flutterSpeed * dt
    p.x += Math.sin(p.phase) * p.sway * dt + 6 * dt
    p.rot += p.spin * dt
    if (p.y > height + 40) Object.assign(p, makePetal(false))

    const spriteSet = petalSprites[p.sprite]
    if (!spriteSet) continue
    const f = (p.size / petalScale) * (p.soft ? 1.12 : 1)
    const flutter = 0.25 + 0.75 * Math.abs(Math.cos(p.flutter))

    ctx.save()
    ctx.translate(p.x, p.y)
    ctx.rotate(p.rot)
    ctx.scale(flutter, 1)
    ctx.globalAlpha = p.alpha * (p.soft ? 0.9 : 1)
    ctx.drawImage(
      p.soft ? spriteSet.soft : spriteSet.sharp,
      -(SPRITE_BOX / 2) * f,
      -(SPRITE_BOX * 0.56) * f,
      SPRITE_BOX * f,
      SPRITE_BOX * f
    )
    ctx.restore()
  }

  raf = requestAnimationFrame(draw)
}

onMounted(() => {
  width = window.innerWidth
  height = window.innerHeight

  buildSprites()
  window.addEventListener('resize', resize)

  // Users who prefer reduced motion keep the static scene and get no animation.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    drawScene()
    return
  }

  ctx = canvas.value.getContext('2d')
  resize()

  last = performance.now()
  raf = requestAnimationFrame(draw)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  window.removeEventListener('resize', resize)
})

watch(isLight, () => {
  if (!sceneCanvas.value) return
  buildSprites()
  drawScene()
})
</script>

<style scoped>
.sakura-sky {
  background: var(--sky);
  transition: background 0.5s ease;
}

.mountains,
.scene,
.petals {
  transform-origin: 50% 50%;
  will-change: transform;
}

.scene {
  filter: saturate(1.05);
}
</style>
