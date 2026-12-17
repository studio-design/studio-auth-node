/** The credential an operation asks for: `bearer` takes an access token, `basic` takes `client_id:client_secret`. */
export type AuthScheme = { type: 'http'; scheme: 'basic' | 'bearer' };

type Token = string | undefined;

export type RequestOptions = RequestInit & {
    /** The Auth Service origin, e.g. `https://auth.example.com`. Required on every call. */
    baseUrl?: string;
    /**
     * A token for every scheme, or a callback that returns one for the scheme the operation asks for.
     * Return `undefined` or `''` to send no `Authorization` header (e.g. `private_key_jwt` on `issueTokens`).
     */
    auth?: Token | ((scheme: AuthScheme) => Token | Promise<Token>);
};

const SCHEMES = { BearerAuth: 'bearer', ClientBasicAuth: 'basic' } as const;

// Keyed by the spec's scheme names, so a scheme added to the spec fails the build instead of being sent unauthenticated.
type SecurityRequirement = Partial<Record<keyof typeof SCHEMES, string[]>>;

export const authFetch = async <T>(
    url: string,
    options: RequestOptions,
    meta: { security?: SecurityRequirement[] },
): Promise<T> => {
    const { baseUrl, auth, ...init } = options;
    if (!baseUrl) {
        throw new TypeError('baseUrl is not set: pass it in the options of each call');
    }
    const headers = new Headers(init.headers);
    if (!headers.has('Authorization')) {
        // Requirements are alternatives: use the first whose schemes all get a token. `{}` needs no credentials.
        for (const requirement of meta.security ?? []) {
            const schemes = (Object.keys(requirement) as (keyof typeof SCHEMES)[]).map((name) => SCHEMES[name]);
            const tokens = await Promise.all(
                schemes.map((scheme) => (typeof auth === 'function' ? auth({ type: 'http', scheme }) : auth)),
            );
            if (!tokens.every(Boolean)) {
                continue;
            }
            schemes.forEach((scheme, i) => {
                headers.set(
                    'Authorization',
                    scheme === 'basic' ? `Basic ${btoa(tokens[i] as string)}` : `Bearer ${tokens[i]}`,
                );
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
    } as T;
};
