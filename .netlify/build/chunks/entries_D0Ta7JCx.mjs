import { n as __exportAll } from "./rolldown-runtime_D-DrNG78.mjs";
import { f as siteRoot, r as listEntries } from "./localFiles_Col-EDss.mjs";
import { n as isSignedIn, r as signedOutResponse } from "./auth_EwsNKxON.mjs";
import { t as collectionFromKey } from "./collectionFromKey_CYFDbcts.mjs";
// ../seamas/src/routes/api/entries.ts
var entries_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var GET = async ({ url, locals }) => {
	if (!isSignedIn(locals)) return signedOutResponse();
	const key = url.searchParams.get("collection");
	return Response.json(await listEntries(siteRoot, key ?? "", collectionFromKey(key)));
};
// \0virtual:astro:page:../seamas/src/routes/api/entries@_@ts
var page = () => entries_exports;
export { page };
