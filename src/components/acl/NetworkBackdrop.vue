<template>
  <svg class="backdrop" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <line
      v-for="(e, i) in edges"
      :key="`e${i}`"
      :x1="e.from.x" :y1="e.from.y" :x2="e.to.x" :y2="e.to.y"
      class="edge"
    />
    <line
      v-for="(e, i) in signals"
      :key="`s${i}`"
      :x1="e.from.x" :y1="e.from.y" :x2="e.to.x" :y2="e.to.y"
      pathLength="100"
      class="signal"
      :style="{ animationDelay: `${e.layer * 0.8 + (i % 4) * 0.25}s` }"
    />
    <circle
      v-for="(n, i) in nodes"
      :key="`n${i}`"
      :cx="n.x" :cy="n.y" r="7"
      class="node"
      :style="{ animationDelay: `${n.layer * 0.8}s` }"
    />
  </svg>
</template>

<script setup lang="ts">
import { column, connect } from './network'

const layers = [5, 7, 6, 6, 6, 7, 5].map((count, i) => column(60 + i * 180, 350, count, 90))
const nodes = layers.flatMap((points, layer) => points.map(p => ({ ...p, layer })))
const edges = connect(layers)
const signals = edges.filter((_, i) => i % 9 === 0)
</script>

<style scoped>
.backdrop {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  /* Keep the middle clear so the title stays readable */
  -webkit-mask-image: radial-gradient(ellipse 60% 55% at center, transparent 30%, #000 95%);
  mask-image: radial-gradient(ellipse 60% 55% at center, transparent 30%, #000 95%);
}
.edge { stroke: #6366f1; stroke-width: 1; opacity: 0.13; }
.node { fill: #6366f1; opacity: 0.4; animation: activate 6s ease-in-out infinite backwards; }
.signal {
  stroke: #8b5cf6;
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-dasharray: 12 200;
  stroke-dashoffset: 14;
  opacity: 0.7;
  animation: signal 6s linear infinite backwards;
}
@keyframes signal {
  0% { stroke-dashoffset: 14; }
  18%, 100% { stroke-dashoffset: -102; }
}
@keyframes activate {
  0%, 25%, 100% { opacity: 0.4; }
  8% { opacity: 0.9; }
}
@media (prefers-reduced-motion: reduce) {
  .signal { display: none; }
}
</style>
