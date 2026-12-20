import { n as __exportAll } from "./rolldown-runtime_D-DrNG78.mjs";
import { t as createAstro } from "./compiler_D09Gvfjt.mjs";
import { n as isSignedIn } from "./auth_EwsNKxON.mjs";
import { t as strings } from "./strings_BU-t2VZ7.mjs";
import { h as InvalidComponentArgs, q as AstroError } from "./errors-data_BumZf-LD.mjs";
import { d as renderHead, f as createRenderInstruction, r as renderComponent, u as renderTemplate } from "./server_DncvzpBb.mjs";
// node_modules/.pnpm/@astrojs+runtime@0.1.4/node_modules/@astrojs/runtime/dist/internal/server/astro-component.js
function baseCreateComponent(cb, moduleId, propagation) {
	const name = moduleId?.split("/").pop()?.replace(".astro", "") ?? "";
	const fn = function(result, props, slots) {
		if (arguments.length !== 3 || !result || typeof result !== "object") throw new AstroError({
			...InvalidComponentArgs,
			message: InvalidComponentArgs.message(name)
		});
		return cb(result, props, slots);
	};
	Object.defineProperty(fn, "name", {
		value: name,
		writable: false
	});
	fn.isAstroComponentFactory = true;
	fn.moduleId = moduleId;
	fn.propagation = propagation;
	return fn;
}
function createComponentWithOptions(opts) {
	return baseCreateComponent(opts.factory, opts.moduleId, opts.propagation);
}
function createComponent(arg1, moduleId, propagation) {
	if (typeof arg1 === "function") return baseCreateComponent(arg1, moduleId, propagation);
	else return createComponentWithOptions(arg1);
}
// node_modules/.pnpm/@astrojs+runtime@0.1.4/node_modules/@astrojs/runtime/dist/internal/server/render/script.js
/**
* Relies on the `renderScript: true` compiler option
* @experimental
*/
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
// ../seamas/src/routes/admin.astro
var admin_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Admin,
	file: () => $$file,
	url: () => void 0
});
createAstro("https://example.com");
var $$Admin = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Admin;
	if (!isSignedIn(Astro.locals)) return Astro.locals.auth().redirectToSignIn();
	return renderTemplate`<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>${strings.pageTitle}</title>${renderHead($$result)}</head><body>${renderComponent($$result, "AdminApp", null, {
		"client:only": "svelte",
		"client:component-hydration": "only",
		"client:component-path": "/Users/sophie/dev/seamas/src/admin/AdminApp.svelte",
		"client:component-export": "default"
	})}</body></html>${renderScript($$result, "/Users/sophie/dev/seamas/src/routes/admin.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/sophie/dev/seamas/src/routes/admin.astro", void 0);
var $$file = "/Users/sophie/dev/seamas/src/routes/admin.astro";
// \0virtual:astro:page:../seamas/src/routes/admin@_@astro
var page = () => admin_exports;
export { page };
