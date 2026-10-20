import { u as useHead } from '../virtual/entry.mjs';
import { A as AssetImage_default } from './AssetImage-phwHjU6s.mjs';
import { C as CtaBand_default } from './CtaBand-CAcW1C_R.mjs';
import { defineComponent, ref, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrInterpolate, ssrRenderStyle } from 'vue/server-renderer';
import 'nostics';
import 'nostics/formatters/ansi';
import '../nitro/nitro.mjs';
import 'unhead/server';
import 'unhead/legacy';
import 'unhead/plugins';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'devalue';
import 'vue-router';
import 'unhead/utils';
import './nuxt-link-DupPlE3z.mjs';

//#region app/pages/about.vue?vue&type=script&setup=true&lang.ts
var about_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "about",
	__ssrInlineRender: true,
	setup(__props) {
		useHead({ title: "Über mich" });
		const page = ref(null);
		const dienstleistungen = [
			{
				name: "ARCHITEKTUR",
				image: "emblem-architektur.svg",
				photo: "anthony-tyrrell-Bl-LiSJOnlY-unsplash.jpg",
				animation: "from-left"
			},
			{
				name: "DIGITALISIERUNG",
				image: "emblem-digitalisierung.svg",
				photo: "planung.webp",
				animation: "from-top"
			},
			{
				name: "PLANUNG",
				image: "emblem-planung.svg",
				photo: "ricardo-gomez-angel-PzYiCWOHtfU-unsplash.jpg",
				animation: "from-bottom"
			},
			{
				name: "VERKAUF",
				image: "emblem-verkauf.svg",
				photo: "Handshake.jpg",
				animation: "from-right"
			}
		];
		const schwerpunkte = [
			"Gestaltung & Wirtschaftlichkeit",
			"Architektur & Technik",
			"Analoge Prozesse & Digitale Systeme",
			"Verkauf & Kundenbedürfnisse",
			"Marke & Unternehmensidentität",
			"Strategie & operative Umsetzung"
		];
		const prinzipien = [
			"Fundierte Analyse und strategische Weitsicht",
			"Ein ausgeprägtes Verständnis für Architektur, Technik und Gestaltung",
			"Unternehmerisches und wirtschaftliches Denken",
			"Klare, adressatengerechte Kommunikation",
			"Hohe Umsetzungsorientierung",
			"Erfahrung in Führung und interdisziplinärer Zusammenarbeit",
			"Einen verantwortungsvollen Umgang mit Ressourcen",
			"Verlässlichkeit, Diskretion und persönliches Engagement"
		];
		return (_ctx, _push, _parent, _attrs) => {
			const _component_AssetImage = AssetImage_default;
			const _component_CtaBand = CtaBand_default;
			_push(`<div${ssrRenderAttrs(mergeProps({
				ref_key: "page",
				ref: page,
				class: "about-page"
			}, _attrs))}><section class="about-hero"><div class="container about-hero-copy"><div class="about-hero-text" data-reveal="fade"><p> Ich bin diplomierter Architekt ETH und verfüge über langjährige Erfahrung an der Schnittstelle von Architektur, Technik, Verkauf, Unternehmensentwicklung, Marketing und Kommunikation. </p><p> Seit mehr als 25 Jahren bin ich für die EMCH Aufzüge AG tätig – zuletzt als Bereichsleiter Verkauf, verantwortlich für Marketing und Kommunikation als Mitglied der Betriebsleitung. In dieser Funktion führte ich den gesamten Verkaufsbereich, wirkte an strategischen Unternehmensentscheidungen mit und verantwortete die Positionierung und Weiterentwicklung der Marke EMCH, die als hochwertige Anbieterin individueller Aufzugsanlagen weiterentwickelt und nachhaltig im Architektur- und Projektumfeld positioniert. </p><p> Mein beruflicher Weg ist geprägt von anspruchsvollen Projekten, komplexen Entscheidungsprozessen und der Aufgabe, technische, gestalterische und wirtschaftliche Anforderungen miteinander zu verbinden. Dabei arbeitete ich eng mit Architekturbüros, Planenden, Bauherrschaften, Unternehmen, Fachpartnern und internen Projektteams zusammen. </p><h6>Mit HABITUS plus habe ich mich selbstständig gemacht. Daraus sind die vier Felder entstanden, die ich heute anbiete:</h6></div><h2 class="about-slogan" data-reveal="fade"><div class="about-hero-image">`);
			_push(ssrRenderComponent(_component_AssetImage, {
				name: "portrait_nobg.png",
				alt: "Daniel Steiger"
			}, null, _parent));
			_push(`</div><span>Erfahrung schafft Orientierung</span><span>Daniel Steiger</span></h2></div></section><section class="service-section"><div class="container"><h2 class="sr-only">Meine Beratungsfelder</h2><div class="service-grid"><!--[-->`);
			ssrRenderList(dienstleistungen, (service) => {
				_push(`<article class="${ssrRenderClass([`reveal-${service.animation}`, "service-card"])}" data-reveal><figure>`);
				_push(ssrRenderComponent(_component_AssetImage, {
					name: service.photo,
					alt: service.name,
					class: "service-photo"
				}, null, _parent));
				_push(ssrRenderComponent(_component_AssetImage, {
					name: service.image,
					alt: service.name,
					class: "service-emblem"
				}, null, _parent));
				_push(`</figure><h3>${ssrInterpolate(service.name)}</h3></article>`);
			});
			_push(`<!--]--></div></div></section><section class="about-advice"><div class="container"><h2 data-reveal="fade">Mein Verständnis von Beratung</h2><h4 data-reveal="fade">Ich begleite Unternehmen und Projekte insbesondere dort, wo unterschiedliche Disziplinen zusammenkommen</h4><div class="advice-image" data-reveal="zoom">`);
			_push(ssrRenderComponent(_component_AssetImage, {
				name: "tim-stief-dH6IjhWHNQQ-unsplash.jpg",
				alt: "Architektur als verbindendes Element"
			}, null, _parent));
			_push(`</div><div class="focus-grid" data-reveal="fade"><!--[-->`);
			ssrRenderList(schwerpunkte, (item) => {
				_push(`<h5>${ssrInterpolate(item)}</h5>`);
			});
			_push(`<!--]--></div><div class="about-goal"><h3 data-reveal="from-left">Mein Ziel ist es, Orientierung zu schaffen, Entscheidungen vorzubereiten und Veränderungen wirksam umzusetzen.</h3><div data-reveal="from-right"><p> Gute Beratung beginnt für mich nicht mit einer vorgefertigten Lösung, sondern mit dem Verständnis für die Aufgabe, den Kontext und die beteiligten Menschen. </p><p> Ich analysiere komplexe Situationen, erkenne Zusammenhänge und entwickle daraus klare, realisierbare und wirtschaftlich tragfähige Lösungen. Dabei verbinde ich strategisches Denken mit praktischer Umsetzungserfahrung. </p></div></div></div></section><section class="principles-section"><div class="container"><h2 data-reveal="fade">Meine Arbeit ist geprägt durch</h2><div class="principles-grid"><!--[-->`);
			ssrRenderList(prinzipien, (principle, index) => {
				_push(`<h5 data-reveal style="${ssrRenderStyle({ "--delay": `${index * 70}ms` })}">${ssrInterpolate(principle)}</h5>`);
			});
			_push(`<!--]--></div></div></section><section class="about-closing"><div class="container about-closing-grid"><div data-reveal="from-left"><p> Mit HABITUS plus bringe ich meine Erfahrungen aus Architektur, Unternehmensführung, Verkauf, Kommunikation und Digitalisierung in neue Aufgabenstellungen ein. </p><p> Der Begriff Habitus steht für Charakter, Haltung und Erscheinung. Genau darum geht es auch in meiner Arbeit: die besonderen Eigenschaften eines Unternehmens, eines Projekts oder eines Ortes zu erkennen, sichtbar zu machen und gezielt weiterzuentwickeln. </p><p> HABITUS plus unterstützt Unternehmen, Institutionen und Bauherrschaften bei strategischen, gestalterischen und organisatorischen Herausforderungen – von der ersten Analyse bis zur konkreten Umsetzung. </p></div><blockquote data-reveal="from-right"><p>«Mit HABITUS plus habe ich mich entschieden, etwas Neues zu wagen und den Schritt in die Selbstständigkeit zu gehen. Ich bringe damit beide Seiten zusammen:</p><strong>Den gestalterischen und technischen Blick der Architektur und die Erfahrung aus zwei Jahrzehnten Verkaufs- und Marketingleitung.»</strong></blockquote></div><div class="container about-place-image" data-reveal="zoom">`);
			_push(ssrRenderComponent(_component_AssetImage, {
				name: "Erlach.png",
				alt: "Erlach"
			}, null, _parent));
			_push(`</div></section>`);
			_push(ssrRenderComponent(_component_CtaBand, null, null, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/about.vue
var _sfc_setup = about_vue_vue_type_script_setup_true_lang_default.setup;
about_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/about.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var about_default = about_vue_vue_type_script_setup_true_lang_default;

export { about_default as default };
//# sourceMappingURL=about-DNtqmSrw.mjs.map
