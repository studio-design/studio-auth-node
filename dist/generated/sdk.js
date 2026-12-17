import { authFetch } from '../mutator.js';
const getHeaders = (...sources) => {
    const seen = new Set();
    const layers = [];
    for (const source of sources.reverse()) {
        if (!source)
            continue;
        const entries = source instanceof Headers
            ? source.entries()
            : Symbol.iterator in source
                ? Array.from(source, (entry) => Array.from(entry))
                : Object.entries(source);
        const layer = [];
        for (const [name, value] of entries) {
            if (value !== undefined && !seen.has(name.toLowerCase()))
                layer.push([name, typeof value === 'object' ? value : String(value)]);
        }
        for (const [name] of layer)
            seen.add(name.toLowerCase());
        layers.push(layer);
    }
    return Object.fromEntries(layers.reverse().flat());
};
const jsonRequestOptions = (method, body, headers) => ({
    method,
    headers: getHeaders({ 'Content-Type': 'application/json' }, headers),
    body: JSON.stringify(body),
});
export const getGetServiceInfoUrl = () => {
    return `/`;
};
/**
 * サービス名と OpenID Connect Discovery エンドポイントへのリンクを返します。
 * @summary サービス情報
 */
export const getServiceInfo = async (options) => {
    return authFetch(getGetServiceInfoUrl(), {
        ...options,
        method: 'GET'
    }, { "security": [] });
};
export const getGetOpenIDConfigurationUrl = () => {
    return `/.well-known/openid-configuration`;
};
/**
 * OpenID Connect Discovery 1.0 に準拠したプロバイダーメタデータを返します。
 *
 * クライアントはこのエンドポイントを使用して、認可サーバーのエンドポイント URL、
 * サポートする機能、公開鍵の場所などを自動的に検出できます。
 *
 * **レスポンスのキャッシュ**:
 * このエンドポイントのレスポンスは変更頻度が低いため、
 * 適切な期間キャッシュすることを推奨します。
 * @summary OpenID Connect Discovery
 */
export const getOpenIDConfiguration = async (options) => {
    return authFetch(getGetOpenIDConfigurationUrl(), {
        ...options,
        method: 'GET'
    }, { "security": [] });
};
export const getGetOAuthAuthorizationServerMetadataUrl = () => {
    return `/.well-known/oauth-authorization-server`;
};
/**
 * RFC 8414 の認可サーバメタデータを返します。issuer にパスが無いため、
 * パスは `/.well-known/oauth-authorization-server` です (RFC 8414 Section 3)。
 *
 * 内容は `/.well-known/openid-configuration` と同じです。
 * @summary OAuth 2.0 Authorization Server Metadata
 */
export const getOAuthAuthorizationServerMetadata = async (options) => {
    return authFetch(getGetOAuthAuthorizationServerMetadataUrl(), {
        ...options,
        method: 'GET'
    }, { "security": [] });
};
export const getGetHealthStatusUrl = () => {
    return `/health`;
};
/**
 * サービスの稼働状況を確認するためのヘルスチェックエンドポイントです。
 * @summary ヘルスチェック
 */
export const getHealthStatus = async (options) => {
    return authFetch(getGetHealthStatusUrl(), {
        ...options,
        method: 'GET'
    }, { "security": [] });
};
export const getGetJwksUrl = () => {
    return `/jwks`;
};
/**
 * JSON Web Key Set (JWKS) を返します (RFC 7517)。
 *
 * クライアントはこのエンドポイントから公開鍵を取得し、
 * ID トークンの署名を検証します。
 *
 * **キャッシュについて**:
 * - レスポンスには Cache-Control ヘッダーが含まれます
 * - クライアントは指定された期間キャッシュすることを推奨します
 * - 鍵のローテーション時は新しい鍵が追加されます
 * @summary JSON Web Key Set の取得
 */
export const getJwks = async (options) => {
    return authFetch(getGetJwksUrl(), {
        ...options,
        method: 'GET'
    }, { "security": [] });
};
export const getInitiateAuthorizationUrl = (params) => {
    const normalizedParams = new URLSearchParams();
    Object.entries(params || {}).forEach(([key, value]) => {
        if (value !== undefined) {
            normalizedParams.append(key, value === null ? 'null' : String(value));
        }
    });
    const stringifiedParams = normalizedParams.toString();
    return stringifiedParams.length > 0 ? `/oauth/authorize?${stringifiedParams}` : `/oauth/authorize`;
};
/**
 * OAuth 2.0 Authorization Code フロー (RFC 6749) + PKCE (RFC 7636) を開始します。
 *
 * ユーザーをWorkOS Hosted AuthUIにリダイレクトし、認証・認可を行います。
 * @summary 認可フローの開始
 */
export const initiateAuthorization = async (params, options) => {
    return authFetch(getInitiateAuthorizationUrl(params), {
        ...options,
        method: 'GET'
    }, { "security": [] });
};
export const getHandleIdpCallbackUrl = (params) => {
    const normalizedParams = new URLSearchParams();
    Object.entries(params || {}).forEach(([key, value]) => {
        if (value !== undefined) {
            normalizedParams.append(key, value === null ? 'null' : String(value));
        }
    });
    const stringifiedParams = normalizedParams.toString();
    return stringifiedParams.length > 0 ? `/oauth/callback?${stringifiedParams}` : `/oauth/callback`;
};
/**
 * IdP (WorkOS) からの認証コールバックを処理します。
 *
 * このエンドポイントは IdP が認証完了後にユーザーをリダイレクトする先です。
 * 認証成功時は認可コードを発行し、クライアントの redirect_uri へリダイレクトします。
 * IdP がエラーを返した場合は、その `error` コードをクライアントの `state` とともに redirect_uri へ転送します。
 * `error_description` は IdP から受け取った値ではなく、`error` ごとの固定文です。
 *
 * SSO を強制している組織のユーザーが非SSO（例: Google ログイン）で認証した場合は、
 * 認可コードを発行せず、upstream (WorkOS) セッションを終了したうえで組織の SSO 接続へ
 * 再ログインさせるリダイレクトを返します。この場合 Location はクライアントの redirect_uri
 * ではなく IdP (WorkOS) を指します。
 *
 * IdP が組織を返さないログイン（Google / password / magic link 等）で `/oauth/authorize` に
 * `organization_id` が指定されていた場合、認可コード発行前にその組織の active メンバーで
 * あることを検証します。非メンバーだった場合は認可コードを発行せず、クライアントの
 * redirect_uri へ `error=access_denied` と `error_reason=organization_membership_denied` を返します。
 *
 * IdP から取得した能動認証時刻が、認可リクエストの `max_age` と OP が定めるセッションの全体上限の
 * 小さい方（`max_age` が無ければ全体上限）を満たすか検証します。この検証は `max_age` の指定の有無に
 * かかわらず行います。この認可フロー開始後に能動認証した場合は、経過秒数にかかわらず満たすとみなします。
 * ただし、既存のセッションを使わず組織で認証し直させるために IdP へ送ったフローでは、その時点以降の
 * 能動認証を必須とし、`max_age` や全体上限の内でも、認証し直さずに戻った場合は満たさないものとして扱います。
 * 満たさない場合は認可コードを発行せず、upstream (WorkOS) セッションの終了を試みたうえで、クライアントの
 * redirect_uri へ `error=login_required` を返します。クライアントは新しい認可リクエスト（新しい `state`・
 * PKCE・`nonce`）からやり直してください。能動認証時刻を検証できない場合は `error=server_error` を返します。
 *
 * 認可リクエストが期限切れだった場合は IdP の認可コードを交換しません。認可サーバの設定で許可された
 * クライアントに限り、今も登録されている redirect_uri へ `error=studio_authorization_request_expired` を返し、
 * それ以外は 400 を返します（`Accept` に応じて HTML のエラーページか Problem Details）。
 *
 * **処理フロー**:
 * 1. IdP から `code` と `state` を受け取る
 * 2. `state` を検証し、対応する認可リクエストを特定（期限切れなら `studio_authorization_request_expired` または 400）
 * 3. IdP の認可コードを検証
 * 4. SSO 強制組織で非SSO認証だった場合: upstream セッションを終了し、SSO 再ログインへリダイレクト
 * 5. 能動認証時刻を `max_age` とセッションの全体上限の小さい方、組織での再認証を求めたフローではその開始時刻で検証（不足なら upstream セッションの終了を試みて `login_required`、検証不能なら `server_error`）
 * 6. IdP が組織を返さないログインで `/oauth/authorize` に組織が指定されていた場合: active メンバーシップを検証（非メンバーなら `access_denied`）
 * 7. それ以外は独自の認可コードを発行
 * 8. クライアントの redirect_uri へ認可コード付きでリダイレクト
 * @summary IdP コールバック処理
 */
export const handleIdpCallback = async (params, options) => {
    return authFetch(getHandleIdpCallbackUrl(params), {
        ...options,
        method: 'GET'
    }, { "security": [] });
};
export const getIssueTokensUrl = () => {
    return `/oauth/token`;
};
/**
 * OAuth 2.0 Authorization Code グラント (RFC 6749 / RFC 7636) と Refresh Token グラントを処理し、
 * アクセス・リフレッシュ・ID トークンを返却します。
 *
 * 認可サーバーで有効にしている場合は Token Exchange グラント (RFC 8693) も処理します。confidential client が、自分の資源サーバ宛に
 * この認可サーバーが発行したアクセストークンを `subject_token` に渡し、許可された `audience` 宛のアクセストークンを受け取ります。
 * ユーザーと組織は引き継ぎ、scope は狭めることだけができ、有効期限は `subject_token` を超えず、リフレッシュトークンは発行しません。
 *
 * クライアントは登録した `token_endpoint_auth_method` のひとつの方式だけで認証します
 * （`client_secret` と `client_assertion` を同時に送ると `400` になります）:
 *
 * - `client_secret_basic` — HTTP `Authorization: Basic` ヘッダー。**生成 SDK のデフォルト**として扱われます (`ClientBasicAuth`)
 * - `client_secret_post` — `Authorization` ヘッダーを送らず、本文に `client_id` / `client_secret` を含めます。SDK 経由で使う場合は Basic 認証設定を無効化してください
 * - `private_key_jwt` (RFC 7521 / RFC 7523) — `Authorization` ヘッダーを送らず、本文に `client_assertion_type` / `client_assertion` を含めます。`client_id` は省略でき、省略すると `client_assertion` の `sub` でクライアントを特定します。`client_assertion` が 8,192 バイトを超える場合は省略できません。送る場合は、前後の空白を除いた値が `sub` と同じ文字列である必要があります。
 * - `none` (public client、RFC 7591 §2) — `Authorization` ヘッダーを送らず、本文に `client_id` だけを含めます。認可サーバーで MCP クライアントを有効にしている場合だけ受け付け、無効なら資格情報の欠落として `401` の `invalid_client` になります。`Authorization` ヘッダーを送った要求は、空の secret の Basic でも public として扱いません
 *
 * OAS では `ClientBasicAuth` と、認証ヘッダーを送らない代替（空の要件 `{}`）を security として宣言しています（`client_secret_post` / `private_key_jwt` / `none` は本文経由のため OAS の securityScheme では表現できませんが、サーバー側で受け付けます）。
 * @summary トークンエンドポイント
 */
