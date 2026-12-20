import { n as __exportAll } from "./rolldown-runtime_D-DrNG78.mjs";
import { f as siteRoot, o as listReferencingSummaries, p as cms_config_default } from "./localFiles_Col-EDss.mjs";
import { n as isSignedIn, r as signedOutResponse } from "./auth_EwsNKxON.mjs";
// ../seamas/src/routes/api/references.ts
var references_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var GET = async ({ url, locals }) => {
	if (!isSignedIn(locals)) return signedOutResponse();
	return Response.json(await listReferencingSummaries(siteRoot, cms_config_default, url.searchParams.get("collection") ?? "", url.searchParams.get("id") ?? ""));
};
// \0virtual:astro:page:../seamas/src/routes/api/references@_@ts
var page = () => references_exports;
export { page };
