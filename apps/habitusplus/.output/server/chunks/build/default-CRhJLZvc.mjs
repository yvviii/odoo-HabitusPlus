import { _ as _plugin_vue_export_helper_default, b as useRoute$1 } from '../virtual/entry.mjs';
import { N as NuxtLink } from './nuxt-link-BztsFWrI.mjs';
import { mergeProps, defineComponent, ref, watch, withCtx, createVNode, unref, createTextVNode, useSSRContext } from 'vue';
import { p as publicAssetsURL } from '../routes/renderer.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot, ssrRenderAttr, ssrRenderClass } from 'vue/server-renderer';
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

//#region \0virtual:public?%2Flogo.webp
var _virtual_public__2Flogo_default = publicAssetsURL("/logo.webp");
//#endregion
//#region app/components/SiteHeader.vue?vue&type=script&setup=true&lang.ts
var SiteHeader_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "SiteHeader",
	__ssrInlineRender: true,
	setup(__props) {
		const open = ref(false);
		const route = useRoute$1();
		watch(() => route.fullPath, () => {
			open.value = false;
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<header${ssrRenderAttrs(mergeProps({ class: "site-header" }, _attrs))}><div class="container header-inner">`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/",
				class: "brand",
				"aria-label": "habitusplus, zur Startseite"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<img${ssrRenderAttr("src", _virtual_public__2Flogo_default)} alt="habitusplus" width="70" height="70"${_scopeId}>`);
					else return [createVNode("img", {
						src: _virtual_public__2Flogo_default,
						alt: "habitusplus",
						width: "70",
						height: "70"
					})];
				}),
				_: 1
			}, _parent));
			_push(`<button class="burger"${ssrRenderAttr("aria-expanded", unref(open))} aria-controls="hauptmenue" aria-label="Menü"><span></span><span></span></button><nav id="hauptmenue" class="${ssrRenderClass([{ open: unref(open) }, "main-nav"])}" aria-label="Hauptnavigation"><div class="nav-left">`);
			_push(ssrRenderComponent(_component_NuxtLink, { to: "/" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`HABITUS plus`);
					else return [createTextVNode("HABITUS plus")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, { to: "/about" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Über mich`);
					else return [createTextVNode("Über mich")];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="nav-right"><a class="phone" href="tel:+41315377777"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"></path></svg> +41 31 537 77 77 </a>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/contactus",
				class: "btn"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Kontakt`);
					else return [createTextVNode("Kontakt")];
				}),
				_: 1
			}, _parent));
			_push(`</div></nav></div></header>`);
		};
	}
});
//#endregion
//#region app/components/SiteHeader.vue
var _sfc_setup$2 = SiteHeader_vue_vue_type_script_setup_true_lang_default.setup;
SiteHeader_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/SiteHeader.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var SiteHeader_default = Object.assign(SiteHeader_vue_vue_type_script_setup_true_lang_default, { __name: "SiteHeader" });
//#endregion
//#region app/components/SiteFooter.vue
var _sfc_main$1 = {};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs) {
	_push(`<footer${ssrRenderAttrs(mergeProps({ class: "site-footer" }, _attrs))}><div class="container footer-grid"><div><h2>Meine Beratungsdienste</h2><p>Architektur · Planung · Digitalisierung · Verkauf</p></div><address><strong>HABITUS plus GmbH</strong><br> Im Städtchen 19<br> 3235 Erlach<br><a href="tel:+41315377777">+41 31 537 77 77</a><br><a href="mailto:info@habitusplus.ch">info@habitusplus.ch</a></address></div><div class="container footer-bottom"><span>Copyright © HABITUS plus GmbH</span></div></footer>`);
}
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/SiteFooter.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var SiteFooter_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(_sfc_main$1, [["ssrRender", _sfc_ssrRender$1]]), { __name: "SiteFooter" });
//#endregion
//#region app/layouts/default.vue
var _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	const _component_SiteHeader = SiteHeader_default;
	const _component_SiteFooter = SiteFooter_default;
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "page" }, _attrs))}><a class="skip" href="#inhalt">Zum Inhalt springen</a>`);
	_push(ssrRenderComponent(_component_SiteHeader, null, null, _parent));
	_push(`<main id="inhalt">`);
	ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
	_push(`</main>`);
	_push(ssrRenderComponent(_component_SiteFooter, null, null, _parent));
	_push(`</div>`);
}
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var default_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["ssrRender", _sfc_ssrRender]]);

export { default_default as default };
//# sourceMappingURL=default-CRhJLZvc.mjs.map
