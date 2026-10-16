<script setup lang="ts">
const { data } = await useFetch('/api/odoo-status')
</script>

<template>
  <small class="odoo-status">
    <template v-if="!data?.configured">Odoo: nicht konfiguriert</template>
    <template v-else-if="data.ok">Odoo verbunden (Version {{ data.version }})</template>
    <template v-else>Odoo: nicht erreichbar</template>
  </small>
</template>
