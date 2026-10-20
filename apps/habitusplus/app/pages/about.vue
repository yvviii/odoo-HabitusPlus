<script setup lang="ts">
useHead({ title: 'Über mich' })

const page = ref<HTMLElement | null>(null)

onMounted(() => {
  const elements = page.value?.querySelectorAll<HTMLElement>('[data-reveal]')
  if (!elements?.length) return

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    })
  }, { threshold: 0.12 })

  elements.forEach((element) => observer.observe(element))
})

const dienstleistungen = [
  { name: 'ARCHITEKTUR', image: 'emblem-architektur.svg', photo: 'anthony-tyrrell-Bl-LiSJOnlY-unsplash.jpg', animation: 'from-left' },
  { name: 'DIGITALISIERUNG', image: 'emblem-digitalisierung.svg', photo: 'planung.webp', animation: 'from-top' },
  { name: 'PLANUNG', image: 'emblem-planung.svg', photo: 'ricardo-gomez-angel-PzYiCWOHtfU-unsplash.jpg', animation: 'from-bottom' },
  { name: 'VERKAUF', image: 'emblem-verkauf.svg', photo: 'Handshake.jpg', animation: 'from-right' },
]

const schwerpunkte = [
  'Gestaltung & Wirtschaftlichkeit',
  'Architektur & Technik',
  'Analoge Prozesse & Digitale Systeme',
  'Verkauf & Kundenbedürfnisse',
  'Marke & Unternehmensidentität',
  'Strategie & operative Umsetzung',
]

const prinzipien = [
  'Fundierte Analyse und strategische Weitsicht',
  'Ein ausgeprägtes Verständnis für Architektur, Technik und Gestaltung',
  'Unternehmerisches und wirtschaftliches Denken',
  'Klare, adressatengerechte Kommunikation',
  'Hohe Umsetzungsorientierung',
  'Erfahrung in Führung und interdisziplinärer Zusammenarbeit',
  'Einen verantwortungsvollen Umgang mit Ressourcen',
  'Verlässlichkeit, Diskretion und persönliches Engagement',
]
</script>

