<template>
  <svg
    class="network-art"
    viewBox="0 0 440 250"
    role="img"
    aria-label="Three knee MRI views feed a neural network, which predicts whether the ACL is torn"
  >
    <line
      v-for="(e, i) in edges"
      :key="`e${i}`"
      :x1="e.from.x" :y1="e.from.y" :x2="e.to.x" :y2="e.to.y"
      class="edge"
    />
    <!-- A single quiet signal per layer, travelling towards the prediction -->
    <line
      v-for="(e, i) in signals"
      :key="`s${i}`"
      :x1="e.from.x" :y1="e.from.y" :x2="e.to.x" :y2="e.to.y"
      pathLength="100"
      class="signal"
      :style="{ animationDelay: `${e.layer * 0.9}s` }"
    />
    <MriSlice
      v-for="(plane, i) in planes"
      :key="plane"
      :plane="plane"
      x="8" :y="planeY[i] - 29" width="58" height="58"
      opacity="0.85"
    />
    <circle v-for="(n, i) in hidden" :key="`n${i}`" :cx="n.x" :cy="n.y" r="5.5" class="node" />
    <g v-for="o in outputs" :key="o.label">
      <circle :cx="o.x" :cy="o.y" r="7" :stroke="o.color" class="output" />
      <text :x="o.x + 16" :y="o.y + 5" class="output-label">{{ o.label }}</text>
    </g>
  </svg>
</template>

<script setup lang="ts">
import MriSlice from './MriSlice.vue'
import { column, connect } from './network'

const planes = ['sagittal', 'coronal', 'axial'] as const
const planeY = [45, 125, 205]
const hiddenLayers = [column(145, 125, 4, 46), column(210, 125, 5, 40), column(275, 125, 3, 46)]
const hidden = hiddenLayers.flat()
const outputs = [
  { x: 338, y: 98, label: 'ACL tear', color: '#fb7185' },
  { x: 338, y: 152, label: 'No tear', color: '#34d399' },
]

const layers = [planeY.map(y => ({ x: 66, y })), ...hiddenLayers, outputs]
const edges = connect(layers)
// One continuous route through the network, ending at a prediction
const route = [[1, 1], [1, 3], [3, 1], [1, 0]]
const signals = route.map(([from, to], layer) => ({
  from: layers[layer][from], to: layers[layer + 1][to], layer,
}))
</script>

<style scoped>
.network-art { display: block; width: 100%; height: 100%; }
.edge { stroke: var(--muted-foreground); stroke-width: 1; opacity: 0.16; }
.node { fill: #818cf8; opacity: 0.75; }
.signal {
  stroke: #818cf8;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-dasharray: 14 200;
  stroke-dashoffset: 16;
  animation: signal 7s linear infinite backwards;
}
.output { fill: none; stroke-width: 2.5; }
.output-label { fill: var(--muted-foreground); font-size: 15px; font-weight: 500; }
@keyframes signal {
  0% { stroke-dashoffset: 16; }
  13%, 100% { stroke-dashoffset: -102; }
}
@media (prefers-reduced-motion: reduce) {
  .signal { display: none; }
}
</style>