export const issueTokens = async (tokenRequest, options) => {
    const formUrlEncoded = new URLSearchParams();
    Object.entries(tokenRequest ?? {}).forEach(([key, value]) => {
        if (["grant_type", "client_id", "client_secret", "client_assertion_type", "client_assertion", "code", "redirect_uri", "code_verifier", "refresh_token", "scope", "resource", "subject_token", "subject_token_type", "audience", "requested_token_type"].includes(key))
            return;
        if (value !== undefined && value !== null) {
            if (Array.isArray(value)) {
                value.forEach(v => {
                    formUrlEncoded.append(key, typeof v === 'object' ? JSON.stringify(v) : String(v));
                });
            }
            else if (typeof value === 'object') {
                formUrlEncoded.append(key, JSON.stringify(value));
            }
            else {
                formUrlEncoded.append(key, String(value));
            }
        }
    });
    formUrlEncoded.append(`grant_type`, tokenRequest.grant_type);
    if (tokenRequest.client_id !== undefined) {
        formUrlEncoded.append(`client_id`, tokenRequest.client_id);
    }
    if (tokenRequest.client_secret !== undefined) {
        formUrlEncoded.append(`client_secret`, tokenRequest.client_secret);
    }
    if (tokenRequest.client_assertion_type !== undefined) {
        formUrlEncoded.append(`client_assertion_type`, tokenRequest.client_assertion_type);
    }
    if (tokenRequest.client_assertion !== undefined) {
        formUrlEncoded.append(`client_assertion`, tokenRequest.client_assertion);
    }
    if (tokenRequest.code !== undefined) {
        formUrlEncoded.append(`code`, tokenRequest.code);
    }
    if (tokenRequest.redirect_uri !== undefined) {
        formUrlEncoded.append(`redirect_uri`, tokenRequest.redirect_uri);
    }
    if (tokenRequest.code_verifier !== undefined) {
        formUrlEncoded.append(`code_verifier`, tokenRequest.code_verifier);
    }
    if (tokenRequest.refresh_token !== undefined) {
        formUrlEncoded.append(`refresh_token`, tokenRequest.refresh_token);
    }
    if (tokenRequest.scope !== undefined) {
        formUrlEncoded.append(`scope`, tokenRequest.scope);
    }
    if (tokenRequest.resource !== undefined) {
        formUrlEncoded.append(`resource`, tokenRequest.resource);
    }
    if (tokenRequest.subject_token !== undefined) {
        formUrlEncoded.append(`subject_token`, tokenRequest.subject_token);
    }
    if (tokenRequest.subject_token_type !== undefined) {
        formUrlEncoded.append(`subject_token_type`, tokenRequest.subject_token_type);
    }
    if (tokenRequest.audience !== undefined) {
        formUrlEncoded.append(`audience`, tokenRequest.audience);
    }
    if (tokenRequest.requested_token_type !== undefined) {
        formUrlEncoded.append(`requested_token_type`, tokenRequest.requested_token_type);
    }
    return authFetch(getIssueTokensUrl(), {
        ...options,
        method: 'POST',
        headers: getHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' }, options?.headers),
        body: formUrlEncoded
    }, { "security": [{ "ClientBasicAuth": [] }, {}] });
};
export const getGetUserinfoUrl = () => {
    return `/oauth/userinfo`;
};
/**
 * アクセストークンに関連付けられたユーザーの情報を返します (OpenID Connect Core 1.0 Section 5.3)。
 *
 * **認証方式**:
 * - Authorization ヘッダーに Bearer トークンを指定
 *
 * **返却されるクレーム**:
 * 認可リクエスト時に要求されたスコープに応じて、以下のクレームが返却されます:
 * - `openid`: sub (必須)
 * - `profile`: name
 * - `email`: email, email_verified
 *
 * `org_id` を持つトークンは、ユーザーがその組織から外された場合や組織が無効（`is_active: false`）な場合、
 * 401 `invalid_token` になります。ユーザーが無効化された場合も同じです。
 * @summary ユーザー情報の取得
 */
