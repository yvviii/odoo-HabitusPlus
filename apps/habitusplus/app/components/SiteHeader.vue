<script setup lang="ts">
const open = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => { open.value = false })
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <NuxtLink to="/" class="brand" aria-label="habitusplus, zur Startseite">
        <img src="/logo.webp" alt="habitusplus" width="70" height="70">
      </NuxtLink>

      <button
        class="burger"
        :aria-expanded="open"
        aria-controls="hauptmenue"
        aria-label="Menü"
        @click="open = !open"
      >
        <span /><span />
      </button>

      <nav id="hauptmenue" class="main-nav" :class="{ open }" aria-label="Hauptnavigation">
        <div class="nav-left">
          <NuxtLink to="/">HABITUS plus</NuxtLink>
          <NuxtLink to="/about">Über mich</NuxtLink>
        </div>
        <div class="nav-right">
          <a class="phone" href="tel:+41315377777">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" /></svg>
            +41 31 537 77 77
          </a>
          <NuxtLink to="/contactus" class="btn">Kontakt</NuxtLink>
        </div>
      </nav>
    </div>
  </header>
</template>
