# @studio-design/studio-auth-node

TypeScript / JavaScript client for the Studio Auth Service API.

## Documentation

The full API reference (all endpoints, schemas, and error responses) is
published on the Studio internal developer portal (Google IAP protected —
Studio members only). Open the portal top page and look for
"Auth Service API".

## Requirements

- Node.js 18 or later is required (the SDK uses the global `fetch`). Run a
  currently-maintained LTS line — see the
  [Node.js release schedule](https://nodejs.org/en/about/previous-releases)
  (Node.js 22 and 24 are the maintained LTS lines at the time of writing;
  18 and 20 have reached end-of-life).
- This package is **ESM-only** (`"type": "module"`). CommonJS `require()` is
  not supported — use `import`.

## Install

### Stable

```bash
pnpm add @studio-design/studio-auth-node
# or
npm install @studio-design/studio-auth-node
```

### Snapshot release (pre-release validation)

To validate unreleased SDK changes on staging, install the snapshot tagged on
every `main` commit that touches the OpenAPI spec via the `next` dist-tag:

```bash
pnpm add @studio-design/studio-auth-node@next
# or
npm install @studio-design/studio-auth-node@next
```

The snapshot version follows `<next-patch>-rc.<run_number>` (e.g. `0.2.25-rc.5`).
See the [studio-auth-node tags](https://github.com/studio-design/studio-auth-node/tags)
for the latest snapshot tag.

> ⚠️ Snapshot releases are intended for staging / CI validation. For production,
> install the stable version (`pnpm add @studio-design/studio-auth-node` or pin
> to a stable `^X.Y.Z` range).

## Usage

### Calling an operation

Every operation takes its path parameters, request body and query parameters as
arguments, followed by an options object. Pass `baseUrl` — the Auth Service
origin for the environment you target — and the credentials in the options of
each call. A call without `baseUrl` rejects with a `TypeError` before sending
anything.

```ts
import { getUserinfo } from '@studio-design/studio-auth-node';

const result = await getUserinfo({
  baseUrl: 'https://your-auth-server.example.com',
  auth: accessToken,
});
```

The options also accept every `RequestInit` field (`headers`, `signal`,
`redirect`, …). To reuse the same settings, keep them in one object:

```ts
import type { RequestOptions } from '@studio-design/studio-auth-node';

const options = {
  baseUrl: 'https://your-auth-server.example.com',
  auth: accessToken,
} satisfies RequestOptions;
```

The SDK is generated from the Studio Auth Service OpenAPI specification.

### Authentication

Operations use one of two security schemes, mirroring the OpenAPI spec:

| Scheme | Applies to | What `auth` must provide |
| --- | --- | --- |
| `BearerAuth` (JWT) | Admin / Organization operations, `getUserinfo` / `postUserinfo` | The raw access token — the SDK prepends `Bearer ` itself |
| `ClientBasicAuth` | `issueTokens`, `introspectToken`, `revokeToken`, `checkSsoEnforcement` | `client_id:client_secret` — the SDK base64-encodes it and prepends `Basic ` |

Do **not** prefix the value with `Bearer ` / `Basic ` yourself; the SDK adds the
scheme prefix based on the operation being called. `auth` is either a string,
used for whichever scheme the operation asks for, or a callback that receives
the scheme descriptor, so one setting can serve both:

```ts
const options = {
  baseUrl: 'https://your-auth-server.example.com',
  auth: (auth) =>
    auth.scheme === 'basic'
      ? `${process.env.AUTH_CLIENT_ID}:${process.env.AUTH_CLIENT_SECRET}`
      : accessToken,
} satisfies RequestOptions;
```

When `auth` gives no value for the scheme (`undefined` or `''`), no
`Authorization` header is sent. `issueTokens` accepts that: clients using
`client_secret_post`, `private_key_jwt` or `none` send their credentials in the
request body instead. An `Authorization` header passed in `headers` is sent as
is.

Access tokens are issued by the Authorization Code + PKCE flow
(`/oauth/authorize` → `/oauth/token`) and renewed with the `refresh_token`
grant — see the API reference on the internal portal for the full flow.
`client_id` / `client_secret` pairs are provisioned per application by the
Auth Service administrators.

### Example: exchange an authorization code

```ts
import { issueTokens } from '@studio-design/studio-auth-node';

const result = await issueTokens(
  {
    grant_type: 'authorization_code',
    code,
    redirect_uri: redirectUri,
    code_verifier: codeVerifier,
  },
  {
    baseUrl: 'https://your-auth-server.example.com',
    auth: `${clientId}:${clientSecret}`,
  },
);

if (result.status === 200) {
  // result.data is typed as `TokenResponse`
  console.log(result.data.expires_in);
}
```

### Results and errors

Every operation resolves to `{ data, status, headers }` for any HTTP status, so
non-2xx responses do not throw. `data` holds the response body for that status:
the parsed JSON, the text of a non-JSON body, or `undefined` when the body is
empty (`204`). Branch on `status`; the result type narrows `data` to the body
declared for that status:

```ts
import { getMyOrganization } from '@studio-design/studio-auth-node';

const result = await getMyOrganization(organizationId, options);

if (result.status === 200) {
  console.log(result.data.display_name);
} else {
  // Most endpoints return RFC 9457 Problem Details
  // (`type` / `title` / `status` / `detail`), but the OAuth / OIDC endpoints
  // return their own formats on their auth-failure statuses only:
  // `issueTokens` (RFC 6749), `introspectToken` (RFC 7662) and `revokeToken`
  // (RFC 7009) use `{ error, error_description }` on 400/401 (their 429 and
  // 5xx stay Problem Details); `getUserinfo` / `postUserinfo` use RFC 6750 on
  // 401/403; `checkSsoEnforcement` returns its own error object on 401; and the
  // browser-facing flow endpoints redirect (302) on success but render an HTML
  // error page on some statuses — `initiateAuthorization` on 400 (its 422/429
  // are Problem Details), `handleIdpCallback` on 400/403 — while 5xx stays
  // Problem Details.
  console.error(result.status, result.data);
}
```

A call rejects instead of resolving when no response arrives (the `fetch`
error, e.g. a network failure or an aborted `signal`), when a response that
declares a JSON content type has a malformed body (`SyntaxError`), and when
`baseUrl` is missing (`TypeError`).

Redirects are followed, so an operation that answers `302`
(`initiateAuthorization`, `handleIdpCallback`, `endSession`, `endSessionPost`)
resolves to the status and body of the page it redirects to, which its result
type does not describe. To read the `302` and its `Location` header yourself,
pass `redirect: 'manual'` in the options.

The result types (e.g. `getMyOrganizationResponse`, with one type per status
such as `getMyOrganizationResponse200`) and the schema types are exported from
the package root.

## Versioning

Releases follow [Semantic Versioning](https://semver.org/). Breaking changes
bump the major version; backwards-compatible additions bump the minor version.
During the `0.x` series, minor bumps may contain breaking changes.
See the [CHANGELOG](./CHANGELOG.md) for release history.

Published with [npm provenance](https://docs.npmjs.com/generating-provenance-statements/)
— verify with `npm audit signatures`.

## Contributing

This repository is a **read-only release mirror**, generated from the Studio
Auth Service OpenAPI specification. All files are overwritten on every
release, so pull requests cannot be accepted here. Bug reports and feature
requests are welcome via
[GitHub Issues](https://github.com/studio-design/studio-auth-node/issues).

## License

[MIT](./LICENSE) © Studio Design Inc.
