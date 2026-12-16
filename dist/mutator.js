const SCHEMES = { BearerAuth: 'bearer', ClientBasicAuth: 'basic' };
export const authFetch = async (url, options, meta) => {
    const { baseUrl, auth, ...init } = options;
    if (!baseUrl) {
        throw new TypeError('baseUrl is not set: pass it in the options of each call');
    }
    const headers = new Headers(init.headers);
    if (!headers.has('Authorization')) {
        // Requirements are alternatives: use the first whose schemes all get a token. `{}` needs no credentials.
        for (const requirement of meta.security ?? []) {
            const schemes = Object.keys(requirement).map((name) => SCHEMES[name]);
            const tokens = await Promise.all(schemes.map((scheme) => (typeof auth === 'function' ? auth({ type: 'http', scheme }) : auth)));
            if (!tokens.every(Boolean)) {
                continue;
            }
            schemes.forEach((scheme, i) => {
                headers.set('Authorization', scheme === 'basic' ? `Basic ${btoa(tokens[i])}` : `Bearer ${tokens[i]}`);
            });
            break;
        }
    }
    const response = await fetch(baseUrl.replace(/\/+$/, '') + url, { ...init, headers });
    const text = await response.text();
    const isJson = /[/+]json\b/.test(response.headers.get('content-type') ?? '');
    return {
        data: text && isJson ? JSON.parse(text) : text || undefined,
        status: response.status,
        headers: response.headers,
    };
};
//# sourceMappingURL=mutator.js.map