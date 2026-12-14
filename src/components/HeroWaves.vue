<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const waveCanvas = ref(null)
const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
let resizeObserver
let visibilityObserver
let visible = false
let frame
let lastDraw
let phase = 0

function drawWaves() {
  const canvas = waveCanvas.value
  const context = canvas.getContext('2d')
  const { width, height } = canvas.getBoundingClientRect();
  if (!width || !height || !context) return;
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  if (canvas.width !== Math.floor(width * scale) || canvas.height !== Math.floor(height * scale)) {
    canvas.width = width * scale
    canvas.height = height * scale
  }
  context.setTransform(scale, 0, 0, scale, 0, 0)
  context.clearRect(0, 0, width, height)

  const gradients = ['rgba(90, 221, 200, .65)', 'rgba(237, 158, 109, .7)'].map(color => {
    const gradient = context.createLinearGradient(width * 0.2, 0, width, height);
    gradient.addColorStop(0, 'transparent');
    gradient.addColorStop(0.42, 'rgba(63, 169, 153, .25)');
    gradient.addColorStop(0.74, color);
    gradient.addColorStop(1, 'rgba(232, 152, 110, .2)');
    return gradient
  })

  for (let line = 0; line < 104; line += 1) {
    const position = line / 103
    const drift = Math.sin(phase + position) * 0.52
    const sway = Math.sin(phase * 2 - position) * 0.32
    context.beginPath();
    for (let sample = 0; sample <= 170; sample += 1) {
      const x = sample / 170;
      const crest = Math.sin(x * 7.2 + position * 2.1 + drift) * (0.1 + x * 0.12);
      const ripple = Math.cos(x * 12 - position * 3 + sway) * 0.055;
      const y = (0.75 - x * 0.33 + crest + ripple + (position - 0.5) * 0.56) * height;
      if (sample === 0) context.moveTo(0, y);
      else context.lineTo(x * width, y);
    }
    context.strokeStyle = gradients[position > 0.65 ? 1 : 0];
    context.lineWidth = line % 9 === 0 ? 1.35 : 0.65;
    context.stroke();
  }
}

function animate(now) {
  // Limit canvas work to 24 fps during the 18-second loop.
  if (lastDraw === undefined) lastDraw = now
  const elapsed = now - lastDraw
  if (elapsed >= 1000 / 24) {
    phase += elapsed * 2 * Math.PI / 18000
    lastDraw = now
    drawWaves()
  }
  frame = requestAnimationFrame(animate)
}

function updatePlayback() {
  cancelAnimationFrame(frame)
  lastDraw = undefined
  if (visible && !motion.matches && !document.hidden) {
    frame = requestAnimationFrame(animate)
  }
}

onMounted(() => {
  resizeObserver = new ResizeObserver(drawWaves)
  resizeObserver.observe(waveCanvas.value)
  visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    updatePlayback()
  })
  visibilityObserver.observe(waveCanvas.value)
  motion.addEventListener('change', updatePlayback)
  document.addEventListener('visibilitychange', updatePlayback)
})

onUnmounted(() => {
  cancelAnimationFrame(frame)
  resizeObserver.disconnect()
  visibilityObserver.disconnect()
  motion.removeEventListener('change', updatePlayback)
  document.removeEventListener('visibilitychange', updatePlayback)
})
</script>

<template>
  <canvas id="waves" ref="waveCanvas" aria-hidden="true"></canvas>
</template>

<style scoped>
#waves { position: absolute; z-index: -1; width: 100%; height: 32%; bottom: 0; inset-inline: 0; }
</style>
