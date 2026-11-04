import { _ as _plugin_vue_export_helper_default } from '../virtual/entry.mjs';
import { N as NuxtLink } from './nuxt-link-BztsFWrI.mjs';
import { mergeProps, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';

//#region app/components/CtaBand.vue
var _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	const _component_NuxtLink = NuxtLink;
	_push(`<section${ssrRenderAttrs(mergeProps({ class: "band band-primary" }, _attrs))}><div class="container center"><h2>Bereit für den nächsten Schritt?</h2><p>Ob Bauprojekt, Immobilienanliegen, neue Webseite oder Verkaufs- und Marketingstrategie – lassen Sie uns in einem unverbindlichen Gespräch klären, wie ich Sie unterstützen kann.</p>`);
	_push(ssrRenderComponent(_component_NuxtLink, {
		to: "/contactus",
		class: "btn btn-dark"
	}, {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`Termin vereinbaren`);
			else return [createTextVNode("Termin vereinbaren")];
		}),
		_: 1
	}, _parent));
	_push(`</div></section>`);
}
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/CtaBand.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var CtaBand_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(_sfc_main, [["ssrRender", _sfc_ssrRender]]), { __name: "CtaBand" });

export { CtaBand_default as C };
//# sourceMappingURL=CtaBand-DB--2cb2.mjs.map
