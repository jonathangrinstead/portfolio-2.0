<template>
  <div class="proto">
    <ol class="steps">
      <li v-for="(s, i) in steps" :key="s.title" class="step" :style="{ animationDelay: `${i * 2 - 6}s` }">
        <component :is="s.icon" class="w-5 h-5 text-blue-500" />
        <span class="text-sm font-medium">{{ s.title }}</span>
        <span class="text-[10px] text-muted-foreground">{{ s.detail }}</span>
      </li>
    </ol>
    <!-- Simplified illustration of the interface, looping through the three steps -->
    <div class="app" aria-hidden="true">
      <div class="app-bar"><span class="nhs-badge">NHS</span> ACL-Insight</div>
      <div class="app-body">
        <MriSlice plane="sagittal" scan class="app-scan" />
        <div class="app-info">
          <span class="text-xs text-muted-foreground">knee_mri.npy</span>
          <div class="track"><div class="fill" /></div>
          <span class="verdict"><CheckCircle2 class="w-4 h-4" /> Prediction ready</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { CheckCircle2, Cpu, Upload } from 'lucide-vue-next'
import MriSlice from './MriSlice.vue'

const steps = [
  { icon: Upload, title: 'Upload', detail: 'MRI scan (.npy)' },
  { icon: Cpu, title: 'Process', detail: 'Multi-plane CNN' },
  { icon: CheckCircle2, title: 'Result', detail: 'In 1-2 seconds' },
]
</script>

<style scoped>
.proto { max-width: 420px; margin: 0 auto; }
.steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5rem; }
.step {
  display: flex; flex-direction: column; align-items: center; gap: 0.15rem;
  padding: 0.6rem 0.25rem; border-radius: 1rem; border: 1px solid var(--border);
  animation: highlight 6s ease-in-out infinite;
}
.app {
  margin-top: 0.75rem; overflow: hidden; text-align: left;
  border: 1px solid var(--border); border-radius: 1rem;
}
.app-bar {
  display: flex; align-items: center; gap: 0.5rem; padding: 0.5rem 0.75rem;
  background: #005eb8; color: white; font-size: 0.8rem; font-weight: 600;
}
.nhs-badge { background: white; color: #005eb8; font-weight: 700; font-size: 0.7rem; padding: 0.05rem 0.35rem; }
.app-body { display: flex; align-items: center; gap: 1rem; padding: 0.9rem; }
.app-scan { width: 84px; height: 84px; flex-shrink: 0; animation: load 6s ease-out infinite; }
.app-info { flex: 1; display: flex; flex-direction: column; gap: 0.5rem; }
.track { height: 6px; border-radius: 3px; overflow: hidden; background: var(--accent); }
.fill { height: 100%; background: #3b82f6; transform-origin: left; animation: progress 6s ease-in-out infinite; }
.verdict {
  display: inline-flex; align-items: center; gap: 0.35rem;
  color: #16a34a; font-size: 0.8rem; font-weight: 600; animation: verdict 6s ease-out infinite;
}
@keyframes highlight {
  0%, 38%, 100% { background: transparent; border-color: var(--border); }
  6%, 32% { background: rgba(59, 130, 246, 0.1); border-color: rgba(59, 130, 246, 0.5); }
}
@keyframes load {
  0% { opacity: 0; transform: translateY(8px); }
  10%, 96% { opacity: 1; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes progress {
  0%, 33% { transform: scaleX(0); }
  66%, 100% { transform: scaleX(1); }
}
@keyframes verdict {
  0%, 66% { opacity: 0; transform: translateY(4px); }
  72%, 96% { opacity: 1; transform: none; }
  100% { opacity: 0; transform: none; }
}
</style>
