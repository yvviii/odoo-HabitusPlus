import { defineComponent, computed, unref, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs } from 'vue/server-renderer';

//#region app/assets/images/Erlach.png?url
var Erlach_default = __buildAssetsURL("Erlach.BIgH1B5W.png");
//#endregion
//#region app/assets/images/HABITUSplus_2x.png?url
var HABITUSplus_2x_default = __buildAssetsURL("HABITUSplus_2x.Bl9dBuz7.png");
//#endregion
//#region app/assets/images/Handshake.jpg?url
var Handshake_default = __buildAssetsURL("Handshake.BDjUFdEL.jpg");
//#endregion
//#region app/assets/images/anthony-tyrrell-Bl-LiSJOnlY-unsplash.jpg?url
var anthony_tyrrell_Bl_LiSJOnlY_unsplash_default = __buildAssetsURL("anthony-tyrrell-Bl-LiSJOnlY-unsplash.D4VhKJoe.jpg");
//#endregion
//#region app/assets/images/emblem-architektur.svg?url
var emblem_architektur_default = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20id='Ebene_1'%20data-name='Ebene%201'%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20141.76%20141.76'%3e%3cdefs%3e%3cstyle%3e%20.cls-1%20{%20fill:%20%23fff;%20}%20.cls-1,%20.cls-2%20{%20stroke-width:%20.1px;%20}%20.cls-1,%20.cls-2,%20.cls-3%20{%20stroke:%20%231d1d1b;%20stroke-miterlimit:%2010;%20}%20.cls-2%20{%20fill:%20%231d1d1b;%20}%20.cls-3%20{%20fill:%20none;%20stroke-width:%209px;%20}%20%3c/style%3e%3c/defs%3e%3crect%20class='cls-2'%20x='46.42'%20y='48.78'%20width='8.44'%20height='51.88'/%3e%3crect%20class='cls-2'%20x='89.13'%20y='70.51'%20width='19.22'%20height='8.44'/%3e%3cg%3e%3cline%20class='cls-1'%20x1='82.48'%20y1='100.66'%20x2='82.48'%20y2='81.45'/%3e%3crect%20class='cls-2'%20x='78.27'%20y='81.45'%20width='8.44'%20height='19.22'/%3e%3c/g%3e%3cg%3e%3cline%20class='cls-1'%20x1='82.48'%20y1='68'%20x2='82.48'%20y2='48.78'/%3e%3crect%20class='cls-2'%20x='78.27'%20y='48.78'%20width='8.44'%20height='19.22'/%3e%3c/g%3e%3ccircle%20class='cls-3'%20cx='71.24'%20cy='74.72'%20r='44.43'/%3e%3c/svg%3e";
//#endregion
//#region app/assets/images/emblem-digitalisierung.svg?url
var emblem_digitalisierung_default = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20id='Ebene_1'%20data-name='Ebene%201'%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20141.76%20141.76'%3e%3cdefs%3e%3cstyle%3e%20.cls-1%20{%20fill:%20%231d1d1b;%20}%20.cls-2%20{%20fill:%20%23fff;%20}%20.cls-3%20{%20fill:%20none;%20stroke:%20%231d1d1b;%20stroke-miterlimit:%2010;%20stroke-width:%209px;%20}%20%3c/style%3e%3c/defs%3e%3cg%3e%3cline%20class='cls-2'%20x1='60.02'%20y1='70.84'%20x2='79.43'%20y2='70.84'/%3e%3crect%20class='cls-1'%20x='60.02'%20y='66.58'%20width='19.41'%20height='8.52'/%3e%3c/g%3e%3cg%3e%3cline%20class='cls-2'%20x1='85.95'%20y1='70.84'%20x2='105.37'%20y2='70.84'/%3e%3crect%20class='cls-1'%20x='85.95'%20y='66.58'%20width='19.41'%20height='8.52'/%3e%3c/g%3e%3ccircle%20class='cls-3'%20cx='68.36'%20cy='70.84'%20r='44.88'/%3e%3c/svg%3e";
//#endregion
//#region app/assets/images/emblem-planung.svg?url
var emblem_planung_default = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20id='Ebene_1'%20data-name='Ebene%201'%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20141.76%20141.76'%3e%3cdefs%3e%3cstyle%3e%20.cls-1%20{%20fill:%20%231d1d1b;%20}%20.cls-2%20{%20fill:%20%23fff;%20}%20.cls-3%20{%20fill:%20none;%20stroke:%20%231d1d1b;%20stroke-miterlimit:%2010;%20stroke-width:%209px;%20}%20%3c/style%3e%3c/defs%3e%3cg%3e%3cline%20class='cls-2'%20x1='54.65'%20y1='70.44'%20x2='74.56'%20y2='70.44'/%3e%3crect%20class='cls-1'%20x='54.65'%20y='66.07'%20width='19.91'%20height='8.74'/%3e%3c/g%3e%3cg%3e%3cline%20class='cls-2'%20x1='87.3'%20y1='70.44'%20x2='107.21'%20y2='70.44'/%3e%3crect%20class='cls-1'%20x='87.3'%20y='66.07'%20width='19.91'%20height='8.74'/%3e%3c/g%3e%3cg%3e%3cline%20class='cls-2'%20x1='80.91'%20y1='97.31'%20x2='80.91'%20y2='77.4'/%3e%3crect%20class='cls-1'%20x='76.54'%20y='77.4'%20width='8.74'%20height='19.91'/%3e%3c/g%3e%3cg%3e%3cline%20class='cls-2'%20x1='80.91'%20y1='63.47'%20x2='80.91'%20y2='43.56'/%3e%3crect%20class='cls-1'%20x='76.54'%20y='43.56'%20width='8.74'%20height='19.91'/%3e%3c/g%3e%3ccircle%20class='cls-3'%20cx='69.28'%20cy='70.48'%20r='46.03'/%3e%3c/svg%3e";
//#endregion
//#region app/assets/images/emblem-verkauf.svg?url
var emblem_verkauf_default = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20id='Ebene_1'%20data-name='Ebene%201'%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20141.76%20141.76'%3e%3cdefs%3e%3cstyle%3e%20.cls-1%20{%20fill:%20%231d1d1b;%20}%20.cls-2%20{%20fill:%20%23fff;%20}%20.cls-3%20{%20fill:%20none;%20stroke:%20%231d1d1b;%20stroke-miterlimit:%2010;%20stroke-width:%209px;%20}%20%3c/style%3e%3c/defs%3e%3cg%3e%3cline%20class='cls-2'%20x1='89.56'%20y1='75.01'%20x2='109.03'%20y2='75.01'/%3e%3crect%20class='cls-1'%20x='89.56'%20y='70.73'%20width='19.48'%20height='8.55'/%3e%3c/g%3e%3cg%3e%3cline%20class='cls-2'%20x1='83.3'%20y1='101.3'%20x2='83.3'%20y2='81.82'/%3e%3crect%20class='cls-1'%20x='79.02'%20y='81.82'%20width='8.55'%20height='19.48'/%3e%3c/g%3e%3ccircle%20class='cls-3'%20cx='71.9'%20cy='75.01'%20r='45.04'/%3e%3c/svg%3e";
//#endregion
//#region app/assets/images/joakim-nadell-K67sBVqLLuw-unsplash.jpg?url
var joakim_nadell_K67sBVqLLuw_unsplash_default = __buildAssetsURL("joakim-nadell-K67sBVqLLuw-unsplash.DysB61kO.jpg");
//#endregion
//#region app/assets/images/planung.webp?url
var planung_default = __buildAssetsURL("planung.DpyX7nNO.webp");
//#endregion
//#region app/assets/images/portrait_nobg.png?url
var portrait_nobg_default = __buildAssetsURL("portrait_nobg.C9CQJtZx.png");
//#endregion
//#region app/assets/images/ricardo-gomez-angel-PzYiCWOHtfU-unsplash.jpg?url
var ricardo_gomez_angel_PzYiCWOHtfU_unsplash_default = __buildAssetsURL("ricardo-gomez-angel-PzYiCWOHtfU-unsplash.G0-wr59g.jpg");
//#endregion
//#region app/assets/images/scott-graham-5fNmWej4tAA-unsplash.jpg?url
var scott_graham_5fNmWej4tAA_unsplash_default = __buildAssetsURL("scott-graham-5fNmWej4tAA-unsplash.6GW7JLmf.jpg");
//#endregion
//#region app/assets/images/tim-stief-dH6IjhWHNQQ-unsplash.jpg?url
var tim_stief_dH6IjhWHNQQ_unsplash_default = __buildAssetsURL("tim-stief-dH6IjhWHNQQ-unsplash.5c86J0AH.jpg");
//#endregion
//#region app/components/AssetImage.vue?vue&type=script&setup=true&lang.ts
var AssetImage_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AssetImage",
	__ssrInlineRender: true,
	props: {
		name: {},
		alt: {}
	},
	setup(__props) {
		const props = __props;
		const files = /* #__PURE__ */ Object.assign({
			"../assets/images/Erlach.png": Erlach_default,
			"../assets/images/HABITUSplus_2x.png": HABITUSplus_2x_default,
			"../assets/images/Handshake.jpg": Handshake_default,
			"../assets/images/anthony-tyrrell-Bl-LiSJOnlY-unsplash.jpg": anthony_tyrrell_Bl_LiSJOnlY_unsplash_default,
			"../assets/images/emblem-architektur.svg": emblem_architektur_default,
			"../assets/images/emblem-digitalisierung.svg": emblem_digitalisierung_default,
			"../assets/images/emblem-planung.svg": emblem_planung_default,
			"../assets/images/emblem-verkauf.svg": emblem_verkauf_default,
			"../assets/images/joakim-nadell-K67sBVqLLuw-unsplash.jpg": joakim_nadell_K67sBVqLLuw_unsplash_default,
			"../assets/images/planung.webp": planung_default,
			"../assets/images/portrait_nobg.png": portrait_nobg_default,
			"../assets/images/ricardo-gomez-angel-PzYiCWOHtfU-unsplash.jpg": ricardo_gomez_angel_PzYiCWOHtfU_unsplash_default,
			"../assets/images/scott-graham-5fNmWej4tAA-unsplash.jpg": scott_graham_5fNmWej4tAA_unsplash_default,
			"../assets/images/tim-stief-dH6IjhWHNQQ-unsplash.jpg": tim_stief_dH6IjhWHNQQ_unsplash_default
		});
		const url = computed(() => files[`../assets/images/${props.name}`]);
		return (_ctx, _push, _parent, _attrs) => {
			if (unref(url)) _push(`<img${ssrRenderAttrs(mergeProps({
				src: unref(url),
				alt: __props.alt ?? "",
				loading: "lazy"
			}, _attrs))}>`);
			else _push(`<!---->`);
		};
	}
});
//#endregion
//#region app/components/AssetImage.vue
var _sfc_setup = AssetImage_vue_vue_type_script_setup_true_lang_default.setup;
AssetImage_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AssetImage.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var AssetImage_default = Object.assign(AssetImage_vue_vue_type_script_setup_true_lang_default, { __name: "AssetImage" });

export { AssetImage_default as A };
//# sourceMappingURL=AssetImage-phwHjU6s.mjs.map
