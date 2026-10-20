<script setup lang="ts">
const video = ref<HTMLVideoElement | null>(null)

onMounted(() => {
  // Wer weniger Bewegung wünscht, bekommt das Standbild statt der Animation
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.value?.pause()
  }
})
</script>

<template>
  <div class="hero-video">
    <video
      ref="video"
      autoplay
      muted
      loop
      playsinline
      preload="metadata"
      poster="/video/hero-poster.jpg"
      aria-label="Animation: Architektur, Planung, Digitalisierung, Verkauf – HABITUS plus"
    >
      <source src="/video/hero.mp4" type="video/mp4">
    </video>
  </div>
</template>
