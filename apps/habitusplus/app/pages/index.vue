<script setup lang="ts">
const emblems = [
  { name: 'Architektur', file: 'emblem-architektur.svg' },
  { name: 'Planung', file: 'emblem-planung.svg' },
  { name: 'Digitalisierung', file: 'emblem-digitalisierung.svg' },
  { name: 'Verkauf', file: 'emblem-verkauf.svg' },
]

const leistungen = [
  { titel: 'Architektur', text: 'Beratung von der Idee bis zur Umsetzungsreife, inklusive Bauvorhaben, Umbauten und Raumkonzepte.' },
  { titel: 'Digitalisierung', text: 'Websites und digitale Auftritte, von der Konzeption bis zur technischen Umsetzung.' },
  { titel: 'Verkauf & Marketing', text: 'Positionierung, Marketingunterlagen und Verkaufsprozesse.' },
  { titel: 'Immobilien', text: 'Begleitung bei Kauf, Verkauf oder Bewertung von Liegenschaften.' },
]

const faq = [
  { frage: 'Was macht HABITUS plus besonders?', antwort: 'Vier Bereiche aus einer Hand. Das spart Abstimmungsaufwand.' },
  { frage: 'Für wen ist die Beratung gedacht?', antwort: 'Für Privatpersonen sowie kleine und mittlere Unternehmen.' },
  { frage: 'Wie läuft eine Zusammenarbeit ab?', antwort: 'Sie beginnt mit einem unverbindlichen Erstgespräch, danach folgt eine klare Einschätzung.' },
  { frage: 'Was kostet eine Beratung?', antwort: 'Das hängt vom Projektumfang ab und wird im Erstgespräch transparent besprochen.' },
  { frage: 'In welcher Region sind Sie tätig?', antwort: 'Schweizweit. Digitale Leistungen sind ortsunabhängig.' },
]
</script>

<template>
  <div>
    <!-- Hero -->
    <HeroVideo />
    <section class="hero-text">
      <div class="container center">
        <h1>Raum. Digitalisierung. Wert.</h1>
        <p class="lead">Beratung, die verbindet — von der Architektur bis zum Verkauf.</p>
        <AssetImage name="planung.webp" alt="Zwei Personen planen an Bauplänen" />
      </div>
    </section>

    <!-- Vier Perspektiven -->
    <section class="band">
      <div class="container narrow center">
        <h2>Eine Beratung. Vier Perspektiven.</h2>
        <p>
          Architektur, Planung, Digitalisierung und Verkauf. Jeder Bereich lässt sich einzeln beauftragen.
          Fachliche Überschneidungen ergeben sich durch den Architekturhintergrund des Inhabers.
        </p>
        <ul class="emblems">
          <li v-for="e in emblems" :key="e.name">
            <AssetImage :name="e.file" />
            <span>{{ e.name }}</span>
          </li>
        </ul>
        <NuxtLink to="/contactus" class="btn">Erstgespräch vereinbaren</NuxtLink>
      </div>
    </section>

    <!-- Haltung -->
    <section class="band band-soft">
      <div class="container two-col">
        <div>
          <h2>Klar. Persönlich. Auf Augenhöhe.</h2>
          <p>
            Ich setze auf offene Kommunikation statt Fachjargon. Dazu gehört auch eine ehrliche Einschätzung,
            etwa wenn eine Leistung gar nicht nötig ist.
          </p>
        </div>
        <div class="images">
          <AssetImage name="Handshake.jpg" alt="Handschlag" />
          <AssetImage name="HABITUSplus_2x.png" alt="HABITUS plus" />
        </div>
      </div>
    </section>

    <!-- Leistungen -->
    <section class="band">
      <div class="container">
        <h2 class="center">Leistungen</h2>
        <div class="cards">
          <article v-for="l in leistungen" :key="l.titel" class="card">
            <h3>{{ l.titel }}</h3>
            <p>{{ l.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="band band-soft">
      <div class="container narrow">
        <h2 class="center">Häufige Fragen</h2>
        <details v-for="f in faq" :key="f.frage" class="faq">
          <summary>{{ f.frage }}</summary>
          <p>{{ f.antwort }}</p>
        </details>
      </div>
    </section>

    <CtaBand />
  </div>
</template>
