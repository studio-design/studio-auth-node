/** The credential an operation asks for: `bearer` takes an access token, `basic` takes `client_id:client_secret`. */
export type AuthScheme = {
    type: 'http';
    scheme: 'basic' | 'bearer';
};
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
declare const SCHEMES: {
    readonly BearerAuth: "bearer";
    readonly ClientBasicAuth: "basic";
};
type SecurityRequirement = Partial<Record<keyof typeof SCHEMES, string[]>>;
export declare const authFetch: <T>(url: string, options: RequestOptions, meta: {
    security?: SecurityRequirement[];
}) => Promise<T>;
export {};
//# sourceMappingURL=mutator.d.ts.map