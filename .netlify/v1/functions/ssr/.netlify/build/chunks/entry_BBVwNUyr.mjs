import { n as __exportAll } from "./rolldown-runtime_D-DrNG78.mjs";
import { c as renameEntry, d as fieldsFromSchema, f as siteRoot, p as cms_config_default, s as readEntry, t as deleteEntry, u as writeEntry } from "./localFiles_Col-EDss.mjs";
import { n as isSignedIn, r as signedOutResponse } from "./auth_EwsNKxON.mjs";
import { t as strings } from "./strings_BU-t2VZ7.mjs";
import { t as collectionFromKey } from "./collectionFromKey_CYFDbcts.mjs";
// ../seamas/src/validation.ts
var isFilled = (value) => typeof value === "string" && value.trim() !== "";
var missingAltPaths = (fields, values, pathPrefix) => fields.flatMap((field) => {
	if (field.altKey && isFilled(values[field.key]) && !isFilled(values[field.altKey])) return [`${pathPrefix}${field.altKey}`];
	if (!field.itemFields || !Array.isArray(values[field.key])) return [];
	const itemFields = field.itemFields;
	return values[field.key].flatMap((itemValues, index) => missingAltPaths(itemFields, itemValues, `${pathPrefix}${field.key}.${index}.`));
});
var entryErrors = (schema, values) => {
	const errors = {};
	for (const issue of schema.safeParse(values).error?.issues ?? []) errors[issue.path.join(".")] ??= issue.message;
	for (const path of missingAltPaths(fieldsFromSchema(schema), values, "")) errors[path] = strings.altRequired;
	return errors;
};
// ../seamas/src/routes/api/entry.ts
var entry_exports = /* @__PURE__ */ __exportAll({
	DELETE: () => DELETE,
	GET: () => GET,
	PATCH: () => PATCH,
	POST: () => POST
});
var GET = async ({ url, locals }) => {
	if (!isSignedIn(locals)) return signedOutResponse();
	const collection = collectionFromKey(url.searchParams.get("collection"));
	return Response.json(await readEntry(siteRoot, collection, url.searchParams.get("id") ?? void 0));
};
var POST = async ({ request, locals }) => {
	if (!isSignedIn(locals)) return signedOutResponse();
	const { collection: key, id, values, body } = await request.json();
	const collection = collectionFromKey(key);
	if (collection.kind === "list" && !id && !collection.create) return new Response(null, { status: 405 });
	const errors = entryErrors(collection.schema, values);
	if (Object.keys(errors).length) return Response.json({ errors }, { status: 422 });
	return Response.json({ id: await writeEntry(siteRoot, collection, {
		values,
		body
	}, id) });
};
var PATCH = async ({ request, locals }) => {
	if (!isSignedIn(locals)) return signedOutResponse();
	const { collection: key, id, newId } = await request.json();
	const isRenamed = await renameEntry(siteRoot, cms_config_default, key, id, newId);
	return new Response(null, { status: isRenamed ? 204 : 409 });
};
var DELETE = async ({ url, locals }) => {
	if (!isSignedIn(locals)) return signedOutResponse();
	const collection = collectionFromKey(url.searchParams.get("collection"));
	if (collection.kind !== "list" || !collection.delete) return new Response(null, { status: 405 });
	await deleteEntry(siteRoot, collection, url.searchParams.get("id") ?? "");
	return new Response(null, { status: 204 });
};
// \0virtual:astro:page:../seamas/src/routes/api/entry@_@ts
var page = () => entry_exports;
export { page };