<template>
  <div ref="page" class="about-page">
    <section class="about-hero">
      <div class="container about-hero-copy">
        <div class="about-hero-text" data-reveal="fade">
          <p>
            Ich bin diplomierter Architekt ETH und verfüge über langjährige Erfahrung an der Schnittstelle von
            Architektur, Technik, Verkauf, Unternehmensentwicklung, Marketing und Kommunikation.
          </p>
          <p>
            Seit mehr als 25 Jahren bin ich für die EMCH Aufzüge AG tätig – zuletzt als Bereichsleiter Verkauf,
            verantwortlich für Marketing und Kommunikation als Mitglied der Betriebsleitung. In dieser Funktion
            führte ich den gesamten Verkaufsbereich, wirkte an strategischen Unternehmensentscheidungen mit und
            verantwortete die Positionierung und Weiterentwicklung der Marke EMCH, die als hochwertige Anbieterin
            individueller Aufzugsanlagen weiterentwickelt und nachhaltig im Architektur- und Projektumfeld
            positioniert.
          </p>
          <p>
            Mein beruflicher Weg ist geprägt von anspruchsvollen Projekten, komplexen Entscheidungsprozessen und der
            Aufgabe, technische, gestalterische und wirtschaftliche Anforderungen miteinander zu verbinden. Dabei
            arbeitete ich eng mit Architekturbüros, Planenden, Bauherrschaften, Unternehmen, Fachpartnern und
            internen Projektteams zusammen.
          </p>
          <h6>Mit HABITUS plus habe ich mich selbstständig gemacht. Daraus sind die vier Felder entstanden, die ich
            heute anbiete:</h6>
        </div>

        <h2 class="about-slogan" data-reveal="fade">
          <div class="about-hero-image">
            <AssetImage name="portrait_nobg.png" alt="Daniel Steiger" />
          </div>
          <span >Erfahrung schafft Orientierung</span>
          <span>Daniel Steiger</span>
        </h2>
      </div>
    </section>

    <section class="service-section">
      <div class="container">
        <h2 class="sr-only">Meine Beratungsfelder</h2>
        <div class="service-grid">
          <article v-for="service in dienstleistungen" :key="service.name" class="service-card"
            :class="`reveal-${service.animation}`" data-reveal>
            <figure>
              <!--               <AssetImage :name="service.photo" :alt="service.name" class="service-photo" />
 -->
              <AssetImage :name="service.image" :alt="service.name" class="service-emblem" />
            </figure>
            <h3>{{ service.name }}</h3>
          </article>
        </div>
      </div>
    </section>

    <section class="about-advice">
      <div class="container">
        <h2 data-reveal="fade">Mein Verständnis von Beratung</h2>
        <h4 data-reveal="fade">Ich begleite Unternehmen und Projekte insbesondere dort, wo unterschiedliche Disziplinen
          zusammenkommen</h4>
        <div class="advice-image" data-reveal="zoom">
          <AssetImage name="tim-stief-dH6IjhWHNQQ-unsplash.jpg" alt="Architektur als verbindendes Element" />
        </div>
        <div class="focus-grid" data-reveal="fade">
          <h5 v-for="item in schwerpunkte" :key="item">{{ item }}</h5>
        </div>
        <div class="about-goal">
          <h3 data-reveal="from-left">Mein Ziel ist es, Orientierung zu schaffen, Entscheidungen vorzubereiten und
            Veränderungen wirksam umzusetzen.</h3>
          <div data-reveal="from-right">
            <p>
              Gute Beratung beginnt für mich nicht mit einer vorgefertigten Lösung, sondern mit dem Verständnis für die
              Aufgabe, den Kontext und die beteiligten Menschen.
            </p>
            <p>
              Ich analysiere komplexe Situationen, erkenne Zusammenhänge und entwickle daraus klare, realisierbare und
              wirtschaftlich tragfähige Lösungen. Dabei verbinde ich strategisches Denken mit praktischer
              Umsetzungserfahrung.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="principles-section">
      <div class="container">
        <h2 data-reveal="fade">Meine Arbeit ist geprägt durch</h2>
        <div class="principles-grid">
          <h5 v-for="(principle, index) in prinzipien" :key="principle" data-reveal
            :style="{ '--delay': `${index * 70}ms` }">
            {{ principle }}
          </h5>
        </div>
      </div>
    </section>

    <section class="about-closing">
      <div class="container about-closing-grid">
        <div data-reveal="from-left">
          <p>
            Mit HABITUS plus bringe ich meine Erfahrungen aus Architektur, Unternehmensführung, Verkauf,
            Kommunikation und Digitalisierung in neue Aufgabenstellungen ein.
          </p>
          <p>
            Der Begriff Habitus steht für Charakter, Haltung und Erscheinung. Genau darum geht es auch in meiner
            Arbeit: die besonderen Eigenschaften eines Unternehmens, eines Projekts oder eines Ortes zu erkennen,
            sichtbar zu machen und gezielt weiterzuentwickeln.
          </p>
          <p>
            HABITUS plus unterstützt Unternehmen, Institutionen und Bauherrschaften bei strategischen, gestalterischen
            und organisatorischen Herausforderungen – von der ersten Analyse bis zur konkreten Umsetzung.
          </p>
        </div>
        <blockquote data-reveal="from-right">
          <p>«Mit HABITUS plus habe ich mich entschieden, etwas Neues zu wagen und den Schritt in die Selbstständigkeit
            zu gehen. Ich bringe damit beide Seiten zusammen:</p>
          <strong>Den gestalterischen und technischen Blick der Architektur und die Erfahrung aus zwei Jahrzehnten
            Verkaufs- und Marketingleitung.»</strong>
        </blockquote>
      </div>
      <div class="container about-place-image" data-reveal="zoom">
        <AssetImage name="Erlach.png" alt="Erlach" />
      </div>
    </section>

    <CtaBand />
  </div>
</template>
