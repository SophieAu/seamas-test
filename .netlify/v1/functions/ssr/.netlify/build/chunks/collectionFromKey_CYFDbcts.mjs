import { p as cms_config_default } from "./localFiles_Col-EDss.mjs";
// ../seamas/src/routes/api/collectionFromKey.ts
var collectionFromKey = (key) => {
	const collection = key ? cms_config_default.collections[key] : void 0;
	if (!collection) throw new Error(`There is no collection "${key}".`);
	return collection;
};
export { collectionFromKey as t };
