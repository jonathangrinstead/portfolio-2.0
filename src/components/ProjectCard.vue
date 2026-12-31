<template>
  <Dialog v-model:open="isOpen">
    <!-- Card face -->
    <Card class="glass-card relative w-full h-full overflow-hidden">
      <div class="flex h-full flex-col gap-4 px-6">
        <div class="flex items-center justify-between gap-2">
          <CardDescription class="text-base">Project</CardDescription>
          <span class="inline-flex items-center gap-1.5 rounded-full bg-foreground/5 px-3 py-1 text-sm font-medium text-muted-foreground">
            <Brain class="h-4 w-4" aria-hidden="true" />
            AI / Machine Learning
          </span>
        </div>
        <div class="min-h-0 flex-1">
          <NetworkArt />
        </div>
        <div>
          <CardTitle class="text-3xl">ACL-Insight</CardTitle>
          <CardDescription class="mt-1 text-base">A deep learning model I trained to detect ACL tears from knee MRI scans</CardDescription>
          <ul class="mt-3 flex flex-wrap gap-2 pr-12" aria-label="Model details">
            <li v-for="tag in cardTags" :key="tag" class="rounded-full bg-foreground/5 px-2.5 py-1 text-xs font-medium">{{ tag }}</li>
          </ul>
        </div>
      </div>
      <DialogTrigger class="absolute bottom-4 right-4">
        <button
          aria-label="Open project details"
          class="p-2 rounded-full border backdrop-blur shadow-md transition-all duration-200
                 bg-white/80 text-black border-white/60 hover:bg-white hover:scale-105 hover:rotate-3
                 focus:outline-none focus:ring-2 focus:ring-black/20
                 dark:bg-black/60 dark:text-white dark:border-white/30 dark:hover:bg-black/70 dark:focus:ring-white/20"
        >
          <Maximize2 class="w-5 h-5" />
        </button>
      </DialogTrigger>
    </Card>

    <!-- Fullscreen presentation -->
    <DialogContent class="project-expand" :hide-close="true">
      <div
        ref="presEl"
        class="acl-pres"
        tabindex="0"
        @keydown="handleKey"
        @touchstart.passive="onTouchStart"
        @touchend.passive="onTouchEnd"
      >
        <!-- Close -->
        <div class="absolute top-4 left-1/2 -translate-x-1/2 z-50">
          <DialogClose as-child>
            <Button variant="outline" size="icon" class="rounded-full w-10 h-10 shadow-md backdrop-blur cursor-pointer p-0">
              <X class="w-5 h-5" />
              <span class="sr-only">Close</span>
            </Button>
          </DialogClose>
        </div>

        <!-- Slides -->
        <Transition :name="transitionName" mode="out-in">

          <!-- 0 · Hero -->
          <div v-if="slide === 0" key="s0" class="slide">
            <NetworkBackdrop />
            <div class="slide-inner relative">
              <div class="reveal"><Brain class="w-16 h-16 text-blue-500 mx-auto mb-6 hero-pulse" /></div>
              <h1 class="reveal rd1 text-5xl sm:text-6xl font-bold tracking-tight">
                <span class="acl-gradient">ACL-Insight</span>
              </h1>
              <p class="reveal rd2 text-xl sm:text-2xl text-muted-foreground mt-4 max-w-lg mx-auto">
                Deep Learning for ACL Injury Detection
              </p>
              <p class="reveal rd3 text-sm text-muted-foreground/60 mt-3">
                MSc Computing Dissertation · Cardiff University
              </p>
              <div class="reveal rd4 mt-10 flex items-center justify-center gap-2 text-sm text-muted-foreground/50">
                <ChevronRight class="w-4 h-4 bounce-x" />
                <span>Tap or press → to explore</span>
              </div>
            </div>
          </div>

          <!-- 1 · The Story -->
          <div v-else-if="slide === 1" key="s1" class="slide">
            <div class="slide-inner">
              <!-- Six weeks of days, passing one by one -->
              <div class="wait-days" aria-hidden="true">
                <span v-for="d in 42" :key="d" :style="{ animationDelay: `${0.3 + d * 0.07}s` }" />
              </div>
              <h2 class="reveal rd1 text-4xl sm:text-5xl font-bold"><span class="text-red-400">6+ Weeks</span></h2>
              <p class="reveal rd2 text-lg text-muted-foreground mt-2">Average NHS wait for an MRI diagnosis</p>
              <blockquote class="reveal rd3 mt-8 max-w-md mx-auto border-l-4 border-blue-500/40 pl-4 text-left italic text-muted-foreground">
                "After fully tearing my ACL during sport, I waited more than six weeks following my MRI scan before receiving an official diagnosis through the NHS."
              </blockquote>
              <p class="reveal rd4 text-sm text-muted-foreground/60 mt-4">- The motivation behind this project</p>
            </div>
          </div>

          <!-- 2 · What is an ACL? -->
          <div v-else-if="slide === 2" key="s2" class="slide">
            <div class="slide-inner">
              <h2 class="reveal text-3xl sm:text-4xl font-bold">What is an <span class="text-blue-500">ACL</span>?</h2>
              <p class="reveal rd1 text-muted-foreground mt-2 max-w-lg mx-auto">
                The Anterior Cruciate Ligament - a critical stabiliser inside your knee
              </p>
              <div class="reveal rd2 mt-6"><KneeArt /></div>
              <div class="reveal rd3 mt-6 grid grid-cols-3 gap-4 max-w-xs mx-auto text-center">
                <div class="stat-pill"><span class="text-2xl">⚽</span><span class="text-[10px] text-muted-foreground">Football</span></div>
                <div class="stat-pill"><span class="text-2xl">🏀</span><span class="text-[10px] text-muted-foreground">Basketball</span></div>
                <div class="stat-pill"><span class="text-2xl">⛷️</span><span class="text-[10px] text-muted-foreground">Skiing</span></div>
              </div>
              <p class="reveal rd4 text-sm text-muted-foreground/70 mt-6 max-w-md mx-auto">
                70-80% of ACL tears happen <strong>without contact</strong> - sudden stops, pivots, or bad landings
              </p>
            </div>
          </div>

          <!-- 3 · The Idea -->
          <div v-else-if="slide === 3" key="s3" class="slide">
            <div class="slide-inner">
              <h2 class="reveal text-3xl sm:text-4xl font-bold">The <span class="text-purple-500">Idea</span></h2>
              <p class="reveal rd1 text-muted-foreground mt-2 max-w-lg mx-auto">
                What if AI could read knee MRI scans and flag ACL tears instantly?
              </p>
              <div class="reveal rd2 mt-8 mri-planes">
                <div v-for="(p, i) in planes" :key="p.plane" class="mri-plane">
                  <MriSlice :plane="p.plane" :frame="p.color" scan :delay="i * 0.5" class="plane-scan" />
                  <span class="text-xs mt-1 text-muted-foreground">{{ p.name }}</span>
                  <span class="text-[10px] text-muted-foreground/50">{{ p.view }}</span>
                </div>
              </div>
              <p class="reveal rd3 text-sm text-muted-foreground mt-6 max-w-md mx-auto">
                Each MRI study captures the knee from <strong>3 different angles</strong> - the model processes all three for a complete picture
              </p>
              <div class="reveal rd4 mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 text-blue-500 text-sm font-medium">
                <Database class="w-4 h-4" />
                1,370 MRI studies from Stanford University
              </div>
            </div>
          </div>

          <!-- 4 · How It Works -->
          <div v-else-if="slide === 4" key="s4" class="slide">
            <div class="slide-inner">
              <h2 class="reveal text-3xl sm:text-4xl font-bold">How It <span class="text-blue-500">Works</span></h2>
              <p class="reveal rd1 text-sm text-muted-foreground mt-1">Multi-Plane CNN Architecture</p>
              <div class="reveal rd2 mt-8"><PipelineArt /></div>
              <div class="reveal rd3 mt-6 flex flex-wrap justify-center gap-2">
                <span class="tech-tag">PyTorch</span>
                <span class="tech-tag">DenseNet-121</span>
                <span class="tech-tag">~24M Parameters</span>
                <span class="tech-tag">Apple MPS</span>
              </div>
              <p class="reveal rd4 text-xs text-muted-foreground/50 mt-4">Trained on a MacBook Pro M4 · 10 epochs · ~5 hours total</p>
            </div>
          </div>

          <!-- 5 · Results -->
          <div v-else-if="slide === 5" key="s5" class="slide">
            <div class="slide-inner">
              <h2 class="reveal text-3xl sm:text-4xl font-bold">The <span class="text-green-500">Results</span></h2>
              <p class="reveal rd1 text-sm text-muted-foreground mt-1">Validated on 120 unseen MRI studies</p>
              <div class="reveal rd2 mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto">
                <div v-for="m in metrics" :key="m.key" class="result-card" :style="{ '--c': m.color }">
                  <span class="result-num">{{ st[m.key] }}%</span>
                  <span class="result-lbl">{{ m.label }}</span>
                  <span class="result-bar"><span :style="{ width: `${st[m.key]}%` }" /></span>
                </div>
              </div>
              <div class="reveal rd3 mt-6 conf-grid max-w-[220px] mx-auto">
                <div class="conf-cell conf-tn">62<span>True Neg</span></div>
                <div class="conf-cell conf-fp">4<span>False Pos</span></div>
                <div class="conf-cell conf-fn">6<span>False Neg</span></div>
                <div class="conf-cell conf-tp">48<span>True Pos</span></div>
              </div>
              <!-- One dot per validation study -->
              <div class="study-dots" aria-hidden="true">
                <span v-for="n in 120" :key="n" :class="{ wrong: n > 110 }" :style="{ animationDelay: `${0.6 + n * 0.012}s` }" />
              </div>
              <p class="reveal rd4 text-xs text-muted-foreground/60 mt-3">110 out of 120 cases correctly classified</p>
            </div>
          </div>

          <!-- 6 · Prototype -->
          <div v-else-if="slide === 6" key="s6" class="slide">
            <div class="slide-inner">
              <h2 class="reveal text-3xl sm:text-4xl font-bold">The <span class="text-blue-500">Prototype</span></h2>
              <p class="reveal rd1 text-muted-foreground mt-2 max-w-lg mx-auto">Beyond just a model - a working clinical interface</p>
              <div class="reveal rd2 mt-6"><PrototypeArt /></div>
              <div class="reveal rd3 mt-6 inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-blue-600/10 border border-blue-500/20">
                <div class="nhs-badge">NHS</div>
                <span class="text-sm text-muted-foreground">Built with the NHS Design System for clinical familiarity</span>
              </div>
              <div class="reveal rd4 mt-4 flex flex-wrap justify-center gap-2">
                <span class="tech-tag">Flask</span>
                <span class="tech-tag">PyTorch</span>
                <span class="tech-tag">Jinja2</span>
                <span class="tech-tag">NHS UI</span>
              </div>
            </div>
          </div>

          <!-- 7 · What's Next -->
          <div v-else-if="slide === 7" key="s7" class="slide">
            <div class="slide-inner">
              <h2 class="reveal text-3xl sm:text-4xl font-bold">What's <span class="acl-gradient">Next</span></h2>
              <div class="reveal rd1 mt-5"><SliceStack class="slice-stack" /></div>
              <div class="reveal rd2 mt-5 max-w-md mx-auto space-y-4 text-left">
                <div class="insight-row"><CheckCircle2 class="w-5 h-5 text-green-500 shrink-0" /><span>Strong on clear-cut tears - <strong>91.67% accuracy</strong></span></div>
                <div class="insight-row"><AlertTriangle class="w-5 h-5 text-yellow-500 shrink-0" /><span>Struggles with subtle or partial tears</span></div>
                <div class="insight-row"><Shield class="w-5 h-5 text-blue-500 shrink-0" /><span>Best used as a <strong>clinical aide</strong>, not a replacement</span></div>
                <div class="insight-row"><TrendingUp class="w-5 h-5 text-purple-500 shrink-0" /><span>More data + 3D models = even better accuracy</span></div>
              </div>
              <div class="reveal rd3 mt-6 p-4 rounded-2xl bg-foreground/5 max-w-md mx-auto">
                <p class="text-sm text-muted-foreground italic">
                  "Technical progress alone is not enough. Reliable clinical tools need larger datasets, thorough evaluation, and careful attention to how clinicians actually interact with diagnostic systems."
                </p>
              </div>
              <p class="reveal rd4 text-sm text-muted-foreground/60 mt-5">
                Supervised by Dr. Paddy Slator · Cardiff University · 2025
              </p>
            </div>
          </div>
        </Transition>

        <!-- Navigation bar -->
        <div class="nav-bar">
          <button @click="prev" :disabled="slide === 0" class="nav-btn" aria-label="Previous slide">
            <ChevronLeft class="w-5 h-5" />
          </button>
          <div class="nav-dots">
            <button
              v-for="i in TOTAL"
              :key="i"
              @click="goTo(i - 1)"
              :class="['nav-dot', { active: slide === i - 1 }]"
              :aria-label="`Slide ${i}`"
            />
          </div>
          <button @click="next" :disabled="slide === TOTAL - 1" class="nav-btn" aria-label="Next slide">
            <ChevronRight class="w-5 h-5" />
          </button>
        </div>
        <div class="slide-counter">{{ slide + 1 }} / {{ TOTAL }}</div>
      </div>
    </DialogContent>
  </Dialog>
