<script setup lang="ts">
// Zeigt ein Bild aus app/assets/images/ nur, wenn die Datei existiert.
// So gibt es keine kaputten Bild-Symbole, solange Dateien noch fehlen.
const props = defineProps<{ name: string, alt?: string }>()

const files = import.meta.glob('../assets/images/*.{svg,png,jpg,jpeg,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

const url = computed(() => files[`../assets/images/${props.name}`])
</script>

<template>
  <img v-if="url" :src="url" :alt="alt ?? ''" loading="lazy">
</template>
