<template>
  <!-- Separate 2D slices closing up into a 3D volume -->
  <div class="stack" aria-hidden="true">
    <div v-for="n in 6" :key="n" class="layer" :style="{ '--i': n - 3.5 }">
      <MriSlice plane="sagittal" frame="#8b5cf6" />
    </div>
  </div>
</template>

<script setup lang="ts">
import MriSlice from './MriSlice.vue'
</script>

<style scoped>
.stack { position: relative; height: 96px; perspective: 700px; }
.layer {
  position: absolute; top: 8px; left: calc(50% - 40px); width: 80px; opacity: 0.8;
  transform: translateX(calc(var(--i) * 14px)) rotateY(52deg);
  animation: gather 7s ease-in-out infinite;
}
@keyframes gather {
  0%, 15%, 100% { transform: translateX(calc(var(--i) * 38px)) rotateY(52deg); }
  50%, 70% { transform: translateX(calc(var(--i) * 10px)) rotateY(52deg); }
}
</style>