</template>

<script setup lang="ts">
import { ref, reactive, watch, onUnmounted, nextTick } from 'vue'
import {
  Brain, Maximize2, X, ChevronLeft, ChevronRight, Database,
  CheckCircle2, AlertTriangle, Shield, TrendingUp
} from 'lucide-vue-next'
import { Card, CardDescription, CardTitle } from '@/components/ui/card'
import { Dialog, DialogTrigger, DialogContent, DialogClose } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import KneeArt from './acl/KneeArt.vue'
import MriSlice from './acl/MriSlice.vue'
import NetworkArt from './acl/NetworkArt.vue'
import NetworkBackdrop from './acl/NetworkBackdrop.vue'
import PipelineArt from './acl/PipelineArt.vue'
import PrototypeArt from './acl/PrototypeArt.vue'
import SliceStack from './acl/SliceStack.vue'

const TOTAL = 8
const cardTags = ['PyTorch', 'DenseNet-121 CNN', '91.67% accuracy']
const planes = [
  { plane: 'sagittal', name: 'Sagittal', view: 'Side view', color: '#6366f1' },
  { plane: 'coronal', name: 'Coronal', view: 'Front view', color: '#a855f7' },
  { plane: 'axial', name: 'Axial', view: 'Top-down', color: '#ec4899' },
] as const
const metrics = [
  { key: 'accuracy', label: 'Accuracy', color: '#3b82f6' },
  { key: 'precision', label: 'Precision', color: '#a855f7' },
  { key: 'recall', label: 'Recall', color: '#ec4899' },
  { key: 'f1', label: 'F1-Score', color: '#22c55e' },
] as const
const isOpen = ref(false)
const slide = ref(0)
const transitionName = ref('slide-left')
const presEl = ref<HTMLElement | null>(null)

