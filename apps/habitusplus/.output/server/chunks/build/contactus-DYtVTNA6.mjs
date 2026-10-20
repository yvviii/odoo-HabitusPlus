import { u as useHead, a as useRuntimeConfig } from '../virtual/entry.mjs';
import { C as CtaBand_default } from './CtaBand-CAcW1C_R.mjs';
import { defineComponent, reactive, ref, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrIncludeBooleanAttr } from 'vue/server-renderer';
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

//#region app/components/ContactForm.vue?vue&type=script&setup=true&lang.ts
var ContactForm_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ContactForm",
	__ssrInlineRender: true,
	setup(__props) {
		const { public: cfg } = useRuntimeConfig();
		const form = reactive({
			name: "",
			phone: "",
			email: "",
			company: "",
			subject: "",
			message: ""
		});
		const status = ref("idle");
		const errorText = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<form${ssrRenderAttrs(mergeProps({ class: "contact-form" }, _attrs))}><label><span>Name <b aria-hidden="true">*</b></span><input${ssrRenderAttr("value", unref(form).name)} type="text" name="name" required autocomplete="name"></label><label><span>Telefon</span><input${ssrRenderAttr("value", unref(form).phone)} type="tel" name="phone" autocomplete="tel"></label><label><span>E-Mail <b aria-hidden="true">*</b></span><input${ssrRenderAttr("value", unref(form).email)} type="email" name="email" required autocomplete="email"></label><label><span>Unternehmen</span><input${ssrRenderAttr("value", unref(form).company)} type="text" name="company" autocomplete="organization"></label><label><span>Betreff <b aria-hidden="true">*</b></span><input${ssrRenderAttr("value", unref(form).subject)} type="text" name="subject" required></label><label><span>Nachricht <b aria-hidden="true">*</b></span><textarea name="message" rows="6" required>${ssrInterpolate(unref(form).message)}</textarea></label><p class="hint">Antwort in der Regel innerhalb von 1–2 Werktagen.</p><button class="btn" type="submit"${ssrIncludeBooleanAttr(unref(status) === "sending") ? " disabled" : ""}>Nachricht senden</button>`);
			if (unref(status) === "ok") _push(`<p class="notice ok" role="status">Vielen Dank. Ihre Nachricht ist angekommen.</p>`);
			else _push(`<!---->`);
			if (unref(status) === "error") _push(`<p class="notice err" role="alert">${ssrInterpolate(unref(errorText))}</p>`);
			else _push(`<!---->`);
			_push(`</form>`);
		};
	}
});
//#endregion
//#region app/components/ContactForm.vue
var _sfc_setup$1 = ContactForm_vue_vue_type_script_setup_true_lang_default.setup;
ContactForm_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ContactForm.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var ContactForm_default = Object.assign(ContactForm_vue_vue_type_script_setup_true_lang_default, { __name: "ContactForm" });
//#endregion
//#region app/pages/contactus.vue?vue&type=script&setup=true&lang.ts
var contactus_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "contactus",
	__ssrInlineRender: true,
	setup(__props) {
		useHead({ title: "Kontakt" });
		return (_ctx, _push, _parent, _attrs) => {
			const _component_ContactForm = ContactForm_default;
			const _component_CtaBand = CtaBand_default;
			_push(`<div${ssrRenderAttrs(_attrs)}><section class="band"><div class="container two-col top"><div><h1>Kontakt</h1><p class="lead"> Haben Sie Fragen zu Architektur, Planung, Digitalisierung oder Verkauf, oder möchten Sie ein Anliegen besprechen? Nutzen Sie das Formular oder rufen Sie direkt an. </p><ul class="steps"><li>Sie schildern Ihr Anliegen. Eine Entscheidung für einen Bereich ist vorab nicht nötig.</li><li>Sie erhalten eine Rückmeldung mit einer ersten Einschätzung und gegebenenfalls einem Terminvorschlag.</li><li>Das Erstgespräch ist kostenlos.</li></ul><address><strong>HABITUS plus GmbH</strong><br> Im Städtchen 19, 3235 Erlach<br><a href="tel:+41315377777">+41 31 537 77 77</a><br><a href="mailto:info@habitusplus.ch">info@habitusplus.ch</a></address></div>`);
			_push(ssrRenderComponent(_component_ContactForm, null, null, _parent));
			_push(`</div></section><section class="map"><iframe title="Karte: HABITUS plus GmbH, Im Städtchen 19, 3235 Erlach" src="https://maps.google.com/maps?q=Im%20St%C3%A4dtchen%2019%2C%203235%20Erlach&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></section>`);
			_push(ssrRenderComponent(_component_CtaBand, null, null, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/contactus.vue
var _sfc_setup = contactus_vue_vue_type_script_setup_true_lang_default.setup;
contactus_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/contactus.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var contactus_default = contactus_vue_vue_type_script_setup_true_lang_default;

export { contactus_default as default };
//# sourceMappingURL=contactus-DYtVTNA6.mjs.map
