<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const waveCanvas = ref(null)
let observer

function drawWaves() {
  const canvas = waveCanvas.value
  const context = canvas.getContext('2d')
  const { width, height } = canvas.getBoundingClientRect();
  if (!width || !height || !context) return;
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = width * scale;
  canvas.height = height * scale;
  context.scale(scale, scale);

  for (let line = 0; line < 104; line += 1) {
    const position = line / 103;
    const gradient = context.createLinearGradient(width * 0.2, 0, width, height);
    gradient.addColorStop(0, 'transparent');
    gradient.addColorStop(0.42, 'rgba(63, 169, 153, .25)');
    gradient.addColorStop(0.74, position > 0.65 ? 'rgba(237, 158, 109, .7)' : 'rgba(90, 221, 200, .65)');
    gradient.addColorStop(1, 'rgba(232, 152, 110, .2)');
    context.beginPath();
    for (let sample = 0; sample <= 170; sample += 1) {
      const x = sample / 170;
      const crest = Math.sin(x * 7.2 + position * 2.1) * (0.1 + x * 0.12);
      const ripple = Math.cos(x * 12 - position * 3) * 0.055;
      const y = (0.75 - x * 0.33 + crest + ripple + (position - 0.5) * 0.56) * height;
      if (sample === 0) context.moveTo(0, y);
      else context.lineTo(x * width, y);
    }
    context.strokeStyle = gradient;
    context.lineWidth = line % 9 === 0 ? 1.35 : 0.65;
    context.stroke();
  }
}

onMounted(() => {
  drawWaves()
  observer = new ResizeObserver(drawWaves)
  observer.observe(waveCanvas.value)
})

onUnmounted(() => observer?.disconnect())
</script>

<template>
  <canvas id="waves" ref="waveCanvas" aria-hidden="true"></canvas>
</template>

<style scoped>
#waves { position: absolute; z-index: -1; width: 100%; height: 32%; bottom: 0; inset-inline: 0; }
</style>