// Animated stats
const st = reactive({ accuracy: '0.00', precision: '0.00', recall: '0.00', f1: '0.00' })
let statsRan = false
const frames: number[] = []

function animNum(target: number, key: keyof typeof st, dec: number, delay: number) {
  setTimeout(() => {
    const dur = 1400
    const t0 = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - t0) / dur, 1)
      const e = 1 - Math.pow(1 - p, 3)
      st[key] = (e * target).toFixed(dec)
      if (p < 1) frames.push(requestAnimationFrame(tick))
    }
    frames.push(requestAnimationFrame(tick))
  }, delay)
}

function next() { if (slide.value < TOTAL - 1) { transitionName.value = 'slide-left'; slide.value++ } }
function prev() { if (slide.value > 0) { transitionName.value = 'slide-right'; slide.value-- } }
function goTo(n: number) { transitionName.value = n > slide.value ? 'slide-left' : 'slide-right'; slide.value = n }

function handleKey(e: KeyboardEvent) {
  if (e.key === 'ArrowRight') { e.preventDefault(); next() }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); prev() }
}

let touchX = 0
function onTouchStart(e: TouchEvent) { touchX = e.touches[0].clientX }
function onTouchEnd(e: TouchEvent) {
  const dx = e.changedTouches[0].clientX - touchX
  if (Math.abs(dx) > 50) { dx < 0 ? next() : prev() }
}

