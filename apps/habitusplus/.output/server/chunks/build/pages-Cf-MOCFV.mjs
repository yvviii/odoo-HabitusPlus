import { N as NuxtLink } from './nuxt-link-DupPlE3z.mjs';
import { A as AssetImage_default } from './AssetImage-phwHjU6s.mjs';
import { C as CtaBand_default } from './CtaBand-CAcW1C_R.mjs';
import { defineComponent, withCtx, createTextVNode, ref, mergeProps, useSSRContext } from 'vue';
import { p as publicAssetsURL } from '../routes/renderer.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderAttr } from 'vue/server-renderer';
import '../virtual/entry.mjs';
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
import 'vue-router';
import 'unhead/utils';
import 'vue-bundle-renderer/runtime';
import 'devalue';

//#region \0virtual:public?%2Fvideo%2Fhero-poster.jpg
var _virtual_public__2Fvideo_2Fhero_poster_default = publicAssetsURL("/video/hero-poster.jpg");
//#endregion
//#region \0virtual:public?%2Fvideo%2Fhero.mp4
var _virtual_public__2Fvideo_2Fhero_default = publicAssetsURL("/video/hero.mp4");
//#endregion
//#region app/components/HeroVideo.vue?vue&type=script&setup=true&lang.ts
var HeroVideo_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "HeroVideo",
	__ssrInlineRender: true,
	setup(__props) {
		ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "hero-video" }, _attrs))}><video autoplay muted loop playsinline preload="metadata"${ssrRenderAttr("poster", _virtual_public__2Fvideo_2Fhero_poster_default)} aria-label="Animation: Architektur, Planung, Digitalisierung, Verkauf – HABITUS plus"><source${ssrRenderAttr("src", _virtual_public__2Fvideo_2Fhero_default)} type="video/mp4"></video></div>`);
		};
	}
});
//#endregion
//#region app/components/HeroVideo.vue
var _sfc_setup$1 = HeroVideo_vue_vue_type_script_setup_true_lang_default.setup;
HeroVideo_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/HeroVideo.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var HeroVideo_default = Object.assign(HeroVideo_vue_vue_type_script_setup_true_lang_default, { __name: "HeroVideo" });
//#endregion
//#region app/pages/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		const emblems = [
			{
				name: "Architektur",
				file: "emblem-architektur.svg"
			},
			{
				name: "Planung",
				file: "emblem-planung.svg"
			},
			{
				name: "Digitalisierung",
				file: "emblem-digitalisierung.svg"
			},
			{
				name: "Verkauf",
				file: "emblem-verkauf.svg"
			}
		];
		const leistungen = [
			{
				titel: "Architektur",
				text: "Beratung von der Idee bis zur Umsetzungsreife, inklusive Bauvorhaben, Umbauten und Raumkonzepte."
			},
			{
				titel: "Digitalisierung",
				text: "Websites und digitale Auftritte, von der Konzeption bis zur technischen Umsetzung."
			},
			{
				titel: "Verkauf & Marketing",
				text: "Positionierung, Marketingunterlagen und Verkaufsprozesse."
			},
			{
				titel: "Immobilien",
				text: "Begleitung bei Kauf, Verkauf oder Bewertung von Liegenschaften."
			}
		];
		const faq = [
			{
				frage: "Was macht HABITUS plus besonders?",
				antwort: "Vier Bereiche aus einer Hand. Das spart Abstimmungsaufwand."
			},
			{
				frage: "Für wen ist die Beratung gedacht?",
				antwort: "Für Privatpersonen sowie kleine und mittlere Unternehmen."
			},
			{
				frage: "Wie läuft eine Zusammenarbeit ab?",
				antwort: "Sie beginnt mit einem unverbindlichen Erstgespräch, danach folgt eine klare Einschätzung."
			},
			{
				frage: "Was kostet eine Beratung?",
				antwort: "Das hängt vom Projektumfang ab und wird im Erstgespräch transparent besprochen."
			},
			{
				frage: "In welcher Region sind Sie tätig?",
				antwort: "Schweizweit. Digitale Leistungen sind ortsunabhängig."
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			const _component_HeroVideo = HeroVideo_default;
			const _component_AssetImage = AssetImage_default;
			const _component_NuxtLink = NuxtLink;
			const _component_CtaBand = CtaBand_default;
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(_component_HeroVideo, null, null, _parent));
			_push(`<section class="hero-text"><div class="container center"><h1>Raum. Digitalisierung. Wert.</h1><p class="lead">Beratung, die verbindet — von der Architektur bis zum Verkauf.</p>`);
			_push(ssrRenderComponent(_component_AssetImage, {
				name: "planung.webp",
				alt: "Zwei Personen planen an Bauplänen"
			}, null, _parent));
			_push(`</div></section><section class="band"><div class="container narrow center"><h2>Eine Beratung. Vier Perspektiven.</h2><p> Architektur, Planung, Digitalisierung und Verkauf. Jeder Bereich lässt sich einzeln beauftragen. Fachliche Überschneidungen ergeben sich durch den Architekturhintergrund des Inhabers. </p><ul class="emblems"><!--[-->`);
			ssrRenderList(emblems, (e) => {
				_push(`<li>`);
				_push(ssrRenderComponent(_component_AssetImage, { name: e.file }, null, _parent));
				_push(`<span>${ssrInterpolate(e.name)}</span></li>`);
			});
			_push(`<!--]--></ul>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/contactus",
				class: "btn"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Erstgespräch vereinbaren`);
					else return [createTextVNode("Erstgespräch vereinbaren")];
				}),
				_: 1
			}, _parent));
			_push(`</div></section><section class="band band-soft"><div class="container two-col"><div><h2>Klar. Persönlich. Auf Augenhöhe.</h2><p> Ich setze auf offene Kommunikation statt Fachjargon. Dazu gehört auch eine ehrliche Einschätzung, etwa wenn eine Leistung gar nicht nötig ist. </p></div><div class="images">`);
			_push(ssrRenderComponent(_component_AssetImage, {
				name: "Handshake.jpg",
				alt: "Handschlag"
			}, null, _parent));
			_push(ssrRenderComponent(_component_AssetImage, {
				name: "HABITUSplus_2x.png",
				alt: "HABITUS plus"
			}, null, _parent));
			_push(`</div></div></section><section class="band"><div class="container"><h2 class="center">Leistungen</h2><div class="cards"><!--[-->`);
			ssrRenderList(leistungen, (l) => {
				_push(`<article class="card"><h3>${ssrInterpolate(l.titel)}</h3><p>${ssrInterpolate(l.text)}</p></article>`);
			});
			_push(`<!--]--></div></div></section><section class="band band-soft"><div class="container narrow"><h2 class="center">Häufige Fragen</h2><!--[-->`);
			ssrRenderList(faq, (f) => {
				_push(`<details class="faq"><summary>${ssrInterpolate(f.frage)}</summary><p>${ssrInterpolate(f.antwort)}</p></details>`);
			});
			_push(`<!--]--></div></section>`);
			_push(ssrRenderComponent(_component_CtaBand, null, null, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var pages_default = index_vue_vue_type_script_setup_true_lang_default;

export { pages_default as default };
//# sourceMappingURL=pages-Cf-MOCFV.mjs.map
