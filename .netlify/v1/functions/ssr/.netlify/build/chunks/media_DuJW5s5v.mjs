import { n as __exportAll } from "./rolldown-runtime_D-DrNG78.mjs";
import { f as siteRoot, i as listMedia, l as saveMedia, n as deleteMedia, p as cms_config_default } from "./localFiles_Col-EDss.mjs";
import { n as isSignedIn, r as signedOutResponse } from "./auth_EwsNKxON.mjs";
// ../seamas/src/routes/api/media.ts
var media_exports = /* @__PURE__ */ __exportAll({
	DELETE: () => DELETE,
	GET: () => GET,
	POST: () => POST
});
var GET = async ({ locals }) => {
	if (!isSignedIn(locals)) return signedOutResponse();
	return Response.json(await listMedia(siteRoot, cms_config_default));
};
var POST = async ({ request, locals }) => {
	if (!isSignedIn(locals)) return signedOutResponse();
	const file = (await request.formData()).get("file");
	if (!(file instanceof File)) return new Response(null, { status: 400 });
	return Response.json({ path: await saveMedia(siteRoot, cms_config_default, file) });
};
var DELETE = async ({ url, locals }) => {
	if (!isSignedIn(locals)) return signedOutResponse();
	await deleteMedia(siteRoot, cms_config_default, url.searchParams.get("name") ?? "");
	return new Response(null, { status: 204 });
};
// \0virtual:astro:page:../seamas/src/routes/api/media@_@ts
var page = () => media_exports;
export { page };