watch(isOpen, async (open) => {
  if (open) {
    slide.value = 0; statsRan = false
    st.accuracy = '0.00'; st.precision = '0.00'; st.recall = '0.00'; st.f1 = '0.00'
    await nextTick()
    presEl.value?.focus()
  }
})

watch(slide, (s) => {
  if (s === 5 && !statsRan) {
    statsRan = true
    animNum(91.67, 'accuracy', 2, 300)
    animNum(92.31, 'precision', 2, 500)
    animNum(88.89, 'recall', 2, 700)
    animNum(90.57, 'f1', 2, 900)
  }
})

onUnmounted(() => frames.forEach(id => cancelAnimationFrame(id)))
</script>

<style scoped>
/* ── Presentation shell ── */
.acl-pres {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  outline: none;
  background: var(--background);
}

/* ── Slide layout ── */
.slide {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4rem 1.5rem 5rem;
}
.slide-inner {
  text-align: center;
  max-width: 640px;
  width: 100%;
}

/* ── Slide transitions ── */
.slide-left-enter-active, .slide-left-leave-active,
.slide-right-enter-active, .slide-right-leave-active {
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.slide-left-enter-from  { opacity: 0; transform: translateX(80px); }
.slide-left-leave-to    { opacity: 0; transform: translateX(-80px); }
.slide-right-enter-from { opacity: 0; transform: translateX(-80px); }
.slide-right-leave-to   { opacity: 0; transform: translateX(80px); }

/* ── Reveal animation ── */
.reveal { animation: revealUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) both; }
.rd1 { animation-delay: 0.08s; }
.rd2 { animation-delay: 0.16s; }
.rd3 { animation-delay: 0.26s; }
.rd4 { animation-delay: 0.38s; }
@keyframes revealUp {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ── Gradient text ── */
.acl-gradient {
  background: linear-gradient(to right, #3b82f6, #8b5cf6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* ── Hero animations ── */
.hero-pulse { animation: pulse 2s ease-in-out infinite; }
@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 0.9; }
  50%      { transform: scale(1.08); opacity: 1; }
}
.bounce-x { animation: bounceX 1.5s ease-in-out infinite; }
@keyframes bounceX {
  0%, 100% { transform: translateX(0); }
  50%      { transform: translateX(6px); }
}

/* ── Navigation ── */
.nav-bar {
  position: absolute;
  bottom: 1.5rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 1rem;
  z-index: 40;
}
.nav-dots { display: flex; gap: 0.5rem; }
.nav-dot {
  width: 8px; height: 8px; border-radius: 50%;
  background: var(--muted-foreground); opacity: 0.25;
  transition: all 0.3s ease; cursor: pointer; border: none; padding: 0;
}
.nav-dot.active {
  opacity: 1; width: 24px; border-radius: 4px;
  background: linear-gradient(to right, #3b82f6, #8b5cf6);
}
.nav-btn {
  display: flex; align-items: center; justify-content: center;
  width: 36px; height: 36px; border-radius: 50%;
  border: 1px solid var(--border); background: transparent;
  color: var(--foreground); cursor: pointer; transition: all 0.2s; opacity: 0.6;
}
.nav-btn:hover:not(:disabled) { opacity: 1; background: var(--accent); }
.nav-btn:disabled { opacity: 0.15; cursor: default; }
.slide-counter {
  position: absolute; bottom: 0.5rem; left: 50%; transform: translateX(-50%);
  font-size: 0.65rem; color: var(--muted-foreground); opacity: 0.35;
}

/* ── Waiting days ── */
.wait-days {
  display: grid; grid-template-columns: repeat(7, 12px); gap: 6px;
  justify-content: center; margin-bottom: 1.5rem;
}
.wait-days span {
  width: 12px; height: 12px; border-radius: 4px; background: #f87171;
  animation: dayPass 0.5s ease-out backwards;
}
@keyframes dayPass {
  from { background: var(--border); transform: scale(0.8); }
}

/* ── Stat pills ── */
.stat-pill {
  display: flex; flex-direction: column; align-items: center; gap: 0.2rem;
  padding: 0.6rem; border-radius: 1rem;
  background: var(--accent); border: 1px solid var(--border);
}

/* ── MRI planes ── */
.mri-planes { display: flex; justify-content: center; gap: 1.5rem; }
.mri-plane { display: flex; flex-direction: column; align-items: center; gap: 0.25rem; }
.plane-scan { width: 120px; height: 120px; }

/* ── Tech tags ── */
.tech-tag {
  display: inline-block; padding: 0.2rem 0.65rem; border-radius: 9999px;
  font-size: 0.7rem; background: var(--accent); border: 1px solid var(--border);
  color: var(--muted-foreground);
}

/* ── Result cards ── */
.result-card {
  display: flex; flex-direction: column; align-items: center;
  padding: 1rem; border-radius: 1.25rem;
  background: var(--accent); border: 1px solid var(--border);
}
.result-num {
  font-size: 1.75rem; font-weight: 700;
  font-variant-numeric: tabular-nums; line-height: 1; color: var(--c);
}
.result-lbl { font-size: 0.7rem; color: var(--muted-foreground); margin-top: 0.2rem; }

.result-bar {
  width: 100%; height: 4px; margin-top: 0.6rem; border-radius: 2px;
  overflow: hidden; background: var(--border);
}
.result-bar span { display: block; height: 100%; background: var(--c); }

/* ── Validation study dots ── */
.study-dots {
  display: grid; grid-template-columns: repeat(20, 8px); gap: 4px;
  justify-content: center; margin-top: 1.25rem;
}
.study-dots span {
  width: 8px; height: 8px; border-radius: 50%; background: #22c55e; opacity: 0.7;
  animation: dotIn 0.3s ease-out backwards;
}
.study-dots .wrong { background: #ef4444; opacity: 1; }
@keyframes dotIn { from { opacity: 0; transform: scale(0); } }

/* ── Confusion matrix ── */
.conf-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3px; }
.conf-cell {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  padding: 0.6rem; border-radius: 0.6rem; font-weight: 700; font-size: 1.1rem;
}
.conf-cell span { font-size: 0.5rem; font-weight: 400; opacity: 0.6; margin-top: 0.1rem; }
.conf-tn { background: rgba(34,197,94,0.08); color: #22c55e; }
.conf-fp { background: rgba(239,68,68,0.08); color: #ef4444; }
.conf-fn { background: rgba(239,68,68,0.08); color: #ef4444; }
.conf-tp { background: rgba(34,197,94,0.08); color: #22c55e; }

/* ── NHS badge ── */
.nhs-badge {
  background: #005eb8; color: white;
  font-weight: 700; font-size: 0.85rem;
  padding: 0.2rem 0.5rem; border-radius: 0.35rem;
}

/* ── Insight rows (What's Next) ── */
.insight-row {
  display: flex; align-items: flex-start; gap: 0.75rem;
  font-size: 0.9rem; color: var(--foreground);
}

/* ── Mobile adjustments ── */
@media (max-width: 480px) {
  .mri-planes { gap: 1rem; }
  .plane-scan { width: 88px; height: 88px; }
  .result-num { font-size: 1.35rem; }
  .slide { padding: 3.5rem 1rem 4.5rem; }
}

/* Short phones: keep the busiest slides clear of the close button */
@media (max-width: 480px) and (max-height: 720px) {
  .result-card { padding: 0.65rem; }
  .study-dots { grid-template-columns: repeat(20, 6px); gap: 3px; margin-top: 1rem; }
  .study-dots span { width: 6px; height: 6px; }
  .slice-stack { zoom: 0.65; }
}
</style>
