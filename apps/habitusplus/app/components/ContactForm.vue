<script setup lang="ts">
const { public: cfg } = useRuntimeConfig()

const form = reactive({ name: '', phone: '', email: '', company: '', subject: '', message: '' })
const status = ref<'idle' | 'sending' | 'ok' | 'error'>('idle')
const errorText = ref('')

async function submit() {
  if (!cfg.contactEndpoint) {
    status.value = 'error'
    errorText.value = 'Der Formularversand ist noch nicht eingerichtet. Bitte rufen Sie an oder schreiben Sie an info@habitusplus.ch.'
    return
  }
  status.value = 'sending'
  try {
    await $fetch(cfg.contactEndpoint, { method: 'POST', body: { ...form } })
    status.value = 'ok'
  }
  catch {
    status.value = 'error'
    errorText.value = 'Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es später erneut.'
  }
}
</script>

<template>
  <form class="contact-form" @submit.prevent="submit">
    <label><span>Name <b aria-hidden="true">*</b></span>
      <input v-model="form.name" type="text" name="name" required autocomplete="name">
    </label>
    <label><span>Telefon</span>
      <input v-model="form.phone" type="tel" name="phone" autocomplete="tel">
    </label>
    <label><span>E-Mail <b aria-hidden="true">*</b></span>
      <input v-model="form.email" type="email" name="email" required autocomplete="email">
    </label>
    <label><span>Unternehmen</span>
      <input v-model="form.company" type="text" name="company" autocomplete="organization">
    </label>
    <label><span>Betreff <b aria-hidden="true">*</b></span>
      <input v-model="form.subject" type="text" name="subject" required>
    </label>
    <label><span>Nachricht <b aria-hidden="true">*</b></span>
      <textarea v-model="form.message" name="message" rows="6" required />
    </label>

    <p class="hint">Antwort in der Regel innerhalb von 1–2 Werktagen.</p>

    <button class="btn" type="submit" :disabled="status === 'sending'">Nachricht senden</button>

    <p v-if="status === 'ok'" class="notice ok" role="status">Vielen Dank. Ihre Nachricht ist angekommen.</p>
    <p v-if="status === 'error'" class="notice err" role="alert">{{ errorText }}</p>
  </form>
</template>
