// ../seamas/src/config.ts
var config = {
	adminPath: "/admin",
	apiPaths: {
		entries: "/admin/api/entries",
		entry: "/admin/api/entry",
		preview: "/admin/api/preview",
		media: "/admin/api/media",
		recent: "/admin/api/recent",
		references: "/admin/api/references"
	},
	configFile: "cms.config.ts",
	publishedKey: "published",
	virtualConfigId: "virtual:seamas/config",
	virtualPreviewsId: "virtual:seamas/previews",
	recentEntryCount: 5,
	previewDelayMs: 300
};
// ../seamas/src/auth.ts
var isSignedIn = (locals) => locals.auth().isAuthenticated;
var isAdminPath = (pathname) => pathname === config.adminPath || pathname.startsWith(`${config.adminPath}/`);
var signedOutResponse = () => new Response(null, { status: 401 });
export { config as i, isSignedIn as n, signedOutResponse as r, isAdminPath as t };
