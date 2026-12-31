<template>
  <svg class="knee" viewBox="0 0 300 230" role="img" aria-label="A knee joint: as the shin twists, the ACL stretches and tears">
    <g class="bone">
      <path d="M118 0h64v62c22 10 24 44 2 48q-16 4-34-6-18 10-34 6c-22-4-20-38 2-48z" />
    </g>
    <path d="M160 100L139 146" class="pcl" />
    <!-- ACL: the two halves meet when intact, then pull apart -->
    <path d="M136 98L149 122" class="acl acl-top" />
    <g class="tibia">
      <path d="M102 144q48-12 96 0c8 14-12 22-17 34v52h-62v-52c-5-12-25-20-17-34z" class="bone" />
      <path d="M149 122L162 146" class="acl acl-bottom" />
    </g>
    <circle cx="149" cy="122" r="12" class="burst" />
    <g class="labels">
      <text x="206" y="38">Femur</text>
      <text x="206" y="206">Tibia</text>
      <text x="88" y="126" text-anchor="end" class="acl-label">ACL</text>
      <text x="212" y="126">PCL</text>
      <path d="M94 121H136M206 121H156" />
    </g>
  </svg>
</template>

<style scoped>
.knee { display: block; width: 100%; max-width: 300px; margin: 0 auto; }
.bone { fill: rgba(99, 130, 246, 0.14); stroke: rgba(59, 130, 246, 0.5); stroke-width: 2; stroke-linejoin: round; }
.pcl { stroke: var(--muted-foreground); opacity: 0.4; stroke-width: 9; stroke-linecap: round; }
.acl { stroke: #f43f5e; stroke-width: 9; stroke-linecap: round; }
.labels text { fill: var(--muted-foreground); font-size: 14px; font-weight: 500; }
.labels .acl-label { fill: #f43f5e; font-weight: 700; }
.labels path { stroke: var(--muted-foreground); opacity: 0.35; stroke-dasharray: 2 4; }
.tibia { transform-origin: 150px 230px; animation: twist 6s ease-in-out infinite backwards; }
.acl-top { transform-origin: 136px 98px; animation: recoil-top 6s ease-in-out infinite backwards; }
.acl-bottom { transform-origin: 162px 146px; animation: recoil-bottom 6s ease-in-out infinite backwards; }
.burst {
  fill: none; stroke: #f43f5e; stroke-width: 2; opacity: 0;
  transform-origin: 149px 122px; animation: burst 6s ease-out infinite backwards;
}
@keyframes twist {
  0%, 25%, 100% { transform: none; }
  40%, 80% { transform: translateX(7px) rotate(4deg); }
}
@keyframes recoil-top {
  0%, 36%, 100% { transform: none; }
  42%, 80% { transform: rotate(14deg) scale(0.6); }
}
@keyframes recoil-bottom {
  0%, 36%, 100% { transform: none; }
  42%, 80% { transform: rotate(12deg) scale(0.6); }
}
@keyframes burst {
  0%, 37% { opacity: 0; transform: scale(0.4); }
  40% { opacity: 0.8; }
  52%, 100% { opacity: 0; transform: scale(2.2); }
}
</style>
