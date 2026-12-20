import { n as __exportAll } from "./rolldown-runtime_D-DrNG78.mjs";
import { a as listRecentEntries, f as siteRoot, p as cms_config_default } from "./localFiles_Col-EDss.mjs";
import { i as config, n as isSignedIn, r as signedOutResponse } from "./auth_EwsNKxON.mjs";
// ../seamas/src/routes/api/recent.ts
var recent_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var GET = async ({ locals }) => {
	if (!isSignedIn(locals)) return signedOutResponse();
	return Response.json(await listRecentEntries(siteRoot, cms_config_default, config.recentEntryCount));
};
// \0virtual:astro:page:../seamas/src/routes/api/recent@_@ts
var page = () => recent_exports;
export { page };
