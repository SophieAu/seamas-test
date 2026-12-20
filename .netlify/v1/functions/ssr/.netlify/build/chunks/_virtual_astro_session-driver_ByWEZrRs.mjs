import "process";
import Bt from "node:http";
import zs from "node:https";
import { c as ye, n as Mn, t as Mi } from "./node_C0Ynoc9f.mjs";
import { t as destr } from "./dist_B0QfBl0X.mjs";
// node_modules/.pnpm/unstorage@1.17.6_@netlify+blobs@11.1.15_supports-color@7.2.0_/node_modules/unstorage/drivers/utils/index.mjs
function defineDriver(factory) {
	return factory;
}
function assertURLPathKey(driver, key) {
	const invalid = (reason) => createError(driver, `Invalid key: ${JSON.stringify(key)}. ${reason}`);
	if (!key) throw invalid("Empty keys are not allowed");
	if (/[?#]/.test(key)) throw invalid(`"?" and "#" are not allowed`);
	if (/[\u0000-\u001F]|^ | $/.test(key)) throw invalid("Control characters and leading/trailing spaces are not allowed");
	if (key.split(/[/\\]|%2f|%5c/i).some((segment) => {
		segment = segment.replace(/%2e/gi, ".");
		return segment === "." || segment === "..";
	})) throw invalid(`"." and ".." segments are not allowed`);
	return key;
}
function createError(driver, message, opts) {
	const err = new Error(`[unstorage] [${driver}] ${message}`, opts);
	if (Error.captureStackTrace) Error.captureStackTrace(err, createError);
	return err;
}
function createRequiredError(driver, name) {
	if (Array.isArray(name)) return createError(driver, `Missing some of the required options ${name.map((n) => "`" + n + "`").join(", ")}`);
	return createError(driver, `Missing required option \`${name}\`.`);
}
// node_modules/.pnpm/@netlify+runtime-utils@3.2.1/node_modules/@netlify/runtime-utils/dist/main.js
var getString = (input) => typeof input === "string" ? input : JSON.stringify(input);
var base64Decode = globalThis.Buffer ? (input) => Buffer.from(input, "base64").toString() : (input) => atob(input);
var base64Encode = globalThis.Buffer ? (input) => Buffer.from(getString(input)).toString("base64") : (input) => btoa(getString(input));
var getEnvironment = () => {
	const { Deno, Netlify, process } = globalThis;
	return Netlify?.env ?? Deno?.env ?? {
		delete: (key) => delete process?.env[key],
		get: (key) => process?.env[key],
		has: (key) => Boolean(process?.env[key]),
		set: (key, value) => {
			if (process?.env) process.env[key] = value;
		},
		toObject: () => process?.env ?? {}
	};
};
// node_modules/.pnpm/@netlify+otel@7.0.11_supports-color@7.2.0/node_modules/@netlify/otel/dist/main.js
var GET_TRACER = "__netlify__getTracer";
var getTracer = (name, version) => {
	return globalThis[GET_TRACER]?.(name, version);
};
function withActiveSpan(tracer, name, optionsOrFn, contextOrFn, fn) {
	const func = typeof contextOrFn === "function" ? contextOrFn : typeof optionsOrFn === "function" ? optionsOrFn : fn;
	if (!func) throw new Error("function to execute with active span is missing");
	if (!tracer) return func();
	return tracer.withActiveSpan(name, optionsOrFn, contextOrFn, func);
}
// node_modules/.pnpm/@netlify+blobs@11.1.15_supports-color@7.2.0/node_modules/@netlify/blobs/dist/chunk-SQCJ2S3G.js
var getEnvironmentContext = () => {
	const context = globalThis.netlifyBlobsContext || getEnvironment().get("NETLIFY_BLOBS_CONTEXT");
	if (typeof context !== "string" || !context) return {};
	const data = base64Decode(context);
	try {
		return JSON.parse(data);
	} catch {}
	return {};
};
var MissingBlobsEnvironmentError = class extends Error {
	constructor(requiredProperties) {
		super(`The environment has not been configured to use Netlify Blobs. To use it manually, supply the following properties when creating a store: ${requiredProperties.join(", ")}`);
		this.name = "MissingBlobsEnvironmentError";
	}
};
var BASE64_PREFIX = "b64;";
var METADATA_HEADER_INTERNAL = "x-amz-meta-user";
var METADATA_HEADER_EXTERNAL = "netlify-blobs-metadata";
var METADATA_MAX_SIZE = 2048;
var encodeMetadata = (metadata) => {
	if (!metadata) return null;
	const payload = `b64;${base64Encode(JSON.stringify(metadata))}`;
	if (METADATA_HEADER_EXTERNAL.length + payload.length > METADATA_MAX_SIZE) throw new Error("Metadata object exceeds the maximum size");
	return payload;
};
var decodeMetadata = (header) => {
	if (!header?.startsWith(BASE64_PREFIX)) return {};
	const decodedData = base64Decode(header.slice(BASE64_PREFIX.length));
	return JSON.parse(decodedData);
};
var getMetadataFromResponse = (response) => {
	if (!response.headers) return {};
	const value = response.headers.get(METADATA_HEADER_EXTERNAL) || response.headers.get("x-amz-meta-user");
	try {
		return decodeMetadata(value);
	} catch {
		throw new Error("An internal error occurred while trying to retrieve the metadata for an entry. Please try updating to the latest version of the Netlify Blobs client.");
	}
};
var NF_ERROR = "x-nf-error";
var NF_REQUEST_ID = "x-nf-request-id";
var DEPLOY_STORE_PREFIX = "deploy:";
var SITE_STORE_PREFIX = "site:";
var isDeniedWrite = (res, { method, storeName }) => (res.status === 401 || res.status === 403) && (method === "put" || method === "delete") && storeName !== void 0 && !storeName.startsWith("deploy:");
var blobsErrorMessage = (res, context, responseBody) => {
	let details = res.headers.get(NF_ERROR) || `${res.status} status code`;
	if (res.headers.has(NF_REQUEST_ID)) details += `, ID: ${res.headers.get(NF_REQUEST_ID)}`;
	if (isDeniedWrite(res, context)) {
		const summary = `Netlify Blobs could not write to store '${context.storeName?.startsWith("site:") ? context.storeName.slice(SITE_STORE_PREFIX.length) : context.storeName}' (${details}).`;
		if (context.edgeAccess) return summary;
		return `${summary} Builds and build plugins can only write to deploy-specific stores: use 'getDeployStore' instead of 'getStore', or pass a 'token' with write access to the store. If this code is not running in a build, check that the token and site ID are valid. See https://docs.netlify.com/build/data-and-storage/netlify-blobs/#deploy-specific-stores`;
	}
	let message = `Netlify Blobs has generated an internal error (${details})`;
	if (!res.headers.get(NF_ERROR) && responseBody) message += `: ${responseBody}`;
	return message;
};
var BlobsInternalError = class extends Error {
	constructor(res, context = {}, responseBody) {
		super(blobsErrorMessage(res, context, responseBody));
		this.name = "BlobsInternalError";
		this.status = res.status;
		this.responseBody = responseBody;
	}
};
var createBlobsInternalError = async (res, context = {}) => {
	return new BlobsInternalError(res, context, await res.clone().text().catch(() => void 0));
};
var discardBody = async (res) => {
	await res.body?.cancel().catch(() => {});
};
var collectIterator = async (iterator) => {
	const result = [];
	for await (const item of iterator) result.push(item);
	return result;
};
function withSpan(span, name, fn) {
	if (span) return fn(span);
	return withActiveSpan(getTracer(), name, (span2) => {
		return fn(span2);
	});
}
var BlobsConsistencyError = class extends Error {
	constructor() {
		super(`Netlify Blobs has failed to perform a read using strong consistency because the environment has not been configured with a 'uncachedEdgeURL' property`);
		this.name = "BlobsConsistencyError";
	}
};
var REGION_AUTO = "auto";
var regions = {
	"us-east-1": true,
	"us-east-2": true,
	"eu-central-1": true,
	"ap-southeast-1": true,
	"ap-southeast-2": true
};
var isValidRegion = (input) => Object.keys(regions).includes(input);
var InvalidBlobsRegionError = class extends Error {
	constructor(region) {
		super(`${region} is not a supported Netlify Blobs region. Supported values are: ${Object.keys(regions).join(", ")}.`);
		this.name = "InvalidBlobsRegionError";
	}
};
var DEFAULT_RETRY_DELAY = getEnvironment().get("NODE_ENV") === "test" ? 1 : 5e3;
var MIN_RETRY_DELAY = 1e3;
var MAX_RETRY = 5;
var RATE_LIMIT_HEADER = "X-RateLimit-Reset";
var fetchAndRetry = async (fetch, url, options, attemptsLeft = MAX_RETRY, getRetryUrl) => {
	try {
		const res = await fetch(url, options);
		const isRetryable = res.status === 429 || res.status >= 500 || getRetryUrl !== void 0 && res.status === 403;
		if (attemptsLeft > 0 && isRetryable) {
			await discardBody(res);
			await sleep(getDelay(res.headers.get(RATE_LIMIT_HEADER)));
			return fetchAndRetry(fetch, getRetryUrl ? await getRetryUrl() : url, options, attemptsLeft - 1, getRetryUrl);
		}
		return res;
	} catch (error) {
		if (attemptsLeft === 0) throw error;
		await sleep(getDelay());
		return fetchAndRetry(fetch, getRetryUrl ? await getRetryUrl() : url, options, attemptsLeft - 1, getRetryUrl);
	}
};
var getDelay = (rateLimitReset) => {
	if (!rateLimitReset) return DEFAULT_RETRY_DELAY;
	return Math.max(Number(rateLimitReset) * 1e3 - Date.now(), MIN_RETRY_DELAY);
};
var sleep = (ms) => new Promise((resolve) => {
	setTimeout(resolve, ms);
});
var SIGNED_URL_ACCEPT_HEADER = "application/json;type=signed-url";
var Client = class {
	/**
	* Whether requests reach Blobs through the edge rather than the API. Only
	* runtime environments are given an edge URL.
	*/
	get edgeAccess() {
		return this.edgeURL !== void 0;
	}
	constructor({ apiURL, consistency, edgeURL, fetch, region, siteID, token, uncachedEdgeURL }) {
		this.apiURL = apiURL;
		this.consistency = consistency ?? "eventual";
		this.edgeURL = edgeURL;
		this.fetch = fetch ?? globalThis.fetch;
		this.region = region;
		this.siteID = siteID;
		this.token = token;
		this.uncachedEdgeURL = uncachedEdgeURL;
		if (!this.fetch) throw new Error("Netlify Blobs could not find a `fetch` client in the global scope. You can either update your runtime to a version that includes `fetch` (like Node.js 18.0.0 or above), or you can supply your own implementation using the `fetch` property.");
	}
	async getFinalRequest({ consistency: opConsistency, key, metadata, method, parameters = {}, storeName }) {
		const encodedMetadata = encodeMetadata(metadata);
		const consistency = opConsistency ?? this.consistency;
		let urlPath = `/${this.siteID}`;
		if (storeName) urlPath += `/${storeName}`;
		if (key) urlPath += `/${key}`;
		if (this.edgeURL) {
			if (consistency === "strong" && !this.uncachedEdgeURL) throw new BlobsConsistencyError();
			const headers = { authorization: `Bearer ${this.token}` };
			if (encodedMetadata) headers[METADATA_HEADER_INTERNAL] = encodedMetadata;
			if (this.region) urlPath = `/region:${this.region}${urlPath}`;
			const url2 = new URL(urlPath, consistency === "strong" ? this.uncachedEdgeURL : this.edgeURL);
			for (const key2 in parameters) url2.searchParams.set(key2, parameters[key2]);
			return {
				headers,
				url: url2.toString()
			};
		}
		const apiHeaders = { authorization: `Bearer ${this.token}` };
		const url = new URL(`/api/v1/blobs${urlPath}`, this.apiURL ?? "https://api.netlify.com");
		for (const key2 in parameters) url.searchParams.set(key2, parameters[key2]);
		if (this.region) url.searchParams.set("region", this.region);
		if (storeName === void 0 || key === void 0) return {
			headers: apiHeaders,
			url: url.toString()
		};
		if (encodedMetadata) apiHeaders[METADATA_HEADER_EXTERNAL] = encodedMetadata;
		if (method === "head" || method === "delete") return {
			headers: apiHeaders,
			url: url.toString()
		};
		const res = await this.fetch(url.toString(), {
			headers: {
				...apiHeaders,
				accept: SIGNED_URL_ACCEPT_HEADER
			},
			method
		});
		if (res.status !== 200) throw await createBlobsInternalError(res, {
			edgeAccess: this.edgeAccess,
			method,
			storeName
		});
		const { url: signedURL } = await res.json();
		return {
			headers: encodedMetadata ? { [METADATA_HEADER_INTERNAL]: encodedMetadata } : void 0,
			url: signedURL
		};
	}
	async makeRequest({ body, conditions = {}, consistency, headers: extraHeaders, key, metadata, method, parameters, storeName }) {
		const { headers: baseHeaders = {}, url } = await this.getFinalRequest({
			consistency,
			key,
			metadata,
			method,
			parameters,
			storeName
		});
		const headers = {
			...baseHeaders,
			...extraHeaders
		};
		if (method === "put") headers["cache-control"] = "max-age=0, stale-while-revalidate=60";
		if ("onlyIfMatch" in conditions && conditions.onlyIfMatch) headers["if-match"] = conditions.onlyIfMatch;
		else if ("onlyIfNew" in conditions && conditions.onlyIfNew) headers["if-none-match"] = "*";
		const options = {
			body,
			headers,
			method
		};
		if (body instanceof ReadableStream) options.duplex = "half";
		const usesSignedUrl = !this.edgeURL && key !== void 0 && storeName !== void 0 && method !== "head" && method !== "delete";
		let getRetryUrl;
		if (usesSignedUrl) getRetryUrl = async () => {
			return (await this.getFinalRequest({
				consistency,
				key,
				metadata,
				method,
				parameters,
				storeName
			})).url;
		};
		return fetchAndRetry(this.fetch, url, options, void 0, getRetryUrl);
	}
};
var getClientOptions = (options, contextOverride) => {
	const context = contextOverride ?? getEnvironmentContext();
	const siteID = context.siteID ?? options.siteID;
	const token = context.token ?? options.token;
	if (!siteID || !token) throw new MissingBlobsEnvironmentError(["siteID", "token"]);
	if (options.region !== void 0 && !isValidRegion(options.region)) throw new InvalidBlobsRegionError(options.region);
	return {
		apiURL: context.apiURL ?? options.apiURL,
		consistency: options.consistency,
		edgeURL: context.edgeURL ?? options.edgeURL,
		fetch: options.fetch,
		region: options.region,
		siteID,
		token,
		uncachedEdgeURL: context.uncachedEdgeURL ?? options.uncachedEdgeURL
	};
};
// node_modules/.pnpm/@netlify+blobs@11.1.15_supports-color@7.2.0/node_modules/@netlify/blobs/dist/main.js
var LEGACY_STORE_INTERNAL_PREFIX = "netlify-internal/legacy-namespace/";
var STATUS_OK = 200;
var STATUS_PRE_CONDITION_FAILED = 412;
var STATUS_CONFLICT = 409;
var Store = class _Store {
	constructor(options) {
		this.client = options.client;
		if ("deployID" in options) {
			_Store.validateDeployID(options.deployID);
			let name = DEPLOY_STORE_PREFIX + options.deployID;
			if (options.name) name += `:${options.name}`;
			this.name = name;
		} else if (options.name.startsWith(LEGACY_STORE_INTERNAL_PREFIX)) {
			const storeName = options.name.slice(LEGACY_STORE_INTERNAL_PREFIX.length);
			_Store.validateStoreName(storeName);
			this.name = storeName;
		} else {
			_Store.validateStoreName(options.name);
			this.name = SITE_STORE_PREFIX + options.name;
		}
	}
	async delete(key) {
		const res = await this.client.makeRequest({
			key,
			method: "delete",
			storeName: this.name
		});
		await discardBody(res);
		if (![
			200,
			204,
			404
		].includes(res.status)) throw new BlobsInternalError(res, {
			edgeAccess: this.client.edgeAccess,
			method: "delete",
			storeName: this.name
		});
	}
	async deleteAll() {
		let totalDeletedBlobs = 0;
		let hasMore = true;
		while (hasMore) {
			const res = await this.client.makeRequest({
				method: "delete",
				storeName: this.name
			});
			if (res.status !== 200) {
				await discardBody(res);
				throw new BlobsInternalError(res, {
					edgeAccess: this.client.edgeAccess,
					method: "delete",
					storeName: this.name
				});
			}
			const data = await res.json();
			if (typeof data.blobs_deleted !== "number") throw new BlobsInternalError(res);
			totalDeletedBlobs += data.blobs_deleted;
			hasMore = typeof data.has_more === "boolean" && data.has_more;
		}
		return { deletedBlobs: totalDeletedBlobs };
	}
	async get(key, options) {
		return withSpan(options?.span, "blobs.get", async (span) => {
			const { consistency, type } = options ?? {};
			span?.setAttributes({
				"blobs.store": this.name,
				"blobs.key": key,
				"blobs.type": type,
				"blobs.method": "GET",
				"blobs.consistency": consistency
			});
			const res = await this.client.makeRequest({
				consistency,
				key,
				method: "get",
				storeName: this.name
			});
			span?.setAttributes({
				"blobs.response.body.size": res.headers.get("content-length") ?? void 0,
				"blobs.response.status": res.status
			});
			if (res.status === 404) {
				await discardBody(res);
				return null;
			}
			if (res.status !== 200) {
				await discardBody(res);
				throw new BlobsInternalError(res);
			}
			if (type === void 0 || type === "text") return res.text();
			if (type === "arrayBuffer") return res.arrayBuffer();
			if (type === "blob") return res.blob();
			if (type === "json") return res.json();
			if (type === "stream") return res.body;
			await discardBody(res);
			throw new BlobsInternalError(res);
		});
	}
	async getMetadata(key, options = {}) {
		return withSpan(options?.span, "blobs.getMetadata", async (span) => {
			span?.setAttributes({
				"blobs.store": this.name,
				"blobs.key": key,
				"blobs.method": "HEAD",
				"blobs.consistency": options.consistency
			});
			const res = await this.client.makeRequest({
				consistency: options.consistency,
				key,
				method: "head",
				storeName: this.name
			});
			span?.setAttributes({ "blobs.response.status": res.status });
			if (res.status === 404) return null;
			if (res.status !== 200 && res.status !== 304) throw new BlobsInternalError(res);
			return {
				etag: res?.headers.get("etag") ?? void 0,
				metadata: getMetadataFromResponse(res)
			};
		});
	}
	async getWithMetadata(key, options) {
		return withSpan(options?.span, "blobs.getWithMetadata", async (span) => {
			const { consistency, etag: requestETag, type } = options ?? {};
			const headers = requestETag ? { "if-none-match": requestETag } : void 0;
			span?.setAttributes({
				"blobs.store": this.name,
				"blobs.key": key,
				"blobs.method": "GET",
				"blobs.consistency": options?.consistency,
				"blobs.type": type,
				"blobs.request.etag": requestETag
			});
			const res = await this.client.makeRequest({
				consistency,
				headers,
				key,
				method: "get",
				storeName: this.name
			});
			const responseETag = res?.headers.get("etag") ?? void 0;
			span?.setAttributes({
				"blobs.response.body.size": res.headers.get("content-length") ?? void 0,
				"blobs.response.etag": responseETag,
				"blobs.response.status": res.status
			});
			if (res.status === 404) {
				await discardBody(res);
				return null;
			}
			if (res.status !== 200 && res.status !== 304) {
				await discardBody(res);
				throw new BlobsInternalError(res);
			}
			const result = {
				etag: responseETag,
				metadata: getMetadataFromResponse(res)
			};
			if (res.status === 304 && requestETag) return {
				data: null,
				...result
			};
			if (type === void 0 || type === "text") return {
				data: await res.text(),
				...result
			};
			if (type === "arrayBuffer") return {
				data: await res.arrayBuffer(),
				...result
			};
			if (type === "blob") return {
				data: await res.blob(),
				...result
			};
			if (type === "json") return {
				data: await res.json(),
				...result
			};
			if (type === "stream") return {
				data: res.body,
				...result
			};
			await discardBody(res);
			throw new Error(`Invalid 'type' property: ${type}. Expected: arrayBuffer, blob, json, stream, or text.`);
		});
	}
	list(options = {}) {
		return withSpan(options.span, "blobs.list", (span) => {
			span?.setAttributes({
				"blobs.store": this.name,
				"blobs.method": "GET",
				"blobs.list.paginate": options.paginate ?? false
			});
			const iterator = this.getListIterator(options);
			if (options.paginate) return iterator;
			return collectIterator(iterator).then((items) => items.reduce((acc, item) => ({
				blobs: [...acc.blobs, ...item.blobs],
				directories: [...acc.directories, ...item.directories]
			}), {
				blobs: [],
				directories: []
			}));
		});
	}
	async set(key, data, options = {}) {
		return withSpan(options.span, "blobs.set", async (span) => {
			span?.setAttributes({
				"blobs.store": this.name,
				"blobs.key": key,
				"blobs.method": "PUT",
				"blobs.data.size": typeof data == "string" ? data.length : data instanceof Blob ? data.size : data.byteLength,
				"blobs.data.type": typeof data == "string" ? "string" : data instanceof Blob ? "blob" : "arrayBuffer",
				"blobs.atomic": Boolean(options.onlyIfMatch ?? options.onlyIfNew)
			});
			_Store.validateKey(key);
			const conditions = _Store.getConditions(options);
			const res = await this.client.makeRequest({
				conditions,
				body: data,
				key,
				metadata: options.metadata,
				method: "put",
				storeName: this.name
			});
			const etag = res.headers.get("etag") ?? "";
			span?.setAttributes({
				"blobs.response.etag": etag,
				"blobs.response.status": res.status
			});
			if (conditions) {
				if (res.status === STATUS_PRE_CONDITION_FAILED || res.status === STATUS_CONFLICT) {
					await discardBody(res);
					return { modified: false };
				}
				if (res.ok) {
					await discardBody(res);
					return {
						etag,
						modified: true
					};
				}
				throw await createBlobsInternalError(res, {
					edgeAccess: this.client.edgeAccess,
					method: "put",
					storeName: this.name
				});
			}
			if (res.status === STATUS_OK) {
				await discardBody(res);
				return {
					etag,
					modified: true
				};
			}
			throw await createBlobsInternalError(res, {
				edgeAccess: this.client.edgeAccess,
				method: "put",
				storeName: this.name
			});
		});
	}
	async setJSON(key, data, options = {}) {
		return withSpan(options.span, "blobs.setJSON", async (span) => {
			span?.setAttributes({
				"blobs.store": this.name,
				"blobs.key": key,
				"blobs.method": "PUT",
				"blobs.data.type": "json",
				"blobs.atomic": Boolean(options.onlyIfMatch ?? options.onlyIfNew)
			});
			_Store.validateKey(key);
			const conditions = _Store.getConditions(options);
			const payload = JSON.stringify(data);
			const res = await this.client.makeRequest({
				conditions,
				body: payload,
				headers: { "content-type": "application/json" },
				key,
				metadata: options.metadata,
				method: "put",
				storeName: this.name
			});
			const etag = res.headers.get("etag") ?? "";
			span?.setAttributes({
				"blobs.response.etag": etag,
				"blobs.response.status": res.status
			});
			if (conditions) {
				if (res.status === STATUS_PRE_CONDITION_FAILED || res.status === STATUS_CONFLICT) {
					await discardBody(res);
					return { modified: false };
				}
				if (res.ok) {
					await discardBody(res);
					return {
						etag,
						modified: true
					};
				}
				throw await createBlobsInternalError(res, {
					edgeAccess: this.client.edgeAccess,
					method: "put",
					storeName: this.name
				});
			}
			if (res.status === STATUS_OK) {
				await discardBody(res);
				return {
					etag,
					modified: true
				};
			}
			throw await createBlobsInternalError(res, {
				edgeAccess: this.client.edgeAccess,
				method: "put",
				storeName: this.name
			});
		});
	}
	static formatListResultBlob(result) {
		if (!result.key) return null;
		return {
			etag: result.etag,
			key: result.key
		};
	}
	static getConditions(options) {
		if ("onlyIfMatch" in options && "onlyIfNew" in options) throw new Error(`The 'onlyIfMatch' and 'onlyIfNew' options are mutually exclusive. Using 'onlyIfMatch' will make the write succeed only if there is an entry for the key with the given content, while 'onlyIfNew' will make the write succeed only if there is no entry for the key.`);
		if ("onlyIfMatch" in options && options.onlyIfMatch) {
			if (typeof options.onlyIfMatch !== "string") throw new Error(`The 'onlyIfMatch' property expects a string representing an ETag.`);
			return { onlyIfMatch: options.onlyIfMatch };
		}
		if ("onlyIfNew" in options && options.onlyIfNew) {
			if (typeof options.onlyIfNew !== "boolean") throw new Error(`The 'onlyIfNew' property expects a boolean indicating whether the write should fail if an entry for the key already exists.`);
			return { onlyIfNew: true };
		}
	}
	static validateKey(key) {
		if (key === "") throw new Error("Blob key must not be empty.");
		if (key.startsWith("/") || key.startsWith("%2F")) throw new Error("Blob key must not start with forward slash (/).");
		if (new TextEncoder().encode(key).length > 600) throw new Error("Blob key must be a sequence of Unicode characters whose UTF-8 encoding is at most 600 bytes long.");
	}
	static validateDeployID(deployID) {
		if (!/^\w{1,24}$/.test(deployID)) throw new Error(`'${deployID}' is not a valid Netlify deploy ID.`);
	}
	static validateStoreName(name) {
		if (name.includes("/") || name.includes("%2F")) throw new Error("Store name must not contain forward slashes (/).");
		if (new TextEncoder().encode(name).length > 64) throw new Error("Store name must be a sequence of Unicode characters whose UTF-8 encoding is at most 64 bytes long.");
	}
	getListIterator(options) {
		const { client, name: storeName } = this;
		const parameters = {};
		if (options?.prefix) parameters.prefix = options.prefix;
		if (options?.directories) parameters.directories = "true";
		return { [Symbol.asyncIterator]() {
			let currentCursor = null;
			let done = false;
			return { async next() {
				return withSpan(options?.span, "blobs.list.next", async (span) => {
					span?.setAttributes({
						"blobs.store": storeName,
						"blobs.method": "GET",
						"blobs.list.paginate": options?.paginate ?? false,
						"blobs.list.done": done,
						"blobs.list.cursor": currentCursor ?? void 0
					});
					if (done) return {
						done: true,
						value: void 0
					};
					const nextParameters = { ...parameters };
					if (currentCursor !== null) nextParameters.cursor = currentCursor;
					const res = await client.makeRequest({
						method: "get",
						parameters: nextParameters,
						storeName
					});
					span?.setAttributes({ "blobs.response.status": res.status });
					let blobs = [];
					let directories = [];
					if (![
						200,
						204,
						404
					].includes(res.status)) {
						await discardBody(res);
						throw new BlobsInternalError(res);
					}
					if (res.status === 404) {
						await discardBody(res);
						done = true;
					} else {
						const page = await res.json();
						if (page.next_cursor) currentCursor = page.next_cursor;
						else done = true;
						blobs = (page.blobs ?? []).map(_Store.formatListResultBlob).filter(Boolean);
						directories = page.directories ?? [];
					}
					return {
						done: false,
						value: {
							blobs,
							directories
						}
					};
				});
			} };
		} };
	}
};
var getDeployStoreRegion = (clientOptions, context) => {
	if (clientOptions.region) return clientOptions.region;
	if (clientOptions.edgeURL || clientOptions.uncachedEdgeURL) {
		if (!context.primaryRegion) throw new Error("When accessing a deploy store, the Netlify Blobs client needs to be configured with a region, and one was not found in the environment. To manually set the region, set the `region` property in the store options. If you are using the Netlify CLI, you may have an outdated version; run `npm install -g netlify-cli@latest` to update and try again.");
		return context.primaryRegion;
	}
	return REGION_AUTO;
};
var getDeployStore = (input = {}, options) => {
	const context = getEnvironmentContext();
	const mergedOptions = typeof input === "string" ? {
		...options,
		name: input
	} : input;
	const deployID = mergedOptions.deployID ?? context.deployID;
	if (!deployID) throw new MissingBlobsEnvironmentError(["deployID"]);
	const clientOptions = getClientOptions(mergedOptions, context);
	clientOptions.region = getDeployStoreRegion(clientOptions, context);
	return new Store({
		client: new Client(clientOptions),
		deployID,
		name: mergedOptions.name
	});
};
var getStore = (input, options) => {
	if (typeof input === "string") {
		const contextOverride = options?.siteID && options?.token ? {
			siteID: options?.siteID,
			token: options?.token
		} : void 0;
		return new Store({
			client: new Client(getClientOptions(options ?? {}, contextOverride)),
			name: input
		});
	}
	if (typeof input?.name === "string") {
		const { name } = input;
		const clientOptions = getClientOptions(input, input?.siteID && input?.token ? {
			siteID: input?.siteID,
			token: input?.token
		} : void 0);
		if (!name) throw new MissingBlobsEnvironmentError(["name"]);
		return new Store({
			client: new Client(clientOptions),
			name
		});
	}
	if (typeof input?.deployID === "string") {
		const context = getEnvironmentContext();
		const clientOptions = getClientOptions(input, context);
		const { deployID } = input;
		if (!deployID) throw new MissingBlobsEnvironmentError(["deployID"]);
		clientOptions.region = getDeployStoreRegion(clientOptions, context);
		return new Store({
			client: new Client(clientOptions),
			deployID
		});
	}
	throw new Error("The `getStore` method requires the name of the store as a string or as the `name` property of an options object");
};
// node_modules/.pnpm/node-fetch-native@1.6.7/node_modules/node-fetch-native/dist/index.mjs
var o = !!globalThis.process?.env?.FORCE_NODE_FETCH;
var r = !o && globalThis.fetch || Mi;
!o && globalThis.Blob;
!o && globalThis.File;
!o && globalThis.FormData;
var n = !o && globalThis.Headers || ye;
!o && globalThis.Request;
!o && globalThis.Response;
var T = !o && globalThis.AbortController || Mn;
// node_modules/.pnpm/ufo@1.6.4/node_modules/ufo/dist/index.mjs
var HASH_RE = /#/g;
var AMPERSAND_RE = /&/g;
var SLASH_RE = /\//g;
var EQUAL_RE = /=/g;
var PLUS_RE = /\+/g;
var ENC_CARET_RE = /%5e/gi;
var ENC_BACKTICK_RE = /%60/gi;
var ENC_PIPE_RE = /%7c/gi;
var ENC_SPACE_RE = /%20/gi;
function encode(text) {
	return encodeURI("" + text).replace(ENC_PIPE_RE, "|");
}
function encodeQueryValue(input) {
	return encode(typeof input === "string" ? input : JSON.stringify(input)).replace(PLUS_RE, "%2B").replace(ENC_SPACE_RE, "+").replace(HASH_RE, "%23").replace(AMPERSAND_RE, "%26").replace(ENC_BACKTICK_RE, "`").replace(ENC_CARET_RE, "^").replace(SLASH_RE, "%2F");
}
function encodeQueryKey(text) {
	return encodeQueryValue(text).replace(EQUAL_RE, "%3D");
}
function decode(text = "") {
	try {
		return decodeURIComponent("" + text);
	} catch {
		return "" + text;
	}
}
function decodeQueryKey(text) {
	return decode(text.replace(PLUS_RE, " "));
}
function decodeQueryValue(text) {
	return decode(text.replace(PLUS_RE, " "));
}
function parseQuery(parametersString = "") {
	const object = /* @__PURE__ */ Object.create(null);
	if (parametersString[0] === "?") parametersString = parametersString.slice(1);
	for (const parameter of parametersString.split("&")) {
		const s = parameter.match(/([^=]+)=?(.*)/) || [];
		if (s.length < 2) continue;
		const key = decodeQueryKey(s[1]);
		if (key === "__proto__" || key === "constructor") continue;
		const value = decodeQueryValue(s[2] || "");
		if (object[key] === void 0) object[key] = value;
		else if (Array.isArray(object[key])) object[key].push(value);
		else object[key] = [object[key], value];
	}
	return object;
}
function encodeQueryItem(key, value) {
	if (typeof value === "number" || typeof value === "boolean") value = String(value);
	if (!value) return encodeQueryKey(key);
	if (Array.isArray(value)) return value.map((_value) => `${encodeQueryKey(key)}=${encodeQueryValue(_value)}`).join("&");
	return `${encodeQueryKey(key)}=${encodeQueryValue(value)}`;
}
function stringifyQuery(query) {
	return Object.keys(query).filter((k) => query[k] !== void 0).map((k) => encodeQueryItem(k, query[k])).filter(Boolean).join("&");
}
var PROTOCOL_STRICT_REGEX = /^[\s\w\0+.-]{2,}:([/\\]{1,2})/;
var PROTOCOL_REGEX = /^[\s\w\0+.-]{2,}:([/\\]{2})?/;
var PROTOCOL_RELATIVE_REGEX = /^([/\\]\s*){2,}[^/\\]/;
var TRAILING_SLASH_RE = /\/$|\/\?|\/#/;
var JOIN_LEADING_SLASH_RE = /^\.?\//;
function hasProtocol(inputString, opts = {}) {
	if (typeof opts === "boolean") opts = { acceptRelative: opts };
	if (opts.strict) return PROTOCOL_STRICT_REGEX.test(inputString);
	return PROTOCOL_REGEX.test(inputString) || (opts.acceptRelative ? PROTOCOL_RELATIVE_REGEX.test(inputString) : false);
}
function hasTrailingSlash(input = "", respectQueryAndFragment) {
	if (!respectQueryAndFragment) return input.endsWith("/");
	return TRAILING_SLASH_RE.test(input);
}
function withoutTrailingSlash(input = "", respectQueryAndFragment) {
	if (!respectQueryAndFragment) return (hasTrailingSlash(input) ? input.slice(0, -1) : input) || "/";
	if (!hasTrailingSlash(input, true)) return input || "/";
	let path = input;
	let fragment = "";
	const fragmentIndex = input.indexOf("#");
	if (fragmentIndex !== -1) {
		path = input.slice(0, fragmentIndex);
		fragment = input.slice(fragmentIndex);
	}
	const [s0, ...s] = path.split("?");
	return ((s0.endsWith("/") ? s0.slice(0, -1) : s0) || "/") + (s.length > 0 ? `?${s.join("?")}` : "") + fragment;
}
function withTrailingSlash(input = "", respectQueryAndFragment) {
	if (!respectQueryAndFragment) return input.endsWith("/") ? input : input + "/";
	if (hasTrailingSlash(input, true)) return input || "/";
	let path = input;
	let fragment = "";
	const fragmentIndex = input.indexOf("#");
	if (fragmentIndex !== -1) {
		path = input.slice(0, fragmentIndex);
		fragment = input.slice(fragmentIndex);
		if (!path) return fragment;
	}
	const [s0, ...s] = path.split("?");
	return s0 + "/" + (s.length > 0 ? `?${s.join("?")}` : "") + fragment;
}
function withBase(input, base) {
	if (isEmptyURL(base) || hasProtocol(input)) return input;
	const _base = withoutTrailingSlash(base);
	if (input.startsWith(_base)) {
		const nextChar = input[_base.length];
		if (!nextChar || nextChar === "/" || nextChar === "?") return input;
	}
	return joinURL(_base, input);
}
function withQuery(input, query) {
	const parsed = parseURL(input);
	parsed.search = stringifyQuery({
		...parseQuery(parsed.search),
		...query
	});
	return stringifyParsedURL(parsed);
}
function isEmptyURL(url) {
	return !url || url === "/";
}
function isNonEmptyURL(url) {
	return url && url !== "/";
}
function joinURL(base, ...input) {
	let url = base || "";
	for (const segment of input.filter((url2) => isNonEmptyURL(url2))) if (url) {
		const _segment = segment.replace(JOIN_LEADING_SLASH_RE, "");
		url = withTrailingSlash(url) + _segment;
	} else url = segment;
	return url;
}
var protocolRelative = Symbol.for("ufo:protocolRelative");
function parseURL(input = "", defaultProto) {
	const _specialProtoMatch = input.match(/^[\s\0]*(blob:|data:|javascript:|vbscript:)(.*)/i);
	if (_specialProtoMatch) {
		const [, _proto, _pathname = ""] = _specialProtoMatch;
		return {
			protocol: _proto.toLowerCase(),
			pathname: _pathname,
			href: _proto + _pathname,
			auth: "",
			host: "",
			search: "",
			hash: ""
		};
	}
	if (!hasProtocol(input, { acceptRelative: true })) return defaultProto ? parseURL(defaultProto + input) : parsePath(input);
	const [, protocol = "", auth, hostAndPath = ""] = input.replace(/\\/g, "/").match(/^[\s\0]*([\w+.-]{2,}:)?\/\/([^/@]+@)?(.*)/) || [];
	let [, host = "", path = ""] = hostAndPath.match(/([^#/?]*)(.*)?/) || [];
	if (protocol === "file:") path = path.replace(/\/(?=[A-Za-z]:)/, "");
	const { pathname, search, hash } = parsePath(path);
	return {
		protocol: protocol.toLowerCase(),
		auth: auth ? auth.slice(0, Math.max(0, auth.length - 1)) : "",
		host,
		pathname,
		search,
		hash,
		[protocolRelative]: !protocol
	};
}
function parsePath(input = "") {
	const [pathname = "", search = "", hash = ""] = (input.match(/([^#?]*)(\?[^#]*)?(#.*)?/) || []).splice(1);
	return {
		pathname,
		search,
		hash
	};
}
function stringifyParsedURL(parsed) {
	const pathname = parsed.pathname || "";
	const search = parsed.search ? (parsed.search.startsWith("?") ? "" : "?") + parsed.search : "";
	const hash = parsed.hash || "";
	const auth = parsed.auth ? parsed.auth + "@" : "";
	const host = parsed.host || "";
	return (parsed.protocol || parsed[protocolRelative] ? (parsed.protocol || "") + "//" : "") + auth + host + pathname + search + hash;
}
// node_modules/.pnpm/ofetch@1.5.1/node_modules/ofetch/dist/shared/ofetch.CWycOUEr.mjs
var FetchError = class extends Error {
	constructor(message, opts) {
		super(message, opts);
		this.name = "FetchError";
		if (opts?.cause && !this.cause) this.cause = opts.cause;
	}
};
function createFetchError(ctx) {
	const errorMessage = ctx.error?.message || ctx.error?.toString() || "";
	const method = ctx.request?.method || ctx.options?.method || "GET";
	const url = ctx.request?.url || String(ctx.request) || "/";
	const fetchError = new FetchError(`${`[${method}] ${JSON.stringify(url)}`}: ${ctx.response ? `${ctx.response.status} ${ctx.response.statusText}` : "<no response>"}${errorMessage ? ` ${errorMessage}` : ""}`, ctx.error ? { cause: ctx.error } : void 0);
	for (const key of [
		"request",
		"options",
		"response"
	]) Object.defineProperty(fetchError, key, { get() {
		return ctx[key];
	} });
	for (const [key, refKey] of [
		["data", "_data"],
		["status", "status"],
		["statusCode", "status"],
		["statusText", "statusText"],
		["statusMessage", "statusText"]
	]) Object.defineProperty(fetchError, key, { get() {
		return ctx.response && ctx.response[refKey];
	} });
	return fetchError;
}
var payloadMethods = new Set(Object.freeze([
	"PATCH",
	"POST",
	"PUT",
	"DELETE"
]));
function isPayloadMethod(method = "GET") {
	return payloadMethods.has(method.toUpperCase());
}
function isJSONSerializable(value) {
	if (value === void 0) return false;
	const t = typeof value;
	if (t === "string" || t === "number" || t === "boolean" || t === null) return true;
	if (t !== "object") return false;
	if (Array.isArray(value)) return true;
	if (value.buffer) return false;
	if (value instanceof FormData || value instanceof URLSearchParams) return false;
	return value.constructor && value.constructor.name === "Object" || typeof value.toJSON === "function";
}
var textTypes = /* @__PURE__ */ new Set([
	"image/svg",
	"application/xml",
	"application/xhtml",
	"application/html"
]);
var JSON_RE = /^application\/(?:[\w!#$%&*.^`~-]*\+)?json(;.+)?$/i;
function detectResponseType(_contentType = "") {
	if (!_contentType) return "json";
	const contentType = _contentType.split(";").shift() || "";
	if (JSON_RE.test(contentType)) return "json";
	if (contentType === "text/event-stream") return "stream";
	if (textTypes.has(contentType) || contentType.startsWith("text/")) return "text";
	return "blob";
}
function resolveFetchOptions(request, input, defaults, Headers) {
	const headers = mergeHeaders(input?.headers ?? request?.headers, defaults?.headers, Headers);
	let query;
	if (defaults?.query || defaults?.params || input?.params || input?.query) query = {
		...defaults?.params,
		...defaults?.query,
		...input?.params,
		...input?.query
	};
	return {
		...defaults,
		...input,
		query,
		params: query,
		headers
	};
}
function mergeHeaders(input, defaults, Headers) {
	if (!defaults) return new Headers(input);
	const headers = new Headers(defaults);
	if (input) for (const [key, value] of Symbol.iterator in input || Array.isArray(input) ? input : new Headers(input)) headers.set(key, value);
	return headers;
}
async function callHooks(context, hooks) {
	if (hooks) {
		if (Array.isArray(hooks)) for (const hook of hooks) await hook(context);
		else await hooks(context);
	}
}
var retryStatusCodes = /* @__PURE__ */ new Set([
	408,
	409,
	425,
	429,
	500,
	502,
	503,
	504
]);
var nullBodyResponses = /* @__PURE__ */ new Set([
	101,
	204,
	205,
	304
]);
function createFetch(globalOptions = {}) {
	const { fetch = globalThis.fetch, Headers = globalThis.Headers, AbortController = globalThis.AbortController } = globalOptions;
	async function onError(context) {
		const isAbort = context.error && context.error.name === "AbortError" && !context.options.timeout || false;
		if (context.options.retry !== false && !isAbort) {
			let retries;
			if (typeof context.options.retry === "number") retries = context.options.retry;
			else retries = isPayloadMethod(context.options.method) ? 0 : 1;
			const responseCode = context.response && context.response.status || 500;
			if (retries > 0 && (Array.isArray(context.options.retryStatusCodes) ? context.options.retryStatusCodes.includes(responseCode) : retryStatusCodes.has(responseCode))) {
				const retryDelay = typeof context.options.retryDelay === "function" ? context.options.retryDelay(context) : context.options.retryDelay || 0;
				if (retryDelay > 0) await new Promise((resolve) => setTimeout(resolve, retryDelay));
				return $fetchRaw(context.request, {
					...context.options,
					retry: retries - 1
				});
			}
		}
		const error = createFetchError(context);
		if (Error.captureStackTrace) Error.captureStackTrace(error, $fetchRaw);
		throw error;
	}
	const $fetchRaw = async function $fetchRaw2(_request, _options = {}) {
		const context = {
			request: _request,
			options: resolveFetchOptions(_request, _options, globalOptions.defaults, Headers),
			response: void 0,
			error: void 0
		};
		if (context.options.method) context.options.method = context.options.method.toUpperCase();
		if (context.options.onRequest) {
			await callHooks(context, context.options.onRequest);
			if (!(context.options.headers instanceof Headers)) context.options.headers = new Headers(context.options.headers || {});
		}
		if (typeof context.request === "string") {
			if (context.options.baseURL) context.request = withBase(context.request, context.options.baseURL);
			if (context.options.query) {
				context.request = withQuery(context.request, context.options.query);
				delete context.options.query;
			}
			if ("query" in context.options) delete context.options.query;
			if ("params" in context.options) delete context.options.params;
		}
		if (context.options.body && isPayloadMethod(context.options.method)) {
			if (isJSONSerializable(context.options.body)) {
				const contentType = context.options.headers.get("content-type");
				if (typeof context.options.body !== "string") context.options.body = contentType === "application/x-www-form-urlencoded" ? new URLSearchParams(context.options.body).toString() : JSON.stringify(context.options.body);
				if (!contentType) context.options.headers.set("content-type", "application/json");
				if (!context.options.headers.has("accept")) context.options.headers.set("accept", "application/json");
			} else if ("pipeTo" in context.options.body && typeof context.options.body.pipeTo === "function" || typeof context.options.body.pipe === "function") {
				if (!("duplex" in context.options)) context.options.duplex = "half";
			}
		}
		let abortTimeout;
		if (!context.options.signal && context.options.timeout) {
			const controller = new AbortController();
			abortTimeout = setTimeout(() => {
				const error = /* @__PURE__ */ new Error("[TimeoutError]: The operation was aborted due to timeout");
				error.name = "TimeoutError";
				error.code = 23;
				controller.abort(error);
			}, context.options.timeout);
			context.options.signal = controller.signal;
		}
		try {
			context.response = await fetch(context.request, context.options);
		} catch (error) {
			context.error = error;
			if (context.options.onRequestError) await callHooks(context, context.options.onRequestError);
			return await onError(context);
		} finally {
			if (abortTimeout) clearTimeout(abortTimeout);
		}
		if ((context.response.body || context.response._bodyInit) && !nullBodyResponses.has(context.response.status) && context.options.method !== "HEAD") {
			const responseType = (context.options.parseResponse ? "json" : context.options.responseType) || detectResponseType(context.response.headers.get("content-type") || "");
			switch (responseType) {
				case "json": {
					const data = await context.response.text();
					const parseFunction = context.options.parseResponse || destr;
					context.response._data = parseFunction(data);
					break;
				}
				case "stream":
					context.response._data = context.response.body || context.response._bodyInit;
					break;
				default: context.response._data = await context.response[responseType]();
			}
		}
		if (context.options.onResponse) await callHooks(context, context.options.onResponse);
		if (!context.options.ignoreResponseError && context.response.status >= 400 && context.response.status < 600) {
			if (context.options.onResponseError) await callHooks(context, context.options.onResponseError);
			return await onError(context);
		}
		return context.response;
	};
	const $fetch = async function $fetch2(request, options) {
		return (await $fetchRaw(request, options))._data;
	};
	$fetch.raw = $fetchRaw;
	$fetch.native = (...args) => fetch(...args);
	$fetch.create = (defaultOptions = {}, customGlobalOptions = {}) => createFetch({
		...globalOptions,
		...customGlobalOptions,
		defaults: {
			...globalOptions.defaults,
			...customGlobalOptions.defaults,
			...defaultOptions
		}
	});
	return $fetch;
}
// node_modules/.pnpm/ofetch@1.5.1/node_modules/ofetch/dist/node.mjs
function createNodeFetch() {
	if (!JSON.parse(process.env.FETCH_KEEP_ALIVE || "false")) return r;
	const agentOptions = { keepAlive: true };
	const httpAgent = new Bt.Agent(agentOptions);
	const httpsAgent = new zs.Agent(agentOptions);
	const nodeFetchOptions = { agent(parsedURL) {
		return parsedURL.protocol === "http:" ? httpAgent : httpsAgent;
	} };
	return function nodeFetchWithKeepAlive(input, init) {
		return r(input, {
			...nodeFetchOptions,
			...init
		});
	};
}
var fetch = globalThis.fetch ? (...args) => globalThis.fetch(...args) : createNodeFetch();
createFetch({
	fetch,
	Headers: globalThis.Headers || n,
	AbortController: globalThis.AbortController || T
});
// node_modules/.pnpm/unstorage@1.17.6_@netlify+blobs@11.1.15_supports-color@7.2.0_/node_modules/unstorage/drivers/netlify-blobs.mjs
var DRIVER_NAME = "netlify-blobs";
// \0virtual:astro:session-driver
var _virtual_astro_session_driver_default = defineDriver((options) => {
	const { deployScoped, name, ...opts } = options;
	let store;
	const getClient = () => {
		if (!store) {
			if (deployScoped) {
				if (name) throw createError(DRIVER_NAME, "deploy-scoped stores cannot have a name");
				store = getDeployStore({
					fetch,
					...options
				});
			} else {
				if (!name) throw createRequiredError(DRIVER_NAME, "name");
				store = getStore({
					name: encodeURIComponent(name),
					fetch,
					...opts
				});
			}
		}
		return store;
	};
	const k = (key) => assertURLPathKey(DRIVER_NAME, key);
	return {
		name: DRIVER_NAME,
		options,
		getInstance: getClient,
		async hasItem(key) {
			return getClient().getMetadata(k(key)).then(Boolean);
		},
		getItem: async (key, tops) => {
			return getClient().get(k(key), tops);
		},
		async getMeta(key) {
			return getClient().getMetadata(k(key));
		},
		async getItemRaw(key, topts) {
			return getClient().get(k(key), { type: topts?.type ?? "arrayBuffer" });
		},
		async setItem(key, value, topts) {
			await getClient().set(k(key), value, topts);
		},
		async setItemRaw(key, value, topts) {
			await getClient().set(k(key), value, topts);
		},
		async removeItem(key) {
			return getClient().delete(k(key));
		},
		async getKeys(base, tops) {
			return (await getClient().list({
				...tops,
				prefix: base
			})).blobs.map((item) => item.key);
		},
		async clear(base) {
			const client = getClient();
			return Promise.allSettled((await client.list({ prefix: base })).blobs.map((item) => client.delete(item.key))).then(() => {});
		}
	};
});
export { _virtual_astro_session_driver_default as default };
