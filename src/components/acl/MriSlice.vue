<template>
  <!-- Stylised knee MRI slice. Also works nested inside another SVG. -->
  <svg viewBox="0 0 72 72" aria-hidden="true">
    <defs>
      <clipPath :id="clipId"><rect width="72" height="72" rx="12" /></clipPath>
    </defs>
    <g :clip-path="`url(#${clipId})`">
      <rect width="72" height="72" fill="#0b1220" />
      <g v-if="plane === 'axial'" fill="#94a3b8">
        <path d="M14 38c0-14 12-16 22-12 10-4 22-2 22 12s-14 20-22 12c-8 8-22 2-22-12z" />
        <ellipse cx="36" cy="14" rx="13" ry="6" opacity=".7" />
      </g>
      <g v-else fill="#94a3b8">
        <path d="M22 -4h28v20c8 4 9 16 0 18q-14 4-28 0c-9-2-8-14 0-18z" />
        <path d="M16 45q20-6 40 0c3 6-6 9-7 14v17H23V59c-1-5-10-8-7-14z" opacity=".8" />
        <circle v-if="plane === 'sagittal'" cx="60" cy="25" r="6" opacity=".7" />
      </g>
      <path :d="plane === 'axial' ? 'M40 34L32 44' : 'M42 30L31 46'" class="ligament" />
      <rect v-if="scan" class="scan-line" width="72" height="2" :style="{ animationDelay: `${delay}s` }" />
    </g>
    <rect x="1" y="1" width="70" height="70" rx="11" fill="none" :stroke="frame" stroke-width="2" />
  </svg>
</template>

<script setup lang="ts">
import { useId } from 'vue'

withDefaults(defineProps<{
  plane: 'sagittal' | 'coronal' | 'axial'
  frame?: string
  scan?: boolean
  delay?: number
}>(), { frame: '#64748b', scan: false, delay: 0 })

const clipId = `mri-${useId()}`
</script>

<style scoped>
.ligament { stroke: #fb7185; stroke-width: 5; stroke-linecap: round; fill: none; }
.scan-line { fill: #38bdf8; opacity: 0.8; animation: scan 4s ease-in-out infinite alternate backwards; }
@keyframes scan {
  from { transform: translateY(4px); }
  to { transform: translateY(66px); }
}
@media (prefers-reduced-motion: reduce) {
  .scan-line { display: none; }
}
</style>
