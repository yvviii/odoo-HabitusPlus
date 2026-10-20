<script setup lang="ts">
useHead({ title: 'Kontakt' })
</script>

<template>
  <div>
    <section class="band">
      <div class="container two-col top">
        <div>
          <h1>Kontakt</h1>
          <p class="lead">
            Haben Sie Fragen zu Architektur, Planung, Digitalisierung oder Verkauf, oder möchten Sie ein Anliegen
            besprechen? Nutzen Sie das Formular oder rufen Sie direkt an.
          </p>
          <ul class="steps">
            <li>Sie schildern Ihr Anliegen. Eine Entscheidung für einen Bereich ist vorab nicht nötig.</li>
            <li>Sie erhalten eine Rückmeldung mit einer ersten Einschätzung und gegebenenfalls einem Terminvorschlag.</li>
            <li>Das Erstgespräch ist kostenlos.</li>
          </ul>
          <address>
            <strong>HABITUS plus GmbH</strong><br>
            Im Städtchen 19, 3235 Erlach<br>
            <a href="tel:+41315377777">+41 31 537 77 77</a><br>
            <a href="mailto:info@habitusplus.ch">info@habitusplus.ch</a>
          </address>
        </div>
        <ContactForm />
      </div>
    </section>

    <section class="map">
      <iframe
        title="Karte: HABITUS plus GmbH, Im Städtchen 19, 3235 Erlach"
        src="https://maps.google.com/maps?q=Im%20St%C3%A4dtchen%2019%2C%203235%20Erlach&output=embed"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
      />
    </section>

    <CtaBand />
  </div>
</template>
