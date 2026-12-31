<template>
  <svg
    class="pipeline-art"
    viewBox="0 0 440 236"
    role="img"
    aria-label="Each MRI view passes through its own DenseNet-121, the results are merged, and the model predicts tear or no tear"
  >
    <g v-for="(b, i) in branches" :key="b.plane" :style="{ '--c': b.color, '--d': `${i * 0.25}s` }">
      <path :d="`M54 ${b.y}H100`" class="wire" />
      <path :d="`M218 ${b.y}C262 ${b.y} 260 102 296 102`" class="wire" />
      <path :d="`M54 ${b.y}H100`" pathLength="100" class="signal" />
      <path :d="`M218 ${b.y}C262 ${b.y} 260 102 296 102`" pathLength="100" class="signal late" />
      <MriSlice :plane="b.plane" :frame="b.color" x="2" :y="b.y - 26" width="52" height="52" scan :delay="i * 0.4" />
      <!-- Dense block: every layer also feeds the ones after it -->
      <path
        v-for="skip in skips"
        :key="skip.d"
        :d="skip.d"
        :transform="`translate(0 ${b.y})`"
        class="skip"
      />
      <rect
        v-for="n in 5"
        :key="n"
        :x="76 + n * 26" :y="b.y - 14" width="12" height="28" rx="4"
        class="layer"
        :style="{ animationDelay: `calc(0.8s + var(--d) + ${n * 0.16}s)` }"
      />
    </g>
    <path d="M332 102H372" class="wire" />
    <path d="M332 102H372" pathLength="100" class="signal final" />
    <g class="merge">
      <rect x="296" y="84" width="36" height="36" rx="10" />
      <path d="M304 98l10-5 10 5-10 5zM304 104l10 5 10-5M304 109l10 5 10-5" />
    </g>
    <g class="result">
      <circle cx="396" cy="102" r="23" />
      <path d="M383 102h6l4-9 6 18 4-9h6" />
    </g>
    <g class="labels">
      <text x="28" y="228">MRI views</text>
      <text x="164" y="228">3 × DenseNet-121</text>
      <text x="314" y="228">Merge</text>
      <text x="396" y="228">Tear?</text>
    </g>
  </svg>
</template>

<script setup lang="ts">
import MriSlice from './MriSlice.vue'

const branches = [
  { plane: 'sagittal', color: '#6366f1', y: 34 },
  { plane: 'coronal', color: '#a855f7', y: 102 },
  { plane: 'axial', color: '#ec4899', y: 170 },
] as const

const centre = (n: number) => 82 + n * 26
const skips = [[1, 3], [2, 4], [3, 5], [1, 5]].map(([from, to]) => ({
  d: `M${centre(from)} -14Q${(centre(from) + centre(to)) / 2} ${-14 - (to - from) * 7} ${centre(to)} -14`,
}))
</script>

<style scoped>
.pipeline-art { display: block; width: 100%; max-width: 560px; margin: 0 auto; }
.wire { fill: none; stroke: var(--muted-foreground); stroke-width: 1.5; opacity: 0.25; }
.skip { fill: none; stroke: var(--c); stroke-width: 1.25; opacity: 0.45; }
.layer { fill: var(--c); opacity: 0.45; animation: activate 5s ease-in-out infinite backwards; }
.signal {
  fill: none; stroke: var(--c, #22c55e); stroke-width: 3; stroke-linecap: round;
  stroke-dasharray: 20 200; stroke-dashoffset: 22;
  animation: signal 5s linear infinite backwards; animation-delay: var(--d, 0s);
}
.signal.late { animation-delay: calc(1.9s + var(--d)); }
.signal.final { animation-delay: 3.2s; }
.merge rect { fill: rgba(139, 92, 246, 0.12); stroke: rgba(139, 92, 246, 0.5); }
.merge path { fill: none; stroke: #8b5cf6; stroke-width: 1.75; stroke-linejoin: round; stroke-linecap: round; }
.result circle { fill: rgba(34, 197, 94, 0.12); stroke: #22c55e; stroke-width: 1.5; }
.result path { fill: none; stroke: #22c55e; stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
.result { transform-origin: 396px 102px; animation: arrive 5s ease-out 3.8s infinite backwards; }
.labels text { fill: var(--muted-foreground); font-size: 13px; text-anchor: middle; }
.labels text:first-child { text-anchor: start; transform: translateX(-28px); }
@keyframes signal {
  0% { stroke-dashoffset: 22; }
  15%, 100% { stroke-dashoffset: -102; }
}
@keyframes activate {
  0%, 22%, 100% { opacity: 0.45; }
  7% { opacity: 1; }
}
@keyframes arrive {
  0%, 16%, 100% { transform: none; }
  6% { transform: scale(1.12); }
}
@media (prefers-reduced-motion: reduce) {
  .signal { display: none; }
}
</style>
