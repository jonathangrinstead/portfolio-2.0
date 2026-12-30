<template>
  <svg
    class="acl-art"
    viewBox="0 0 440 270"
    role="img"
    aria-label="Three knee MRI views feed a neural network, which predicts whether the ACL is torn"
  >
    <defs>
      <clipPath id="acl-art-scan"><rect width="72" height="72" rx="12" /></clipPath>
    </defs>

    <!-- Network connections, with signals travelling towards the prediction -->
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
      :style="{ animationDelay: `${e.layer * 0.5 + (i % 3) * 0.12}s` }"
    />

    <!-- Input: stylised MRI slices, one per plane -->
    <g v-for="(y, i) in planeY" :key="`p${i}`" :transform="`translate(4 ${y - 36})`">
      <g clip-path="url(#acl-art-scan)">
        <rect width="72" height="72" fill="#0b1220" />
        <g v-if="i < 2" fill="#94a3b8">
          <path d="M22 -4h28v20c8 4 9 16 0 18q-14 4-28 0c-9-2-8-14 0-18z" />
          <path d="M16 45q20-6 40 0c3 6-6 9-7 14v17H23V59c-1-5-10-8-7-14z" opacity=".8" />
          <circle v-if="i === 0" cx="60" cy="25" r="6" opacity=".7" />
        </g>
        <g v-else fill="#94a3b8">
          <path d="M14 38c0-14 12-16 22-12 10-4 22-2 22 12s-14 20-22 12c-8 8-22 2-22-12z" />
          <ellipse cx="36" cy="14" rx="13" ry="6" opacity=".7" />
        </g>
        <path :d="i < 2 ? 'M42 30L31 46' : 'M40 34L32 44'" class="ligament" />
        <rect class="scan-line" width="72" height="3" :style="{ animationDelay: `${i * 0.3}s` }" />
      </g>
      <rect width="72" height="72" rx="12" class="plane-frame" />
    </g>

    <!-- Hidden layers -->
    <circle
      v-for="(n, i) in hidden"
      :key="`n${i}`"
      :cx="n.x" :cy="n.y" r="8"
      class="node"
      :style="{ animationDelay: `${n.layer * 0.5}s` }"
    />

    <!-- Prediction -->
    <g v-for="o in outputs" :key="o.label">
      <circle :cx="o.x" :cy="o.y" r="11" :fill="o.color" />
      <text :x="o.x + 19" :y="o.y + 6" class="output-label">{{ o.label }}</text>
    </g>
  </svg>
</template>

<script setup lang="ts">
interface Point { x: number; y: number }

const planeY = [40, 135, 230]
const column = (x: number, count: number, gap: number): Point[] =>
  Array.from({ length: count }, (_, i) => ({ x, y: 135 + (i - (count - 1) / 2) * gap }))

const hiddenLayers = [column(142, 5, 48), column(204, 6, 42), column(266, 4, 48)]
const hidden = hiddenLayers.flatMap((nodes, i) => nodes.map(n => ({ ...n, layer: i + 1 })))
const outputs = [
  { x: 332, y: 100, label: 'ACL tear', color: '#f43f5e' },
  { x: 332, y: 170, label: 'No tear', color: '#10b981' },
]

const layers: Point[][] = [planeY.map(y => ({ x: 76, y })), ...hiddenLayers, outputs]
const edges = layers.slice(0, -1).flatMap((nodes, layer) =>
  nodes.flatMap(from => layers[layer + 1].map(to => ({ from, to, layer }))),
)
const signals = edges.filter((_, i) => i % 4 === 0)
</script>

<style scoped>
.acl-art { display: block; width: 100%; height: 100%; }
.edge { stroke: #6366f1; stroke-width: 1; opacity: 0.25; }
.signal {
  stroke: #8b5cf6;
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-dasharray: 14 200;
  stroke-dashoffset: 16;
  animation: signal 3s linear infinite both;
}
.node { fill: #6366f1; animation: activate 3s ease-in-out infinite both; }
.ligament { stroke: #fb7185; stroke-width: 5; stroke-linecap: round; fill: none; }
.plane-frame { fill: none; stroke: #6366f1; stroke-width: 2; }
.scan-line { fill: #38bdf8; animation: scan 3s ease-in-out infinite alternate both; }
.output-label { fill: var(--foreground); font-size: 18px; font-weight: 600; }

@keyframes signal {
  0% { stroke-dashoffset: 16; }
  30%, 100% { stroke-dashoffset: -102; }
}
@keyframes activate {
  0%, 30%, 100% { fill: #6366f1; }
  12% { fill: #c084fc; }
}
@keyframes scan {
  from { transform: translateY(4px); }
  to { transform: translateY(65px); }
}
@media (prefers-reduced-motion: reduce) {
  .signal, .node, .scan-line { animation: none; }
  .signal, .scan-line { display: none; }
}
</style>