export const getUserinfo = async (options) => {
    return authFetch(getGetUserinfoUrl(), {
        ...options,
        method: 'GET'
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getPostUserinfoUrl = () => {
    return `/oauth/userinfo`;
};
/**
 * アクセストークンに関連付けられたユーザーの情報を返します (OpenID Connect Core 1.0 Section 5.3)。
 *
 * **認証方式**:
 * - Authorization ヘッダーに Bearer トークンを指定
 *
 * > **Note**: RFC 6750 Section 2.2 で定義されている Form-Encoded Body Parameter 方式は
 * > セキュリティ上の理由から非推奨（SHOULD NOT）とされているため、サポートしていません。
 *
 * **返却されるクレーム**:
 * 認可リクエスト時に要求されたスコープに応じて、以下のクレームが返却されます:
 * - `openid`: sub (必須)
 * - `profile`: name
 * - `email`: email, email_verified
 *
 * `org_id` を持つトークンは、ユーザーがその組織から外された場合や組織が無効（`is_active: false`）な場合、
 * 401 `invalid_token` になります。ユーザーが無効化された場合も同じです。
 *
 * @see https://openid.net/specs/openid-connect-core-1_0.html#UserInfo
 * @see https://datatracker.ietf.org/doc/html/rfc6750#section-2.1
 * @summary ユーザー情報の取得 (POST)
 */
export const postUserinfo = async (options) => {
    return authFetch(getPostUserinfoUrl(), {
        ...options,
        method: 'POST'
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getRevokeTokenUrl = () => {
    return `/oauth/revoke`;
};
/**
 * RFC 7009 OAuth 2.0 Token Revocation に準拠したトークン無効化エンドポイント。
 *
 * クライアントは、不要になったリフレッシュトークン（ログアウト時など）を
 * このエンドポイントに送信して無効化できます。無効化したリフレッシュトークンでは、
 * 以後 `/oauth/token` の `refresh_token` グラントによる更新ができなくなります。
 *
 * **認証方式**（いずれかひとつ。両方を送ると `400`）:
 * - `client_secret_basic` — HTTP Basic 認証 (`Authorization: Basic`)。RFC 6749 Section 2.3.1 に従い、`client_id:client_secret` を Base64 エンコードして送信
 * - `private_key_jwt` (RFC 7521 / RFC 7523) — 本文に `client_assertion_type` / `client_assertion` を含める。`client_id` は省略でき、省略すると `client_assertion` の `sub` でクライアントを特定します。`client_assertion` が 8,192 バイトを超える場合は省略できません。送る場合は、前後の空白を除いた値が `sub` と同じ文字列である必要があります。OAS では `ClientBasicAuth` のみを security として宣言しています（本文経由の方式は securityScheme で表現できませんが、サーバー側で受け付けます）
 *
 * クライアント認証をしない public client（`token_endpoint_auth_method` が `none`。URL を `client_id` にする
 * Client ID Metadata Document のクライアントを含む）は、このエンドポイントを使えません（`client_id` だけの要求は `401`）。
 * これらのクライアントのリフレッシュトークンは、ユーザーがアカウント設定の接続中アプリから許可を取り消すと失効します。
 *
 * **注意事項**:
 * - 既に無効化されたトークンや存在しないトークンを送信してもエラーにはならず、HTTP 200 が返されます
 * - 無効化できるのはリフレッシュトークンのみです。アクセストークンは署名付き JWT（ステートレス）で
 *   サーバー側に失効の記録を持たないため、送信しても HTTP 200 が返るだけで無効にはなりません
 *   （RFC 7009 Section 2 が SHOULD とするアクセストークンの失効を本サーバーは支援しておらず、
 *   Section 2.2.1 の `unsupported_token_type` エラーも返しません）
 * - リフレッシュトークンを無効化しても、既に発行済みのアクセストークンは無効化されません。
 *   ログアウト時はクライアント側で保持しているアクセストークンを破棄してください
 * @summary トークン無効化エンドポイント
 */
export const revokeToken = async (revokeRequest, options) => {
    const formUrlEncoded = new URLSearchParams();
    formUrlEncoded.append(`token`, revokeRequest.token);
    if (revokeRequest.token_type_hint !== undefined) {
        formUrlEncoded.append(`token_type_hint`, revokeRequest.token_type_hint);
    }
    if (revokeRequest.client_id !== undefined) {
        formUrlEncoded.append(`client_id`, revokeRequest.client_id);
    }
    if (revokeRequest.client_assertion_type !== undefined) {
        formUrlEncoded.append(`client_assertion_type`, revokeRequest.client_assertion_type);
    }
    if (revokeRequest.client_assertion !== undefined) {
        formUrlEncoded.append(`client_assertion`, revokeRequest.client_assertion);
    }
    return authFetch(getRevokeTokenUrl(), {
        ...options,
        method: 'POST',
        headers: getHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' }, options?.headers),
        body: formUrlEncoded
    }, { "security": [{ "ClientBasicAuth": [] }] });
};
export const getIntrospectTokenUrl = () => {
    return `/oauth/introspect`;
};
/**
 * RFC 7662 OAuth 2.0 Token Introspection に準拠したトークン検証エンドポイント。
 *
 * リソースサーバーは、受け取ったアクセストークンの有効性とメタ情報を
 * このエンドポイントに問い合わせることで確認できます。
 *
 * **認証方式**（いずれかひとつ。両方を送ると `400`）:
 * - `client_secret_basic` — HTTP Basic 認証 (`Authorization: Basic`)。RFC 6749 Section 2.3.1 に従い、`client_id:client_secret` を Base64 エンコードして送信
 * - `private_key_jwt` (RFC 7521 / RFC 7523) — 本文に `client_assertion_type` / `client_assertion` を含める。`client_id` は省略でき、省略すると `client_assertion` の `sub` でクライアントを特定します。`client_assertion` が 8,192 バイトを超える場合は省略できません。送る場合は、前後の空白を除いた値が `sub` と同じ文字列である必要があります。OAS では `ClientBasicAuth` のみを security として宣言しています（本文経由の方式は securityScheme で表現できませんが、サーバー側で受け付けます）
 * - トークンスキャン攻撃を防ぐため、認証なしでのアクセスは許可されません
 *
 * **注意事項**:
 * - 無効なトークン（期限切れ、署名不正、ユーザー無効化済み、`sub` のユーザーが存在しない、発行先クライアント（`client_id`）が削除済み・無効、`org_id` を持つトークンでその組織にユーザーの所属が無い〔組織から外された〕かその組織が無効、存在しない等）の場合、`active: false` が返されます
 * - 対象はアクセストークンのみです。リフレッシュトークンや ID トークンを渡した場合も `active: false` が返されます
 * - `/oauth/revoke` やリフレッシュトークンの再利用検知による失効は、アクセストークンの `active` には反映されません。
 *   トークンの `sub` に対応するユーザーの無効化（オフボーディング）は反映されます。発行先クライアントの削除・無効化も反映されます
 * - 認可サーバーは、リソースサーバーに応じて返却するスコープ情報を制限する場合があります
 * - レスポンスをキャッシュする場合、トークンの有効期限（`exp`）を考慮してください
 * - `org_id` / `sso_enforced` は RFC 7662 Section 2.2 の拡張クレームで、組織についての値を返します（`sso_enforced` はトークンの認証方式を表しません。詳細はレスポンスの schema を参照）
 * @summary トークンイントロスペクションエンドポイント
 */
export const introspectToken = async (introspectRequest, options) => {
    const formUrlEncoded = new URLSearchParams();
    formUrlEncoded.append(`token`, introspectRequest.token);
    if (introspectRequest.token_type_hint !== undefined) {
        formUrlEncoded.append(`token_type_hint`, introspectRequest.token_type_hint);
    }
    if (introspectRequest.client_id !== undefined) {
        formUrlEncoded.append(`client_id`, introspectRequest.client_id);
    }
    if (introspectRequest.client_assertion_type !== undefined) {
        formUrlEncoded.append(`client_assertion_type`, introspectRequest.client_assertion_type);
    }
    if (introspectRequest.client_assertion !== undefined) {
        formUrlEncoded.append(`client_assertion`, introspectRequest.client_assertion);
    }
    return authFetch(getIntrospectTokenUrl(), {
        ...options,
        method: 'POST',
        headers: getHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' }, options?.headers),
        body: formUrlEncoded
    }, { "security": [{ "ClientBasicAuth": [] }] });
};
export const getEndSessionUrl = (params) => {
    const normalizedParams = new URLSearchParams();
    Object.entries(params || {}).forEach(([key, value]) => {
        if (value !== undefined) {
            normalizedParams.append(key, value === null ? 'null' : String(value));
        }
    });
    const stringifiedParams = normalizedParams.toString();
    return stringifiedParams.length > 0 ? `/oauth/logout?${stringifiedParams}` : `/oauth/logout`;
};
/**
 * [OpenID Connect RP-Initiated Logout 1.0](https://openid.net/specs/openid-connect-rpinitiated-1_0.html) に準拠したログアウトエンドポイント。
 *
 * RP (Relying Party) は、このエンドポイントにユーザーをリダイレクトすることで、
 * OP (OpenID Provider) でのセッションを終了させることができます。
 *
 * **パラメータの組み合わせ**:
 * - `id_token_hint` のみ: ID トークンからユーザーとクライアントを特定
 * - `id_token_hint` + `post_logout_redirect_uri`: ログアウト後に指定 URI へリダイレクト
 * - `client_id` + `post_logout_redirect_uri`: クライアント ID でリダイレクト URI を検証
 *
 * **処理フロー**:
 * 1. `id_token_hint` または `client_id` からクライアントを特定（両方ある場合は `client_id` が ID トークンの発行先と一致しなければ 400）
 * 2. `post_logout_redirect_uri` を検証
 * 3. ブラウザに OP セッション Cookie があり、`id_token_hint` が無いか、その `sid` が Cookie のセッションと
 *    一致しない場合は、セッションを終了せずに確認画面（HTML、200）を表示する
 *    （[RP-Initiated Logout 1.0 §2](https://openid.net/specs/openid-connect-rpinitiated-1_0.html#RPLogout)）。
 *    確認後は 4 以降に進む
 * 4. OP でのユーザーセッションを終了する。ただし `id_token_hint` が期限切れで、その `sid` のセッションが既に
 *    終わっている場合は、何も終了しない（refresh token も WorkOS のセッションも失効させない）。
 *    このときもエラーにはせず、5・6 に進む
 *    （[RP-Initiated Logout 1.0 §4](https://openid.net/specs/openid-connect-rpinitiated-1_0.html#ValidationAndErrorHandling)）
 * 5. `post_logout_redirect_uri` が有効な場合、そこへリダイレクト
 * 6. リダイレクト URI が指定されていない場合、ログアウト完了画面を表示
 *
 * **注意事項**:
 * - `post_logout_redirect_uri` は事前にクライアント登録時に許可リストに登録されている必要があります
 * - 確認画面を出さずにログアウトするには、ログイン中のセッションで発行された ID トークンを `id_token_hint` に
 *   渡してください（有効期限切れでも可。`id_token_hint` の説明を参照）
 * @summary ログアウトエンドポイント
 */
export const endSession = async (params, options) => {
    return authFetch(getEndSessionUrl(params), {
        ...options,
        method: 'GET'
    }, { "security": [] });
};
export const getEndSessionPostUrl = () => {
    return `/oauth/logout`;
};
/**
 * [OpenID Connect RP-Initiated Logout 1.0](https://openid.net/specs/openid-connect-rpinitiated-1_0.html) に準拠したログアウトエンドポイント（POST メソッド）。
 *
 * GET メソッドと同等の機能を提供しますが、パラメータをリクエストボディで送信します。
 * ID トークンが長い場合や、URL の長さ制限を回避する必要がある場合に有用です。
 *
 * 詳細な処理フローについては GET メソッドの説明を参照してください。確認が必要な場合は GET と同じく
 * セッションを終了せずに確認画面（HTML、200）を表示します。
 * @summary ログアウトエンドポイント (POST)
 */
export const endSessionPost = async (endSessionRequest, options) => {
    const formUrlEncoded = endSessionRequest === undefined ? undefined : (() => {
        const formUrlEncoded = new URLSearchParams();
        if (endSessionRequest?.id_token_hint !== undefined) {
            formUrlEncoded.append(`id_token_hint`, endSessionRequest.id_token_hint);
        }
        if (endSessionRequest?.logout_hint !== undefined) {
            formUrlEncoded.append(`logout_hint`, endSessionRequest.logout_hint);
        }
        if (endSessionRequest?.post_logout_redirect_uri !== undefined) {
            formUrlEncoded.append(`post_logout_redirect_uri`, endSessionRequest.post_logout_redirect_uri);
        }
        if (endSessionRequest?.client_id !== undefined) {
            formUrlEncoded.append(`client_id`, endSessionRequest.client_id);
        }
        if (endSessionRequest?.state !== undefined) {
            formUrlEncoded.append(`state`, endSessionRequest.state);
        }
        if (endSessionRequest?.ui_locales !== undefined) {
            formUrlEncoded.append(`ui_locales`, endSessionRequest.ui_locales);
        }
        return formUrlEncoded;
    })();
    const requestInit = {
        ...options,
        method: 'POST',
        headers: getHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' }, options?.headers)
    };
    if (formUrlEncoded === undefined) {
        delete requestInit.body;
    }
    else {
        requestInit.body = formUrlEncoded;
    }
    return authFetch(getEndSessionPostUrl(), requestInit, { "security": [] });
};
export const getListClientsUrl = (params) => {
    const normalizedParams = new URLSearchParams();
    Object.entries(params || {}).forEach(([key, value]) => {
        if (value !== undefined) {
            normalizedParams.append(key, value === null ? 'null' : String(value));
        }
    });
    const stringifiedParams = normalizedParams.toString();
    return stringifiedParams.length > 0 ? `/admin/clients?${stringifiedParams}` : `/admin/clients`;
};
/**
 * 登録済みの OAuth 2.0 クライアント一覧をページネーション付きで取得します。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 * @summary クライアント一覧取得
 */
export const listClients = async (params, options) => {
    return authFetch(getListClientsUrl(params), {
        ...options,
        method: 'GET'
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getCreateClientUrl = () => {
    return `/admin/clients`;
};
/**
 * 新しい OAuth 2.0 クライアントを登録します。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 *
 * **重要**: レスポンスに含まれる `client_secret` は一度しか表示されません。
 * 安全な場所に保存してください。
 *
 * `private_key_jwt` のクライアントは `jwks` で公開鍵を登録するか、`jwks_uri` で公開鍵の取得先を登録し、
 * `client_secret` は `null` になります。`jwks_uri` は登録時に一度取得して検証します。
 * **再認証**: この操作には、ログイン（アクセストークンの `auth_time`）から 900 秒以内のトークンが必要です。過ぎたトークンと `auth_time` の無いトークンには 401（`admin/reauthentication-required`）を返し、`WWW-Authenticate` に `realm="admin"`、`error="insufficient_user_authentication"`、`max_age="900"` を付けます（RFC 9470）。refresh しても `auth_time` は進まないので、`prompt=login` と `max_age` を付けてログインし直してください。社員として許可されない場合は 403 が先に返ります。この要求は段階的に有効にし、無効の間は 401 を返しません。
 * @summary クライアント登録
 */
export const createClient = async (adminClientCreateRequest, options) => {
    return authFetch(getCreateClientUrl(), {
        ...options,
        ...jsonRequestOptions('POST', adminClientCreateRequest, options?.headers)
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getGetClientUrl = (clientId) => {
    return `/admin/clients/${encodeURIComponent(String(clientId))}`;
};
/**
 * 指定された OAuth 2.0 クライアントの詳細情報を取得します。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 * @summary クライアント詳細取得
 */
export const getClient = async (clientId, options) => {
    return authFetch(getGetClientUrl(clientId), {
        ...options,
        method: 'GET'
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getUpdateClientUrl = (clientId) => {
    return `/admin/clients/${encodeURIComponent(String(clientId))}`;
};
/**
 * 指定された OAuth 2.0 クライアントの情報を更新します。
 * リクエストボディに含まれるフィールドのみが更新されます。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 * **再認証**: この操作には、ログイン（アクセストークンの `auth_time`）から 900 秒以内のトークンが必要です。過ぎたトークンと `auth_time` の無いトークンには 401（`admin/reauthentication-required`）を返し、`WWW-Authenticate` に `realm="admin"`、`error="insufficient_user_authentication"`、`max_age="900"` を付けます（RFC 9470）。refresh しても `auth_time` は進まないので、`prompt=login` と `max_age` を付けてログインし直してください。社員として許可されない場合は 403 が先に返ります。この要求は段階的に有効にし、無効の間は 401 を返しません。
 * @summary クライアント更新
 */
export const updateClient = async (clientId, adminClientUpdateRequest, options) => {
    return authFetch(getUpdateClientUrl(clientId), {
        ...options,
        ...jsonRequestOptions('PATCH', adminClientUpdateRequest, options?.headers)
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getDeleteClientUrl = (clientId) => {
    return `/admin/clients/${encodeURIComponent(String(clientId))}`;
};
/**
 * 指定された OAuth 2.0 クライアントを削除します。
 *
 * **警告**: この操作は取り消せません。このクライアントの設定に加えて、このクライアントに発行したリフレッシュトークン・認可コード・認可リクエスト・組織選択の記録（交換済み・処理済み・期限切れのものも含む）と、ユーザーの同意記録が削除されます。以後このクライアントではトークンを取得・更新できません。ユーザーのログイン状態（SSO セッション）と、他のクライアントに発行したトークンには影響しません。
 *
 * クライアントを削除すると、このクライアントに発行したアクセストークン（JWT の `client_id` がこのクライアント）は `/oauth/introspect` で `active: false` になります。`aud` が削除したクライアントの `client_id` であるトークンは、`/oauth/userinfo` と Admin / Organization API の audience 検査でも拒否されます。JWT 自体は失効しないため、introspection を使わずに署名と有効期限だけを検証するリソースサーバーでは、有効期限まで通ります。
 *
 * 一時的に止めたいだけなら、削除ではなく `PATCH /admin/clients/{client_id}` に `{"is_active": false}` を送って無効化してください。無効化している間も、このクライアントに発行したアクセストークンは introspection で `active: false` になり、有効に戻すと有効期限内のトークンは再び `active: true` になります。
 *
 * `client_id_metadata_url` が入っているクライアントは削除できません（422 `client-metadata-document-managed`）。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 * **再認証**: この操作には、ログイン（アクセストークンの `auth_time`）から 900 秒以内のトークンが必要です。過ぎたトークンと `auth_time` の無いトークンには 401（`admin/reauthentication-required`）を返し、`WWW-Authenticate` に `realm="admin"`、`error="insufficient_user_authentication"`、`max_age="900"` を付けます（RFC 9470）。refresh しても `auth_time` は進まないので、`prompt=login` と `max_age` を付けてログインし直してください。社員として許可されない場合は 403 が先に返ります。この要求は段階的に有効にし、無効の間は 401 を返しません。
 * @summary クライアント削除
 */
export const deleteClient = async (clientId, options) => {
    return authFetch(getDeleteClientUrl(clientId), {
        ...options,
        method: 'DELETE'
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getListOrganizationsUrl = (params) => {
    const normalizedParams = new URLSearchParams();
    Object.entries(params || {}).forEach(([key, value]) => {
        if (value !== undefined) {
            normalizedParams.append(key, value === null ? 'null' : String(value));
        }
    });
    const stringifiedParams = normalizedParams.toString();
    return stringifiedParams.length > 0 ? `/admin/organizations?${stringifiedParams}` : `/admin/organizations`;
};
/**
 * 登録済みの組織一覧をページネーション付きで取得します。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 * @summary 組織一覧取得
 */
export const listOrganizations = async (params, options) => {
    return authFetch(getListOrganizationsUrl(params), {
        ...options,
        method: 'GET'
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getCreateOrganizationUrl = () => {
    return `/admin/organizations`;
};
/**
 * 新しい組織を登録します。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 * **再認証**: この操作には、ログイン（アクセストークンの `auth_time`）から 900 秒以内のトークンが必要です。過ぎたトークンと `auth_time` の無いトークンには 401（`admin/reauthentication-required`）を返し、`WWW-Authenticate` に `realm="admin"`、`error="insufficient_user_authentication"`、`max_age="900"` を付けます（RFC 9470）。refresh しても `auth_time` は進まないので、`prompt=login` と `max_age` を付けてログインし直してください。社員として許可されない場合は 403 が先に返ります。この要求は段階的に有効にし、無効の間は 401 を返しません。
 * @summary 組織登録
 */
export const createOrganization = async (adminOrganizationCreateRequest, options) => {
    return authFetch(getCreateOrganizationUrl(), {
        ...options,
        ...jsonRequestOptions('POST', adminOrganizationCreateRequest, options?.headers)
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getGetOrganizationUrl = (organizationId) => {
    return `/admin/organizations/${encodeURIComponent(String(organizationId))}`;
};
/**
 * 指定された組織の詳細情報を取得します。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 * @summary 組織詳細取得
 */
export const getOrganization = async (organizationId, options) => {
    return authFetch(getGetOrganizationUrl(organizationId), {
        ...options,
        method: 'GET'
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getUpdateOrganizationUrl = (organizationId) => {
    return `/admin/organizations/${encodeURIComponent(String(organizationId))}`;
};
/**
 * 指定された組織の情報を更新します。
 * リクエストボディに含まれるフィールドのみが更新されます。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 * **再認証**: この操作には、ログイン（アクセストークンの `auth_time`）から 900 秒以内のトークンが必要です。過ぎたトークンと `auth_time` の無いトークンには 401（`admin/reauthentication-required`）を返し、`WWW-Authenticate` に `realm="admin"`、`error="insufficient_user_authentication"`、`max_age="900"` を付けます（RFC 9470）。refresh しても `auth_time` は進まないので、`prompt=login` と `max_age` を付けてログインし直してください。社員として許可されない場合は 403 が先に返ります。この要求は段階的に有効にし、無効の間は 401 を返しません。
 * @summary 組織更新
 */
export const updateOrganization = async (organizationId, adminOrganizationUpdateRequest, options) => {
    return authFetch(getUpdateOrganizationUrl(organizationId), {
        ...options,
        ...jsonRequestOptions('PATCH', adminOrganizationUpdateRequest, options?.headers)
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getListOrganizationMembersUrl = (organizationId, params) => {
    const normalizedParams = new URLSearchParams();
    Object.entries(params || {}).forEach(([key, value]) => {
        if (value !== undefined) {
            normalizedParams.append(key, value === null ? 'null' : String(value));
        }
    });
    const stringifiedParams = normalizedParams.toString();
    return stringifiedParams.length > 0 ? `/admin/organizations/${encodeURIComponent(String(organizationId))}/members?${stringifiedParams}` : `/admin/organizations/${encodeURIComponent(String(organizationId))}/members`;
};
/**
 * 指定された組織のメンバー一覧をページネーション付きで取得します。
 *
 * sort/filter/search パラメータでメンバーを絞り込めます。
 * `include_counts=true` を指定した場合のみ、フィルタ適用前のロール別/ドメイン分類別集計を含めます。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 * @summary 組織メンバー一覧取得
 */
export const listOrganizationMembers = async (organizationId, params, options) => {
    return authFetch(getListOrganizationMembersUrl(organizationId, params), {
        ...options,
        method: 'GET'
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getGetOrganizationMemberUrl = (organizationId, memberId) => {
    return `/admin/organizations/${encodeURIComponent(String(organizationId))}/members/${encodeURIComponent(String(memberId))}`;
};
/**
 * 指定された組織のメンバー 1 件を取得します。
 * 一覧と共通のフィールドに加え、メールアドレスの確認状態（`email_verified`）を返します。
 *
 * 削除やロール変更の途中にあるメンバーも返します。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 * @summary メンバー取得
 */
export const getOrganizationMember = async (organizationId, memberId, options) => {
    return authFetch(getGetOrganizationMemberUrl(organizationId, memberId), {
        ...options,
        method: 'GET'
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getUpdateOrganizationMemberRoleUrl = (organizationId, memberId) => {
    return `/admin/organizations/${encodeURIComponent(String(organizationId))}/members/${encodeURIComponent(String(memberId))}`;
};
/**
 * 指定された組織メンバーのロールを変更します。
 *
 * 変更可能なロール: `owner`, `admin`, `security_admin`, `member`
 *
 * **制約**:
 * - 組織内の最後の Owner のロールは変更できません（組織のロックアウト防止のため）。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 * **再認証**: この操作には、ログイン（アクセストークンの `auth_time`）から 900 秒以内のトークンが必要です。過ぎたトークンと `auth_time` の無いトークンには 401（`admin/reauthentication-required`）を返し、`WWW-Authenticate` に `realm="admin"`、`error="insufficient_user_authentication"`、`max_age="900"` を付けます（RFC 9470）。refresh しても `auth_time` は進まないので、`prompt=login` と `max_age` を付けてログインし直してください。社員として許可されない場合は 403 が先に返ります。この要求は段階的に有効にし、無効の間は 401 を返しません。
 * @summary メンバーロール変更
 */
export const updateOrganizationMemberRole = async (organizationId, memberId, adminOrganizationMemberUpdateRequest, options) => {
    return authFetch(getUpdateOrganizationMemberRoleUrl(organizationId, memberId), {
        ...options,
        ...jsonRequestOptions('PATCH', adminOrganizationMemberUpdateRequest, options?.headers)
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getRemoveOrganizationMemberUrl = (organizationId, memberId) => {
    return `/admin/organizations/${encodeURIComponent(String(organizationId))}/members/${encodeURIComponent(String(memberId))}`;
};
/**
 * 指定された組織からメンバーを削除します。
 *
 * 組織の最後の Owner は削除できません。
 * 削除対象のメンバーが組織内で唯一の Owner ロールを持つ場合、409 Conflict が返されます。
 * Admin / Security Admin / Member は最低人数制約なく削除可能です（Owner が Admin / Security Admin の業務を全て遂行できるため）。
 * IdP のディレクトリ同期で管理されているメンバーは削除できず、422（`member-directory-managed`）が返されます。IdP のディレクトリからユーザーを外してください。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 * **再認証**: この操作には、ログイン（アクセストークンの `auth_time`）から 900 秒以内のトークンが必要です。過ぎたトークンと `auth_time` の無いトークンには 401（`admin/reauthentication-required`）を返し、`WWW-Authenticate` に `realm="admin"`、`error="insufficient_user_authentication"`、`max_age="900"` を付けます（RFC 9470）。refresh しても `auth_time` は進まないので、`prompt=login` と `max_age` を付けてログインし直してください。社員として許可されない場合は 403 が先に返ります。この要求は段階的に有効にし、無効の間は 401 を返しません。
 * @summary メンバー削除
 */
export const removeOrganizationMember = async (organizationId, memberId, options) => {
    return authFetch(getRemoveOrganizationMemberUrl(organizationId, memberId), {
        ...options,
        method: 'DELETE'
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getListOrganizationInvitationsUrl = (organizationId, params) => {
    const normalizedParams = new URLSearchParams();
    Object.entries(params || {}).forEach(([key, value]) => {
        if (value !== undefined) {
            normalizedParams.append(key, value === null ? 'null' : String(value));
        }
    });
    const stringifiedParams = normalizedParams.toString();
    return stringifiedParams.length > 0 ? `/admin/organizations/${encodeURIComponent(String(organizationId))}/invitations?${stringifiedParams}` : `/admin/organizations/${encodeURIComponent(String(organizationId))}/invitations`;
};
/**
 * 指定された組織への招待一覧をページネーション付きで取得します。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 * @summary 招待一覧取得
 */
export const listOrganizationInvitations = async (organizationId, params, options) => {
    return authFetch(getListOrganizationInvitationsUrl(organizationId, params), {
        ...options,
        method: 'GET'
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getCreateOrganizationInvitationUrl = (organizationId) => {
    return `/admin/organizations/${encodeURIComponent(String(organizationId))}/invitations`;
};
/**
 * 指定された組織にメンバーを招待します。
 *
 * 招待メールが指定されたメールアドレスに送信されます。
 * 招待には有効期限があり、期限内に承認されない場合は自動的に失効します。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 * **再認証**: この操作には、ログイン（アクセストークンの `auth_time`）から 900 秒以内のトークンが必要です。過ぎたトークンと `auth_time` の無いトークンには 401（`admin/reauthentication-required`）を返し、`WWW-Authenticate` に `realm="admin"`、`error="insufficient_user_authentication"`、`max_age="900"` を付けます（RFC 9470）。refresh しても `auth_time` は進まないので、`prompt=login` と `max_age` を付けてログインし直してください。社員として許可されない場合は 403 が先に返ります。この要求は段階的に有効にし、無効の間は 401 を返しません。
 * @summary メンバー招待
 */
export const createOrganizationInvitation = async (organizationId, adminOrganizationInvitationCreateRequest, options) => {
    return authFetch(getCreateOrganizationInvitationUrl(organizationId), {
        ...options,
        ...jsonRequestOptions('POST', adminOrganizationInvitationCreateRequest, options?.headers)
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getRevokeOrganizationInvitationUrl = (organizationId, invitationId) => {
    return `/admin/organizations/${encodeURIComponent(String(organizationId))}/invitations/${encodeURIComponent(String(invitationId))}`;
};
/**
 * 指定された組織への招待を取り消します。
 *
 * pending状態の招待のみ取り消し可能です。
 * 既に承諾済み、期限切れ、または取消済みの招待は取り消せません。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 * **再認証**: この操作には、ログイン（アクセストークンの `auth_time`）から 900 秒以内のトークンが必要です。過ぎたトークンと `auth_time` の無いトークンには 401（`admin/reauthentication-required`）を返し、`WWW-Authenticate` に `realm="admin"`、`error="insufficient_user_authentication"`、`max_age="900"` を付けます（RFC 9470）。refresh しても `auth_time` は進まないので、`prompt=login` と `max_age` を付けてログインし直してください。社員として許可されない場合は 403 が先に返ります。この要求は段階的に有効にし、無効の間は 401 を返しません。
 * @summary 招待取消
 */
export const revokeOrganizationInvitation = async (organizationId, invitationId, options) => {
    return authFetch(getRevokeOrganizationInvitationUrl(organizationId, invitationId), {
        ...options,
        method: 'DELETE'
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getCreateAdminPortalSessionUrl = (organizationId) => {
    return `/admin/organizations/${encodeURIComponent(String(organizationId))}/admin-portal-sessions`;
};
/**
 * 指定された組織の WorkOS Admin Portal セッションを生成します。
 *
 * 生成されたポータル URL にIT管理者がアクセスすることで、
 * SSO接続の設定、ドメイン認証、監査ログの閲覧をセルフサービスで行えます。
 * ポータル URL は発行から5分間有効です。
 *
 * **認可**: `owner` または `security_admin` ロールが必要です。
 * 組織が無効（`is_active: false`）な場合は、ロールにかかわらず 403（`admin/membership-required`）を返します。
 * **再認証**: この操作には、ログイン（アクセストークンの `auth_time`）から 900 秒以内のトークンが必要です。過ぎたトークンと `auth_time` の無いトークンには 401（`admin/reauthentication-required`）を返し、`WWW-Authenticate` に `realm="admin"`、`error="insufficient_user_authentication"`、`max_age="900"` を付けます（RFC 9470）。refresh しても `auth_time` は進まないので、`prompt=login` と `max_age` を付けてログインし直してください。社員として許可されない場合は 403 が先に返ります。この要求は段階的に有効にし、無効の間は 401 を返しません。
 * @summary Admin Portal セッション生成
 */
export const createAdminPortalSession = async (organizationId, adminPortalSessionCreateRequest, options) => {
    return authFetch(getCreateAdminPortalSessionUrl(organizationId), {
        ...options,
        ...jsonRequestOptions('POST', adminPortalSessionCreateRequest, options?.headers)
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getGetOrganizationAuthenticationPolicyUrl = (organizationId) => {
    return `/admin/organizations/${encodeURIComponent(String(organizationId))}/authentication-policy`;
};
/**
 * 指定された組織の認証ポリシー（MFA を必須にするか）を取得します。
 *
 * 値は認証基盤からリクエストのたびに読み取ります。このサーバーには保存しません。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 * @summary 組織の認証ポリシー取得
 */
export const getOrganizationAuthenticationPolicy = async (organizationId, options) => {
    return authFetch(getGetOrganizationAuthenticationPolicyUrl(organizationId), {
        ...options,
        method: 'GET'
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getUpdateOrganizationAuthenticationPolicyUrl = (organizationId) => {
    return `/admin/organizations/${encodeURIComponent(String(organizationId))}/authentication-policy`;
};
/**
 * 指定された組織の認証ポリシー（MFA を必須にするか）を切り替えます。
 *
 * 値は認証基盤に書き込みます。このサーバーには保存しません。応答の `mfa_required` は認証基盤が確定した値です。
 *
 * MFA を必須にしても、既存のセッションと発行済みのトークンは失効しません。MFA が求められるのは、メンバーが次に
 * SSO 以外の方法でログイン（再認証を含む）したときです。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 * **再認証**: この操作には、ログイン（アクセストークンの `auth_time`）から 900 秒以内のトークンが必要です。過ぎたトークンと `auth_time` の無いトークンには 401（`admin/reauthentication-required`）を返し、`WWW-Authenticate` に `realm="admin"`、`error="insufficient_user_authentication"`、`max_age="900"` を付けます（RFC 9470）。refresh しても `auth_time` は進まないので、`prompt=login` と `max_age` を付けてログインし直してください。社員として許可されない場合は 403 が先に返ります。この要求は段階的に有効にし、無効の間は 401 を返しません。
 * @summary 組織の認証ポリシー更新
 */
export const updateOrganizationAuthenticationPolicy = async (organizationId, adminOrganizationAuthenticationPolicyUpdateRequest, options) => {
    return authFetch(getUpdateOrganizationAuthenticationPolicyUrl(organizationId), {
        ...options,
        ...jsonRequestOptions('PATCH', adminOrganizationAuthenticationPolicyUpdateRequest, options?.headers)
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getResetUserMfaUrl = () => {
    return `/admin/users/mfa-resets`;
};
/**
 * 指定したユーザーが登録している第 2 要素（認証アプリの TOTP）をすべて削除します。
 * 認証アプリを紛失した・機種を変えたなどで、本人が第 2 要素を使えなくなったときの復旧に使います。
 *
 * ユーザーはメールアドレスで指定します。照合するのは studio-auth が最後のログインで記録したメールアドレスで、
 * その後に IdP 側で変わったメールアドレスでは見つかりません。無効化されたユーザーも見つかりません。
 *
 * **注意**:
 * - 削除は取り消せません。本人は次のログインで第 2 要素を登録し直します（MFA を必須にしている組織では登録を求められます）。
 * - 登録を完了していない（未検証の）要素は削除の対象外です。未検証の要素はログインに影響しません。
 * - 既存のセッションとリフレッシュトークンは失効しません。
 * - 削除できた要素が 0 件でも成功として扱います。同じリクエストを再送すると、その時点で登録されている要素がすべて削除されます（初回の後に本人が登録し直した要素も含みます）。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 * **再認証**: この操作には、ログイン（アクセストークンの `auth_time`）から 900 秒以内のトークンが必要です。過ぎたトークンと `auth_time` の無いトークンには 401（`admin/reauthentication-required`）を返し、`WWW-Authenticate` に `realm="admin"`、`error="insufficient_user_authentication"`、`max_age="900"` を付けます（RFC 9470）。refresh しても `auth_time` は進まないので、`prompt=login` と `max_age` を付けてログインし直してください。社員として許可されない場合は 403 が先に返ります。この要求は段階的に有効にし、無効の間は 401 を返しません。
 * @summary ユーザーの MFA リセット
 */
export const resetUserMfa = async (adminUserMfaResetRequest, options) => {
    return authFetch(getResetUserMfaUrl(), {
        ...options,
        ...jsonRequestOptions('POST', adminUserMfaResetRequest, options?.headers)
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getResetUserMfaByIdUrl = (userId) => {
    return `/admin/users/${encodeURIComponent(String(userId))}/mfa-resets`;
};
/**
 * 指定したユーザーが登録している第 2 要素（認証アプリの TOTP）をすべて削除します。
 * 認証アプリを紛失した・機種を変えたなどで、本人が第 2 要素を使えなくなったときの復旧に使います。
 *
 * ユーザーは studio-auth のユーザー ID（トークンの `sub`）で指定します。第 2 要素の件数取得
 * （`GET /admin/users/{user_id}/second-factors`）と同じユーザーを指します。無効化されたユーザーは見つかりません。
 *
 * **注意**:
 * - 削除は取り消せません。本人は次のログインで第 2 要素を登録し直します（MFA を必須にしている組織では登録を求められます）。
 * - 登録を完了していない（未検証の）要素は削除の対象外です。未検証の要素はログインに影響しません。
 * - 既存のセッションとリフレッシュトークンは失効しません。
 * - 削除できた要素が 0 件でも成功として扱います。同じリクエストを再送すると、その時点で登録されている要素がすべて削除されます（初回の後に本人が登録し直した要素も含みます）。
 * - 第 2 要素の一覧または削除に失敗すると 500 を返します。一部の要素だけが削除されている場合があります。`retryable` が `true` なら同じリクエストを再送してください。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 * **再認証**: この操作には、ログイン（アクセストークンの `auth_time`）から 900 秒以内のトークンが必要です。過ぎたトークンと `auth_time` の無いトークンには 401（`admin/reauthentication-required`）を返し、`WWW-Authenticate` に `realm="admin"`、`error="insufficient_user_authentication"`、`max_age="900"` を付けます（RFC 9470）。refresh しても `auth_time` は進まないので、`prompt=login` と `max_age` を付けてログインし直してください。社員として許可されない場合は 403 が先に返ります。この要求は段階的に有効にし、無効の間は 401 を返しません。
 * @summary ユーザーの MFA リセット（ユーザー ID で指定）
 */
export const resetUserMfaById = async (userId, adminUserMfaResetByIdRequest, options) => {
    return authFetch(getResetUserMfaByIdUrl(userId), {
        ...options,
        ...jsonRequestOptions('POST', adminUserMfaResetByIdRequest, options?.headers)
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getGetUserSecondFactorsUrl = (userId) => {
    return `/admin/users/${encodeURIComponent(String(userId))}/second-factors`;
};
/**
 * 指定したユーザーが登録している第 2 要素（認証アプリの TOTP）の数を返します。ユーザーの MFA リセットの対象になる
 * 要素があるかを、実行する前に確かめるために使います。
 *
 * 値は認証基盤からリクエストのたびに読み取ります。返すのは件数だけで、要素の中身は返しません。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 * @summary ユーザーの第 2 要素の件数取得
 */
export const getUserSecondFactors = async (userId, options) => {
    return authFetch(getGetUserSecondFactorsUrl(userId), {
        ...options,
        method: 'GET'
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getGetMyOrganizationUrl = (organizationId) => {
    return `/organizations/${encodeURIComponent(String(organizationId))}`;
};
/**
 * 認証済みユーザーが所属する組織の詳細情報（name・display_name・状態フラグ等）を取得します。
 *
 * **認証**: ユーザーの Bearer トークン（OAuth アクセストークン）が必要です。
 * **認可**: リクエストユーザーが対象組織のメンバーであることが必要です（ロール不問）。
 * **トークンの組織**: アクセストークンの `org_id` がパスの `organization_id` と一致することが必要です。`org_id` が無い、または別の組織を指すトークンは、対象組織のメンバーであっても 403（`membership-required`）を返します。別の組織を操作するには、その組織向けに発行されたトークンを使ってください。
 * 組織が無効（`is_active: false`）な場合は、メンバーであっても同じ 403（`membership-required`）を返します。
 * @summary 自分が所属する組織情報取得（組織メンバー向け）
 */
export const getMyOrganization = async (organizationId, options) => {
    return authFetch(getGetMyOrganizationUrl(organizationId), {
        ...options,
        method: 'GET'
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getUpdateMyOrganizationUrl = (organizationId) => {
    return `/organizations/${encodeURIComponent(String(organizationId))}`;
};
/**
 * 組織の Owner / Admin / Security Admin が、自組織の `display_name` を更新します。
 *
 * user-facing 版は `display_name` のみ更新可能です。
 * `name` (slug) / `is_active` / `is_sso_enforced` は管理者専用エンドポイント
 * (`PATCH /admin/organizations/{organization_id}`) からのみ更新できます。
 *
 * **認証**: ユーザーの Bearer トークン（OAuth アクセストークン）が必要です。
 * **認可**: リクエストユーザーが対象組織の Owner / Admin / Security Admin のいずれかであることが必要です。
 * Member ロールは 403 を返します。
 * **トークンの組織**: アクセストークンの `org_id` がパスの `organization_id` と一致することが必要です。`org_id` が無い、または別の組織を指すトークンは、対象組織のメンバーであっても 403（`membership-required`）を返します。別の組織を操作するには、その組織向けに発行されたトークンを使ってください。
 * 組織が無効（`is_active: false`）な場合は、メンバーであっても同じ 403（`membership-required`）を返します。
 * @summary 自分が所属する組織情報更新（組織メンバー向け）
 */
export const updateMyOrganization = async (organizationId, organizationUpdateRequest, options) => {
    return authFetch(getUpdateMyOrganizationUrl(organizationId), {
        ...options,
        ...jsonRequestOptions('PATCH', organizationUpdateRequest, options?.headers)
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getSendInvitationUrl = (organizationId) => {
    return `/organizations/${encodeURIComponent(String(organizationId))}/invitations`;
};
/**
 * 組織の Owner または Admin が、自組織にメンバーを招待します。
 *
 * 招待メールが指定されたメールアドレスに送信されます。
 * 招待には有効期限があり、期限内に承認されない場合は自動的に失効します。
 *
 * **認証**: ユーザーの Bearer トークン（OAuth アクセストークン）が必要です。
 * **認可**: リクエストユーザーが対象組織の Owner または Admin であることが必要です。
 * **トークンの組織**: アクセストークンの `org_id` がパスの `organization_id` と一致することが必要です。`org_id` が無い、または別の組織を指すトークンは、対象組織のメンバーであっても 403（`membership-required`）を返します。別の組織を操作するには、その組織向けに発行されたトークンを使ってください。
 * 組織が無効（`is_active: false`）な場合は、メンバーであっても同じ 403（`membership-required`）を返します。
 * **再認証**: この操作には、ログイン（アクセストークンの `auth_time`）から 900 秒以内のトークンが必要です。過ぎたトークンと `auth_time` の無いトークンには 401（`organization/reauthentication-required`）を返し、`WWW-Authenticate` に `error="insufficient_user_authentication"` と `max_age="900"` を付けます（RFC 9470）。refresh しても `auth_time` は進まないので、`prompt=login` と `max_age` を付けてログインし直してください。ロールが足りない場合は 403 が先に返ります。この要求は段階的に有効にし、無効の間は 401 を返しません。
 *
 * **ロールの制約**:
 * - Owner は `owner`, `admin`, `security_admin`, `member` を指定可能
 * - Admin は `admin`, `security_admin`, `member` を指定可能（`owner` は不可 — 権限エスカレーション防止）
 * @summary 組織Adminによるメンバー招待
 */
export const sendInvitation = async (organizationId, organizationInvitationCreateRequest, options) => {
    return authFetch(getSendInvitationUrl(organizationId), {
        ...options,
        ...jsonRequestOptions('POST', organizationInvitationCreateRequest, options?.headers)
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getListInvitationsUrl = (organizationId, params) => {
    const normalizedParams = new URLSearchParams();
    Object.entries(params || {}).forEach(([key, value]) => {
        if (value !== undefined) {
            normalizedParams.append(key, value === null ? 'null' : String(value));
        }
    });
    const stringifiedParams = normalizedParams.toString();
    return stringifiedParams.length > 0 ? `/organizations/${encodeURIComponent(String(organizationId))}/invitations?${stringifiedParams}` : `/organizations/${encodeURIComponent(String(organizationId))}/invitations`;
};
/**
 * 組織の Owner または Admin が、自組織の保留中（未受諾・未失効・期限内）の招待をページネーション付きで取得します。
 *
 * 一覧に含まれるのは、リクエストユーザーのロールで招待できるロールの招待だけです（招待の作成と同じ規則）。
 * - Owner には `owner`, `admin`, `security_admin`, `member` の招待が含まれます
 * - Admin には `admin`, `security_admin`, `member` の招待が含まれます（`owner` の招待は含まれません）
 *
 * `meta.total` は絞り込み後の件数です。並びは作成の新しい順です。
 *
 * **認証**: ユーザーの Bearer トークン（OAuth アクセストークン）が必要です。
 * **認可**: リクエストユーザーが対象組織の Owner または Admin であることが必要です。
 * **トークンの組織**: アクセストークンの `org_id` がパスの `organization_id` と一致することが必要です。`org_id` が無い、または別の組織を指すトークンは、対象組織のメンバーであっても 403（`membership-required`）を返します。別の組織を操作するには、その組織向けに発行されたトークンを使ってください。
 * 組織が無効（`is_active: false`）な場合は、メンバーであっても同じ 403（`membership-required`）を返します。
 * @summary 保留中の招待一覧取得（組織メンバー向け）
 */
export const listInvitations = async (organizationId, params, options) => {
    return authFetch(getListInvitationsUrl(organizationId, params), {
        ...options,
        method: 'GET'
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getRevokeInvitationUrl = (organizationId, invitationId) => {
    return `/organizations/${encodeURIComponent(String(organizationId))}/invitations/${encodeURIComponent(String(invitationId))}`;
};
/**
 * 組織の Owner または Admin が、自組織の保留中の招待を取り消します。
 *
 * 取り消せるのは、リクエストユーザーのロールで招待できるロールの招待だけです（招待の作成と同じ規則）。
 * - Owner は `owner`, `admin`, `security_admin`, `member` の招待を取り消し可能
 * - Admin は `admin`, `security_admin`, `member` の招待を取り消し可能（`owner` の招待は 403、`invitation-revocation-not-permitted`）
 *
 * ロールの判定は招待の状態より先に行うため、取り消せないロールの招待は状態によらず 403 を返します。
 *
 * **認証**: ユーザーの Bearer トークン（OAuth アクセストークン）が必要です。
 * **認可**: リクエストユーザーが対象組織の Owner または Admin であることが必要です。
 * **トークンの組織**: アクセストークンの `org_id` がパスの `organization_id` と一致することが必要です。`org_id` が無い、または別の組織を指すトークンは、対象組織のメンバーであっても 403（`membership-required`）を返します。別の組織を操作するには、その組織向けに発行されたトークンを使ってください。
 * 組織が無効（`is_active: false`）な場合は、メンバーであっても同じ 403（`membership-required`）を返します。
 * @summary 招待取消（組織メンバー向け）
 */
export const revokeInvitation = async (organizationId, invitationId, options) => {
    return authFetch(getRevokeInvitationUrl(organizationId, invitationId), {
        ...options,
        method: 'DELETE'
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getListMembersUrl = (organizationId, params) => {
    const normalizedParams = new URLSearchParams();
    Object.entries(params || {}).forEach(([key, value]) => {
        if (value !== undefined) {
            normalizedParams.append(key, value === null ? 'null' : String(value));
        }
    });
    const stringifiedParams = normalizedParams.toString();
    return stringifiedParams.length > 0 ? `/organizations/${encodeURIComponent(String(organizationId))}/members?${stringifiedParams}` : `/organizations/${encodeURIComponent(String(organizationId))}/members`;
};
/**
 * 組織メンバー自身が、自分の所属組織のメンバー一覧をページネーション付きで取得します。
 *
 * sort/filter/search パラメータでメンバーを絞り込めます。
 * `include_counts=true` を指定した場合のみ、フィルタ適用前のロール別/ドメイン分類別集計を含めます。
 *
 * **認証**: ユーザーの Bearer トークン（OAuth アクセストークン）が必要です。
 * **認可**: リクエストユーザーが対象組織のメンバーであることが必要です（ロール不問）。
 * **トークンの組織**: アクセストークンの `org_id` がパスの `organization_id` と一致することが必要です。`org_id` が無い、または別の組織を指すトークンは、対象組織のメンバーであっても 403（`membership-required`）を返します。別の組織を操作するには、その組織向けに発行されたトークンを使ってください。
 * 組織が無効（`is_active: false`）な場合は、メンバーであっても同じ 403（`membership-required`）を返します。
 * @summary 組織メンバー一覧取得（組織メンバー向け）
 */
export const listMembers = async (organizationId, params, options) => {
    return authFetch(getListMembersUrl(organizationId, params), {
        ...options,
        method: 'GET'
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getGetMemberMeUrl = (organizationId) => {
    return `/organizations/${encodeURIComponent(String(organizationId))}/members/me`;
};
/**
 * 認証済みユーザー自身の組織メンバー情報（ロール・アバター・最終アクセス・ドメイン分類等）と、この組織で自分にできること（`capabilities`）を取得します。
 *
 * **認証**: ユーザーの Bearer トークン（OAuth アクセストークン）が必要です。
 * **認可**: リクエストユーザーが対象組織のメンバーであることが必要です（ロール不問）。
 * **トークンの組織**: アクセストークンの `org_id` がパスの `organization_id` と一致することが必要です。`org_id` が無い、または別の組織を指すトークンは、対象組織のメンバーであっても 403（`membership-required`）を返します。別の組織を操作するには、その組織向けに発行されたトークンを使ってください。
 * 組織が無効（`is_active: false`）な場合は、メンバーであっても同じ 403（`membership-required`）を返します。
 * @summary 自分自身の組織メンバー情報取得（組織メンバー向け）
 */
export const getMemberMe = async (organizationId, options) => {
    return authFetch(getGetMemberMeUrl(organizationId), {
        ...options,
        method: 'GET'
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getGetMemberUrl = (organizationId, memberId) => {
    return `/organizations/${encodeURIComponent(String(organizationId))}/members/${encodeURIComponent(String(memberId))}`;
};
/**
 * 組織の Owner / Admin が、自組織のメンバー 1 件を取得します。
 * 一覧と共通のフィールドに加え、メールアドレスの確認状態（`email_verified`）を返します。
 *
 * 削除やロール変更の途中にあるメンバーも返します。
 *
 * **認証**: ユーザーの Bearer トークン（OAuth アクセストークン）が必要です。
 * **認可**: リクエストユーザーが対象組織の Owner または Admin であることが必要です（メンバー削除と同じ）。
 * Security Admin / Member は 403 を返します（`member-management-required`）。
 * **トークンの組織**: アクセストークンの `org_id` がパスの `organization_id` と一致することが必要です。`org_id` が無い、または別の組織を指すトークンは、対象組織のメンバーであっても 403（`membership-required`）を返します。別の組織を操作するには、その組織向けに発行されたトークンを使ってください。
 * 組織が無効（`is_active: false`）な場合は、メンバーであっても同じ 403（`membership-required`）を返します。
 * @summary メンバー取得（組織メンバー向け）
 */
export const getMember = async (organizationId, memberId, options) => {
    return authFetch(getGetMemberUrl(organizationId, memberId), {
        ...options,
        method: 'GET'
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getUpdateMemberRoleUrl = (organizationId, memberId) => {
    return `/organizations/${encodeURIComponent(String(organizationId))}/members/${encodeURIComponent(String(memberId))}`;
};
/**
 * 組織のメンバーが、自組織のメンバーのロールを変更します。
 *
 * 変更可能なロール: `owner`, `admin`, `security_admin`, `member`
 *
 * **認証**: ユーザーの Bearer トークン（OAuth アクセストークン）が必要です。
 * **認可**: リクエストユーザーが対象組織のメンバーであることが必要です。実際に許可される操作はターゲットによって分岐します。
 * **トークンの組織**: アクセストークンの `org_id` がパスの `organization_id` と一致することが必要です。`org_id` が無い、または別の組織を指すトークンは、対象組織のメンバーであっても 403（`membership-required`）を返します。別の組織を操作するには、その組織向けに発行されたトークンを使ってください。
 * 組織が無効（`is_active: false`）な場合は、メンバーであっても同じ 403（`membership-required`）を返します。
 * **再認証**: 他メンバーのロールを別のロールに変える場合は、ログイン（アクセストークンの `auth_time`）から 900 秒以内のトークンが必要です。過ぎたトークンと `auth_time` の無いトークンには 401（`organization/reauthentication-required`）を返し、`WWW-Authenticate` に `error="insufficient_user_authentication"` と `max_age="900"` を付けます（RFC 9470）。refresh しても `auth_time` は進まないので、`prompt=login` と `max_age` を付けてログインし直してください。ロールが足りない場合は 403 が先に返ります。この要求は段階的に有効にし、無効の間は 401 を返しません。
 *
 * - **他メンバーのロール変更**: リクエストユーザーが Owner であることが必要です。
 *   Owner 以外のロール（Admin / Security Admin / Member）が他メンバーを対象にした場合は 403 を返します（`owner-required`）。
 * - **自分自身のロール変更**: 任意のロールから「厳密な降格」のみ許可されます。
 *   ロールの partial order は Owner > Admin > Member、Owner > Security Admin > Member であり、
 *   Admin と Security Admin は権限集合が重ならないため横移動も拒否されます。
 *   昇格や横移動を要求した場合は 422 を返します（`self-role-change-must-be-downgrade`）。
 *   同じロールを指定した場合は冪等に 200 を返します。
 *
 * **制約**:
 * - 組織内の最後の Owner のロールは変更できません（ロックアウト防止のため、409）。
 *   自分自身を降格しようとした場合も、自分が最後の Owner であればこのガードで弾かれます。
 * @summary メンバーロール変更（組織メンバー向け）
 */
export const updateMemberRole = async (organizationId, memberId, organizationMemberUpdateRequest, options) => {
    return authFetch(getUpdateMemberRoleUrl(organizationId, memberId), {
        ...options,
        ...jsonRequestOptions('PATCH', organizationMemberUpdateRequest, options?.headers)
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getRemoveMemberUrl = (organizationId, memberId) => {
    return `/organizations/${encodeURIComponent(String(organizationId))}/members/${encodeURIComponent(String(memberId))}`;
};
/**
 * 組織の Owner / Admin が、自組織のメンバーを削除します。
 *
 * **認証**: ユーザーの Bearer トークン（OAuth アクセストークン）が必要です。
 * **認可**: リクエストユーザーが対象組織の Owner または Admin であることが必要です。
 * Security Admin / Member は 403 を返します（ロール変更エンドポイント [PATCH] が Owner のみであるのに対し、削除は Owner / Admin の両方に開放されています）。
 * **トークンの組織**: アクセストークンの `org_id` がパスの `organization_id` と一致することが必要です。`org_id` が無い、または別の組織を指すトークンは、対象組織のメンバーであっても 403（`membership-required`）を返します。別の組織を操作するには、その組織向けに発行されたトークンを使ってください。
 * 組織が無効（`is_active: false`）な場合は、メンバーであっても同じ 403（`membership-required`）を返します。
 * **再認証**: 削除するメンバーのロールが `member` 以外の場合は、ログイン（アクセストークンの `auth_time`）から 900 秒以内のトークンが必要です。過ぎたトークンと `auth_time` の無いトークンには 401（`organization/reauthentication-required`）を返し、`WWW-Authenticate` に `error="insufficient_user_authentication"` と `max_age="900"` を付けます（RFC 9470）。refresh しても `auth_time` は進まないので、`prompt=login` と `max_age` を付けてログインし直してください。ロールが足りない場合は 403 が先に返ります。この要求は段階的に有効にし、無効の間は 401 を返しません。
 *
 * **制約**:
 * - 自分自身を削除することはできません（409、`cannot-delete-self`）。脱退フローは別エンドポイントで提供する想定です。
 * - 組織内の最後の Owner は削除できません（ロックアウト防止のため、409、`last-owner-cannot-be-removed`）。
 * - Admin / Security Admin / Member は最低人数制約なく削除可能です（Owner が Admin / Security Admin の業務を全て遂行できるため）。
 * - IdP のディレクトリ同期で管理されているメンバーは削除できません（422、`member-directory-managed`）。IdP のディレクトリからユーザーを外してください。
 * @summary メンバー削除（組織メンバー向け）
 */
export const removeMember = async (organizationId, memberId, options) => {
    return authFetch(getRemoveMemberUrl(organizationId, memberId), {
        ...options,
        method: 'DELETE'
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getCreateMyAdminPortalSessionUrl = (organizationId) => {
    return `/organizations/${encodeURIComponent(String(organizationId))}/admin-portal-sessions`;
};
/**
 * 認証済みユーザーが所属する組織の WorkOS Admin Portal セッションを生成します。
 *
 * 生成されたポータル URL にアクセスすることで、
 * SSO接続の設定、ドメイン認証、監査ログの閲覧をセルフサービスで行えます。
 * ポータル URL は発行から5分間有効です。
 *
 * **認証**: ユーザーの Bearer トークン（OAuth アクセストークン）が必要です。
 * **認可**: リクエストユーザーが対象組織の Owner / Security Admin のいずれかであることが必要です。
 * Admin / Member ロールは 403 を返します。
 * **トークンの組織**: アクセストークンの `org_id` がパスの `organization_id` と一致することが必要です。`org_id` が無い、または別の組織を指すトークンは、対象組織のメンバーであっても 403（`membership-required`）を返します。別の組織を操作するには、その組織向けに発行されたトークンを使ってください。
 * **再認証**: この操作には、ログイン（アクセストークンの `auth_time`）から 900 秒以内のトークンが必要です。過ぎたトークンと `auth_time` の無いトークンには 401（`organization/reauthentication-required`）を返し、`WWW-Authenticate` に `error="insufficient_user_authentication"` と `max_age="900"` を付けます（RFC 9470）。refresh しても `auth_time` は進まないので、`prompt=login` と `max_age` を付けてログインし直してください。ロールが足りない場合は 403 が先に返ります。この要求は段階的に有効にし、無効の間は 401 を返しません。
 * 組織が無効（`is_active: false`）な場合は、メンバーであっても同じ 403（`membership-required`）を返します。
 * @summary 自組織のAdmin Portal セッション生成（組織メンバー向け）
 */
export const createMyAdminPortalSession = async (organizationId, adminPortalSessionCreateRequest, options) => {
    return authFetch(getCreateMyAdminPortalSessionUrl(organizationId), {
        ...options,
        ...jsonRequestOptions('POST', adminPortalSessionCreateRequest, options?.headers)
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getGetMyOrganizationAuthenticationPolicyUrl = (organizationId) => {
    return `/organizations/${encodeURIComponent(String(organizationId))}/authentication-policy`;
};
/**
 * 認証済みユーザーが所属する組織の認証ポリシー（MFA を必須にするか）を取得します。
 *
 * 値は認証基盤からリクエストのたびに読み取ります。このサーバーには保存しません。
 *
 * **認証**: ユーザーの Bearer トークン（OAuth アクセストークン）が必要です。
 * **認可**: リクエストユーザーが対象組織の Owner / Security Admin のいずれかであることが必要です。
 * Admin / Member ロールは 403 を返します。
 * **トークンの組織**: アクセストークンの `org_id` がパスの `organization_id` と一致することが必要です。`org_id` が無い、または別の組織を指すトークンは、対象組織のメンバーであっても 403（`membership-required`）を返します。別の組織を操作するには、その組織向けに発行されたトークンを使ってください。
 * 組織が無効（`is_active: false`）な場合は、メンバーであっても同じ 403（`membership-required`）を返します。
 * @summary 自組織の認証ポリシー取得（組織メンバー向け）
 */
export const getMyOrganizationAuthenticationPolicy = async (organizationId, options) => {
    return authFetch(getGetMyOrganizationAuthenticationPolicyUrl(organizationId), {
        ...options,
        method: 'GET'
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getUpdateMyOrganizationAuthenticationPolicyUrl = (organizationId) => {
    return `/organizations/${encodeURIComponent(String(organizationId))}/authentication-policy`;
};
/**
 * 認証済みユーザーが所属する組織の認証ポリシー（MFA を必須にするか）を切り替えます。
 *
 * 値は認証基盤に書き込みます。このサーバーには保存しません。応答の `mfa_required` は認証基盤が確定した値です。
 *
 * MFA を必須にしても、既存のセッションと発行済みのトークンは失効しません。MFA が求められるのは、メンバーが次に
 * SSO 以外の方法でログイン（再認証を含む）したときです。
 *
 * **認証**: ユーザーの Bearer トークン（OAuth アクセストークン）が必要です。
 * **認可**: リクエストユーザーが対象組織の Owner / Security Admin のいずれかであることが必要です。
 * Admin / Member ロールは 403 を返します。
 * **トークンの組織**: アクセストークンの `org_id` がパスの `organization_id` と一致することが必要です。`org_id` が無い、または別の組織を指すトークンは、対象組織のメンバーであっても 403（`membership-required`）を返します。別の組織を操作するには、その組織向けに発行されたトークンを使ってください。
 * 組織が無効（`is_active: false`）な場合は、メンバーであっても同じ 403（`membership-required`）を返します。
 * **再認証**: この操作には、ログイン（アクセストークンの `auth_time`）から 900 秒以内のトークンが必要です。過ぎたトークンと `auth_time` の無いトークンには 401（`organization/reauthentication-required`）を返し、`WWW-Authenticate` に `error="insufficient_user_authentication"` と `max_age="900"` を付けます（RFC 9470）。refresh しても `auth_time` は進まないので、`prompt=login` と `max_age` を付けてログインし直してください。ロールが足りない場合は 403 が先に返ります。この要求は段階的に有効にし、無効の間は 401 を返しません。
 * @summary 自組織の認証ポリシー更新（組織メンバー向け）
 */
export const updateMyOrganizationAuthenticationPolicy = async (organizationId, organizationAuthenticationPolicyUpdateRequest, options) => {
    return authFetch(getUpdateMyOrganizationAuthenticationPolicyUrl(organizationId), {
        ...options,
        ...jsonRequestOptions('PATCH', organizationAuthenticationPolicyUpdateRequest, options?.headers)
    }, { "security": [{ "BearerAuth": [] }] });
};
export const getCheckSsoEnforcementUrl = (params) => {
    const normalizedParams = new URLSearchParams();
    Object.entries(params || {}).forEach(([key, value]) => {
        if (value !== undefined) {
            normalizedParams.append(key, value === null ? 'null' : String(value));
        }
    });
    const stringifiedParams = normalizedParams.toString();
    return stringifiedParams.length > 0 ? `/api/sso-enforcement/check?${stringifiedParams}` : `/api/sso-enforcement/check`;
};
/**
 * リソースサーバーが、指定されたメールアドレスまたはユーザーIDに対して
 * SSO 強制が適用されているかを問い合わせるエンドポイント。
 *
 * **認証方式**:
 * - HTTP Basic 認証 (`Authorization: Basic`) でクライアント認証が必須
 * - RFC 6749 Section 2.3.1 に従い、`client_id:client_secret` を Base64 エンコードして送信
 *
 * **パラメータ**:
 * - `email` または `sub` の少なくとも一方を指定する必要があります
 * - 両方指定された場合は `email` が優先されます
 * - `sub` が指定されたがユーザーが見つからない場合は `enforced: false` が返されます
 *
 * **判定の対象**:
 * - 判定するのは組織の設定です。認証したクライアントは判定に入らず、どのクライアントの資格情報で呼んでも同じ答えが返ります
 * - そのユーザーが直前に SSO でログインしたかは返しません
 * @summary SSO 強制判定エンドポイント
 */
export const checkSsoEnforcement = async (params, options) => {
    return authFetch(getCheckSsoEnforcementUrl(params), {
        ...options,
        method: 'GET'
    }, { "security": [{ "ClientBasicAuth": [] }] });
};
//# sourceMappingURL=sdk.js.map