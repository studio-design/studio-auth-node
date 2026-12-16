import { type Client, type ClientMeta, type Options as Options2, type RequestResult, type TDataShape } from './client';
import type { CheckSsoEnforcementData, CheckSsoEnforcementErrors, CheckSsoEnforcementResponses, CreateAdminPortalSessionData, CreateAdminPortalSessionErrors, CreateAdminPortalSessionResponses, CreateClientData, CreateClientErrors, CreateClientResponses, CreateMyAdminPortalSessionData, CreateMyAdminPortalSessionErrors, CreateMyAdminPortalSessionResponses, CreateOrganizationData, CreateOrganizationErrors, CreateOrganizationInvitationData, CreateOrganizationInvitationErrors, CreateOrganizationInvitationResponses, CreateOrganizationResponses, DeleteClientData, DeleteClientErrors, DeleteClientResponses, EndSessionData, EndSessionErrors, EndSessionPostData, EndSessionPostErrors, EndSessionPostResponses, EndSessionResponses, GetClientData, GetClientErrors, GetClientResponses, GetHealthStatusData, GetHealthStatusErrors, GetHealthStatusResponses, GetJwksData, GetJwksErrors, GetJwksResponses, GetMemberData, GetMemberErrors, GetMemberMeData, GetMemberMeErrors, GetMemberMeResponses, GetMemberResponses, GetMyOrganizationAuthenticationPolicyData, GetMyOrganizationAuthenticationPolicyErrors, GetMyOrganizationAuthenticationPolicyResponses, GetMyOrganizationData, GetMyOrganizationErrors, GetMyOrganizationResponses, GetOAuthAuthorizationServerMetadataData, GetOAuthAuthorizationServerMetadataErrors, GetOAuthAuthorizationServerMetadataResponses, GetOpenIdConfigurationData, GetOpenIdConfigurationErrors, GetOpenIdConfigurationResponses, GetOrganizationAuthenticationPolicyData, GetOrganizationAuthenticationPolicyErrors, GetOrganizationAuthenticationPolicyResponses, GetOrganizationData, GetOrganizationErrors, GetOrganizationMemberData, GetOrganizationMemberErrors, GetOrganizationMemberResponses, GetOrganizationResponses, GetServiceInfoData, GetServiceInfoErrors, GetServiceInfoResponses, GetUserinfoData, GetUserinfoErrors, GetUserinfoResponses, GetUserSecondFactorsData, GetUserSecondFactorsErrors, GetUserSecondFactorsResponses, HandleIdpCallbackData, HandleIdpCallbackErrors, InitiateAuthorizationData, InitiateAuthorizationErrors, IntrospectTokenData, IntrospectTokenErrors, IntrospectTokenResponses, IssueTokensData, IssueTokensErrors, IssueTokensResponses, ListClientsData, ListClientsErrors, ListClientsResponses, ListInvitationsData, ListInvitationsErrors, ListInvitationsResponses, ListMembersData, ListMembersErrors, ListMembersResponses, ListOrganizationInvitationsData, ListOrganizationInvitationsErrors, ListOrganizationInvitationsResponses, ListOrganizationMembersData, ListOrganizationMembersErrors, ListOrganizationMembersResponses, ListOrganizationsData, ListOrganizationsErrors, ListOrganizationsResponses, PostUserinfoData, PostUserinfoErrors, PostUserinfoResponses, RemoveMemberData, RemoveMemberErrors, RemoveMemberResponses, RemoveOrganizationMemberData, RemoveOrganizationMemberErrors, RemoveOrganizationMemberResponses, ResetUserMfaByIdData, ResetUserMfaByIdErrors, ResetUserMfaByIdResponses, ResetUserMfaData, ResetUserMfaErrors, ResetUserMfaResponses, RevokeInvitationData, RevokeInvitationErrors, RevokeInvitationResponses, RevokeOrganizationInvitationData, RevokeOrganizationInvitationErrors, RevokeOrganizationInvitationResponses, RevokeTokenData, RevokeTokenErrors, RevokeTokenResponses, SendInvitationData, SendInvitationErrors, SendInvitationResponses, UpdateClientData, UpdateClientErrors, UpdateClientResponses, UpdateMemberRoleData, UpdateMemberRoleErrors, UpdateMemberRoleResponses, UpdateMyOrganizationAuthenticationPolicyData, UpdateMyOrganizationAuthenticationPolicyErrors, UpdateMyOrganizationAuthenticationPolicyResponses, UpdateMyOrganizationData, UpdateMyOrganizationErrors, UpdateMyOrganizationResponses, UpdateOrganizationAuthenticationPolicyData, UpdateOrganizationAuthenticationPolicyErrors, UpdateOrganizationAuthenticationPolicyResponses, UpdateOrganizationData, UpdateOrganizationErrors, UpdateOrganizationMemberRoleData, UpdateOrganizationMemberRoleErrors, UpdateOrganizationMemberRoleResponses, UpdateOrganizationResponses } from './types.gen';
export type Options<TData extends TDataShape = TDataShape, ThrowOnError extends boolean = boolean, TResponse = unknown> = Options2<TData, ThrowOnError, TResponse> & {
    /**
     * You can provide a client instance returned by `createClient()` instead of
     * individual options. This might be also useful if you want to implement a
     * custom client.
     */
    client?: Client;
    /**
     * You can pass arbitrary values through the `meta` object. This can be
     * used to access values that aren't defined as part of the SDK function.
     */
    meta?: keyof ClientMeta extends never ? Record<string, unknown> : ClientMeta;
};
/**
 * サービス情報
 *
 * サービス名と OpenID Connect Discovery エンドポイントへのリンクを返します。
 */
export declare const getServiceInfo: <ThrowOnError extends boolean = false>(options?: Options<GetServiceInfoData, ThrowOnError>) => RequestResult<GetServiceInfoResponses, GetServiceInfoErrors, ThrowOnError>;
/**
 * OpenID Connect Discovery
 *
 * OpenID Connect Discovery 1.0 に準拠したプロバイダーメタデータを返します。
 *
 * クライアントはこのエンドポイントを使用して、認可サーバーのエンドポイント URL、
 * サポートする機能、公開鍵の場所などを自動的に検出できます。
 *
 * **レスポンスのキャッシュ**:
 * このエンドポイントのレスポンスは変更頻度が低いため、
 * 適切な期間キャッシュすることを推奨します。
 */
export declare const getOpenIdConfiguration: <ThrowOnError extends boolean = false>(options?: Options<GetOpenIdConfigurationData, ThrowOnError>) => RequestResult<GetOpenIdConfigurationResponses, GetOpenIdConfigurationErrors, ThrowOnError>;
/**
 * OAuth 2.0 Authorization Server Metadata
 *
 * RFC 8414 の認可サーバメタデータを返します。issuer にパスが無いため、
 * パスは `/.well-known/oauth-authorization-server` です (RFC 8414 Section 3)。
 *
 * 内容は `/.well-known/openid-configuration` と同じです。
 */
export declare const getOAuthAuthorizationServerMetadata: <ThrowOnError extends boolean = false>(options?: Options<GetOAuthAuthorizationServerMetadataData, ThrowOnError>) => RequestResult<GetOAuthAuthorizationServerMetadataResponses, GetOAuthAuthorizationServerMetadataErrors, ThrowOnError>;
/**
 * ヘルスチェック
 *
 * サービスの稼働状況を確認するためのヘルスチェックエンドポイントです。
 */
export declare const getHealthStatus: <ThrowOnError extends boolean = false>(options?: Options<GetHealthStatusData, ThrowOnError>) => RequestResult<GetHealthStatusResponses, GetHealthStatusErrors, ThrowOnError>;
/**
 * JSON Web Key Set の取得
 *
 * JSON Web Key Set (JWKS) を返します (RFC 7517)。
 *
 * クライアントはこのエンドポイントから公開鍵を取得し、
 * ID トークンの署名を検証します。
 *
 * **キャッシュについて**:
 * - レスポンスには Cache-Control ヘッダーが含まれます
 * - クライアントは指定された期間キャッシュすることを推奨します
 * - 鍵のローテーション時は新しい鍵が追加されます
 */
export declare const getJwks: <ThrowOnError extends boolean = false>(options?: Options<GetJwksData, ThrowOnError>) => RequestResult<GetJwksResponses, GetJwksErrors, ThrowOnError>;
/**
 * 認可フローの開始
 *
 * OAuth 2.0 Authorization Code フロー (RFC 6749) + PKCE (RFC 7636) を開始します。
 *
 * ユーザーをWorkOS Hosted AuthUIにリダイレクトし、認証・認可を行います。
 */
export declare const initiateAuthorization: <ThrowOnError extends boolean = false>(options: Options<InitiateAuthorizationData, ThrowOnError>) => RequestResult<unknown, InitiateAuthorizationErrors, ThrowOnError>;
/**
 * IdP コールバック処理
 *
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
 * 5. 能動認証時刻を `max_age` とセッションの全体上限の小さい方で検証（不足なら upstream セッションの終了を試みて `login_required`、検証不能なら `server_error`）
 * 6. IdP が組織を返さないログインで `/oauth/authorize` に組織が指定されていた場合: active メンバーシップを検証（非メンバーなら `access_denied`）
 * 7. それ以外は独自の認可コードを発行
 * 8. クライアントの redirect_uri へ認可コード付きでリダイレクト
 */
export declare const handleIdpCallback: <ThrowOnError extends boolean = false>(options?: Options<HandleIdpCallbackData, ThrowOnError>) => RequestResult<unknown, HandleIdpCallbackErrors, ThrowOnError>;
/**
 * トークンエンドポイント
 *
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
 */
export declare const issueTokens: <ThrowOnError extends boolean = false>(options: Options<IssueTokensData, ThrowOnError>) => RequestResult<IssueTokensResponses, IssueTokensErrors, ThrowOnError>;
/**
 * ユーザー情報の取得
 *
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
 */
export declare const getUserinfo: <ThrowOnError extends boolean = false>(options?: Options<GetUserinfoData, ThrowOnError>) => RequestResult<GetUserinfoResponses, GetUserinfoErrors, ThrowOnError>;
/**
 * ユーザー情報の取得 (POST)
 *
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
 */
export declare const postUserinfo: <ThrowOnError extends boolean = false>(options?: Options<PostUserinfoData, ThrowOnError>) => RequestResult<PostUserinfoResponses, PostUserinfoErrors, ThrowOnError>;
/**
 * トークン無効化エンドポイント
 *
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
 * サーバー側に失効の記録を持たないため、送信しても HTTP 200 が返るだけで無効にはなりません
 * （RFC 7009 Section 2 が SHOULD とするアクセストークンの失効を本サーバーは支援しておらず、
 * Section 2.2.1 の `unsupported_token_type` エラーも返しません）
 * - リフレッシュトークンを無効化しても、既に発行済みのアクセストークンは無効化されません。
 * ログアウト時はクライアント側で保持しているアクセストークンを破棄してください
 */
export declare const revokeToken: <ThrowOnError extends boolean = false>(options: Options<RevokeTokenData, ThrowOnError>) => RequestResult<RevokeTokenResponses, RevokeTokenErrors, ThrowOnError>;
/**
 * トークンイントロスペクションエンドポイント
 *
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
 * トークンの `sub` に対応するユーザーの無効化（オフボーディング）は反映されます。発行先クライアントの削除・無効化も反映されます
 * - 認可サーバーは、リソースサーバーに応じて返却するスコープ情報を制限する場合があります
 * - レスポンスをキャッシュする場合、トークンの有効期限（`exp`）を考慮してください
 * - `org_id` / `sso_enforced` は RFC 7662 Section 2.2 の拡張クレームで、組織についての値を返します（`sso_enforced` はトークンの認証方式を表しません。詳細はレスポンスの schema を参照）
 */
export declare const introspectToken: <ThrowOnError extends boolean = false>(options: Options<IntrospectTokenData, ThrowOnError>) => RequestResult<IntrospectTokenResponses, IntrospectTokenErrors, ThrowOnError>;
/**
 * ログアウトエンドポイント
 *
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
 * 一致しない場合は、セッションを終了せずに確認画面（HTML、200）を表示する
 * （[RP-Initiated Logout 1.0 §2](https://openid.net/specs/openid-connect-rpinitiated-1_0.html#RPLogout)）。
 * 確認後は 4 以降に進む
 * 4. OP でのユーザーセッションを終了する。ただし `id_token_hint` が期限切れで、その `sid` のセッションが既に
 * 終わっている場合は、何も終了しない（refresh token も WorkOS のセッションも失効させない）。
 * このときもエラーにはせず、5・6 に進む
 * （[RP-Initiated Logout 1.0 §4](https://openid.net/specs/openid-connect-rpinitiated-1_0.html#ValidationAndErrorHandling)）
 * 5. `post_logout_redirect_uri` が有効な場合、そこへリダイレクト
 * 6. リダイレクト URI が指定されていない場合、ログアウト完了画面を表示
 *
 * **注意事項**:
 * - `post_logout_redirect_uri` は事前にクライアント登録時に許可リストに登録されている必要があります
 * - 確認画面を出さずにログアウトするには、ログイン中のセッションで発行された ID トークンを `id_token_hint` に
 * 渡してください（有効期限切れでも可。`id_token_hint` の説明を参照）
 */
export declare const endSession: <ThrowOnError extends boolean = false>(options?: Options<EndSessionData, ThrowOnError>) => RequestResult<EndSessionResponses, EndSessionErrors, ThrowOnError>;
/**
 * ログアウトエンドポイント (POST)
 *
 * [OpenID Connect RP-Initiated Logout 1.0](https://openid.net/specs/openid-connect-rpinitiated-1_0.html) に準拠したログアウトエンドポイント（POST メソッド）。
 *
 * GET メソッドと同等の機能を提供しますが、パラメータをリクエストボディで送信します。
 * ID トークンが長い場合や、URL の長さ制限を回避する必要がある場合に有用です。
 *
 * 詳細な処理フローについては GET メソッドの説明を参照してください。確認が必要な場合は GET と同じく
 * セッションを終了せずに確認画面（HTML、200）を表示します。
 */
export declare const endSessionPost: <ThrowOnError extends boolean = false>(options?: Options<EndSessionPostData, ThrowOnError>) => RequestResult<EndSessionPostResponses, EndSessionPostErrors, ThrowOnError>;
/**
 * クライアント一覧取得
 *
 * 登録済みの OAuth 2.0 クライアント一覧をページネーション付きで取得します。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 */
export declare const listClients: <ThrowOnError extends boolean = false>(options?: Options<ListClientsData, ThrowOnError>) => RequestResult<ListClientsResponses, ListClientsErrors, ThrowOnError>;
/**
 * クライアント登録
 *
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
 */
export declare const createClient: <ThrowOnError extends boolean = false>(options: Options<CreateClientData, ThrowOnError>) => RequestResult<CreateClientResponses, CreateClientErrors, ThrowOnError>;
/**
 * クライアント削除
 *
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
 */
export declare const deleteClient: <ThrowOnError extends boolean = false>(options: Options<DeleteClientData, ThrowOnError>) => RequestResult<DeleteClientResponses, DeleteClientErrors, ThrowOnError>;
/**
 * クライアント詳細取得
 *
 * 指定された OAuth 2.0 クライアントの詳細情報を取得します。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 */
export declare const getClient: <ThrowOnError extends boolean = false>(options: Options<GetClientData, ThrowOnError>) => RequestResult<GetClientResponses, GetClientErrors, ThrowOnError>;
/**
 * クライアント更新
 *
 * 指定された OAuth 2.0 クライアントの情報を更新します。
 * リクエストボディに含まれるフィールドのみが更新されます。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 * **再認証**: この操作には、ログイン（アクセストークンの `auth_time`）から 900 秒以内のトークンが必要です。過ぎたトークンと `auth_time` の無いトークンには 401（`admin/reauthentication-required`）を返し、`WWW-Authenticate` に `realm="admin"`、`error="insufficient_user_authentication"`、`max_age="900"` を付けます（RFC 9470）。refresh しても `auth_time` は進まないので、`prompt=login` と `max_age` を付けてログインし直してください。社員として許可されない場合は 403 が先に返ります。この要求は段階的に有効にし、無効の間は 401 を返しません。
 */
export declare const updateClient: <ThrowOnError extends boolean = false>(options: Options<UpdateClientData, ThrowOnError>) => RequestResult<UpdateClientResponses, UpdateClientErrors, ThrowOnError>;
/**
 * 組織一覧取得
 *
 * 登録済みの組織一覧をページネーション付きで取得します。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 */
export declare const listOrganizations: <ThrowOnError extends boolean = false>(options?: Options<ListOrganizationsData, ThrowOnError>) => RequestResult<ListOrganizationsResponses, ListOrganizationsErrors, ThrowOnError>;
/**
 * 組織登録
 *
 * 新しい組織を登録します。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 * **再認証**: この操作には、ログイン（アクセストークンの `auth_time`）から 900 秒以内のトークンが必要です。過ぎたトークンと `auth_time` の無いトークンには 401（`admin/reauthentication-required`）を返し、`WWW-Authenticate` に `realm="admin"`、`error="insufficient_user_authentication"`、`max_age="900"` を付けます（RFC 9470）。refresh しても `auth_time` は進まないので、`prompt=login` と `max_age` を付けてログインし直してください。社員として許可されない場合は 403 が先に返ります。この要求は段階的に有効にし、無効の間は 401 を返しません。
 */
export declare const createOrganization: <ThrowOnError extends boolean = false>(options: Options<CreateOrganizationData, ThrowOnError>) => RequestResult<CreateOrganizationResponses, CreateOrganizationErrors, ThrowOnError>;
/**
 * 組織詳細取得
 *
 * 指定された組織の詳細情報を取得します。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 */
export declare const getOrganization: <ThrowOnError extends boolean = false>(options: Options<GetOrganizationData, ThrowOnError>) => RequestResult<GetOrganizationResponses, GetOrganizationErrors, ThrowOnError>;
/**
 * 組織更新
 *
 * 指定された組織の情報を更新します。
 * リクエストボディに含まれるフィールドのみが更新されます。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 * **再認証**: この操作には、ログイン（アクセストークンの `auth_time`）から 900 秒以内のトークンが必要です。過ぎたトークンと `auth_time` の無いトークンには 401（`admin/reauthentication-required`）を返し、`WWW-Authenticate` に `realm="admin"`、`error="insufficient_user_authentication"`、`max_age="900"` を付けます（RFC 9470）。refresh しても `auth_time` は進まないので、`prompt=login` と `max_age` を付けてログインし直してください。社員として許可されない場合は 403 が先に返ります。この要求は段階的に有効にし、無効の間は 401 を返しません。
 */
export declare const updateOrganization: <ThrowOnError extends boolean = false>(options: Options<UpdateOrganizationData, ThrowOnError>) => RequestResult<UpdateOrganizationResponses, UpdateOrganizationErrors, ThrowOnError>;
/**
 * 組織メンバー一覧取得
 *
 * 指定された組織のメンバー一覧をページネーション付きで取得します。
 *
 * sort/filter/search パラメータでメンバーを絞り込めます。
 * `include_counts=true` を指定した場合のみ、フィルタ適用前のロール別/ドメイン分類別集計を含めます。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 */
export declare const listOrganizationMembers: <ThrowOnError extends boolean = false>(options: Options<ListOrganizationMembersData, ThrowOnError>) => RequestResult<ListOrganizationMembersResponses, ListOrganizationMembersErrors, ThrowOnError>;
/**
 * メンバー削除
 *
 * 指定された組織からメンバーを削除します。
 *
 * 組織の最後の Owner は削除できません。
 * 削除対象のメンバーが組織内で唯一の Owner ロールを持つ場合、409 Conflict が返されます。
 * Admin / Security Admin / Member は最低人数制約なく削除可能です（Owner が Admin / Security Admin の業務を全て遂行できるため）。
 * IdP のディレクトリ同期で管理されているメンバーは削除できず、422（`member-directory-managed`）が返されます。IdP のディレクトリからユーザーを外してください。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 * **再認証**: この操作には、ログイン（アクセストークンの `auth_time`）から 900 秒以内のトークンが必要です。過ぎたトークンと `auth_time` の無いトークンには 401（`admin/reauthentication-required`）を返し、`WWW-Authenticate` に `realm="admin"`、`error="insufficient_user_authentication"`、`max_age="900"` を付けます（RFC 9470）。refresh しても `auth_time` は進まないので、`prompt=login` と `max_age` を付けてログインし直してください。社員として許可されない場合は 403 が先に返ります。この要求は段階的に有効にし、無効の間は 401 を返しません。
 */
export declare const removeOrganizationMember: <ThrowOnError extends boolean = false>(options: Options<RemoveOrganizationMemberData, ThrowOnError>) => RequestResult<RemoveOrganizationMemberResponses, RemoveOrganizationMemberErrors, ThrowOnError>;
/**
 * メンバー取得
 *
 * 指定された組織のメンバー 1 件を取得します。
 * 一覧と共通のフィールドに加え、メールアドレスの確認状態（`email_verified`）を返します。
 *
 * 削除やロール変更の途中にあるメンバーも返します。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 */
export declare const getOrganizationMember: <ThrowOnError extends boolean = false>(options: Options<GetOrganizationMemberData, ThrowOnError>) => RequestResult<GetOrganizationMemberResponses, GetOrganizationMemberErrors, ThrowOnError>;
/**
 * メンバーロール変更
 *
 * 指定された組織メンバーのロールを変更します。
 *
 * 変更可能なロール: `owner`, `admin`, `security_admin`, `member`
 *
 * **制約**:
 * - 組織内の最後の Owner のロールは変更できません（組織のロックアウト防止のため）。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 * **再認証**: この操作には、ログイン（アクセストークンの `auth_time`）から 900 秒以内のトークンが必要です。過ぎたトークンと `auth_time` の無いトークンには 401（`admin/reauthentication-required`）を返し、`WWW-Authenticate` に `realm="admin"`、`error="insufficient_user_authentication"`、`max_age="900"` を付けます（RFC 9470）。refresh しても `auth_time` は進まないので、`prompt=login` と `max_age` を付けてログインし直してください。社員として許可されない場合は 403 が先に返ります。この要求は段階的に有効にし、無効の間は 401 を返しません。
 */
export declare const updateOrganizationMemberRole: <ThrowOnError extends boolean = false>(options: Options<UpdateOrganizationMemberRoleData, ThrowOnError>) => RequestResult<UpdateOrganizationMemberRoleResponses, UpdateOrganizationMemberRoleErrors, ThrowOnError>;
/**
 * 招待一覧取得
 *
 * 指定された組織への招待一覧をページネーション付きで取得します。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 */
export declare const listOrganizationInvitations: <ThrowOnError extends boolean = false>(options: Options<ListOrganizationInvitationsData, ThrowOnError>) => RequestResult<ListOrganizationInvitationsResponses, ListOrganizationInvitationsErrors, ThrowOnError>;
/**
 * メンバー招待
 *
 * 指定された組織にメンバーを招待します。
 *
 * 招待メールが指定されたメールアドレスに送信されます。
 * 招待には有効期限があり、期限内に承認されない場合は自動的に失効します。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 * **再認証**: この操作には、ログイン（アクセストークンの `auth_time`）から 900 秒以内のトークンが必要です。過ぎたトークンと `auth_time` の無いトークンには 401（`admin/reauthentication-required`）を返し、`WWW-Authenticate` に `realm="admin"`、`error="insufficient_user_authentication"`、`max_age="900"` を付けます（RFC 9470）。refresh しても `auth_time` は進まないので、`prompt=login` と `max_age` を付けてログインし直してください。社員として許可されない場合は 403 が先に返ります。この要求は段階的に有効にし、無効の間は 401 を返しません。
 */
export declare const createOrganizationInvitation: <ThrowOnError extends boolean = false>(options: Options<CreateOrganizationInvitationData, ThrowOnError>) => RequestResult<CreateOrganizationInvitationResponses, CreateOrganizationInvitationErrors, ThrowOnError>;
/**
 * 招待取消
 *
 * 指定された組織への招待を取り消します。
 *
 * pending状態の招待のみ取り消し可能です。
 * 既に承諾済み、期限切れ、または取消済みの招待は取り消せません。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 * **再認証**: この操作には、ログイン（アクセストークンの `auth_time`）から 900 秒以内のトークンが必要です。過ぎたトークンと `auth_time` の無いトークンには 401（`admin/reauthentication-required`）を返し、`WWW-Authenticate` に `realm="admin"`、`error="insufficient_user_authentication"`、`max_age="900"` を付けます（RFC 9470）。refresh しても `auth_time` は進まないので、`prompt=login` と `max_age` を付けてログインし直してください。社員として許可されない場合は 403 が先に返ります。この要求は段階的に有効にし、無効の間は 401 を返しません。
 */
export declare const revokeOrganizationInvitation: <ThrowOnError extends boolean = false>(options: Options<RevokeOrganizationInvitationData, ThrowOnError>) => RequestResult<RevokeOrganizationInvitationResponses, RevokeOrganizationInvitationErrors, ThrowOnError>;
/**
 * Admin Portal セッション生成
 *
 * 指定された組織の WorkOS Admin Portal セッションを生成します。
 *
 * 生成されたポータル URL にIT管理者がアクセスすることで、
 * SSO接続の設定、ドメイン認証、監査ログの閲覧をセルフサービスで行えます。
 * ポータル URL は発行から5分間有効です。
 *
 * **認可**: `owner` または `security_admin` ロールが必要です。
 * 組織が無効（`is_active: false`）な場合は、ロールにかかわらず 403（`admin/membership-required`）を返します。
 * **再認証**: この操作には、ログイン（アクセストークンの `auth_time`）から 900 秒以内のトークンが必要です。過ぎたトークンと `auth_time` の無いトークンには 401（`admin/reauthentication-required`）を返し、`WWW-Authenticate` に `realm="admin"`、`error="insufficient_user_authentication"`、`max_age="900"` を付けます（RFC 9470）。refresh しても `auth_time` は進まないので、`prompt=login` と `max_age` を付けてログインし直してください。社員として許可されない場合は 403 が先に返ります。この要求は段階的に有効にし、無効の間は 401 を返しません。
 */
export declare const createAdminPortalSession: <ThrowOnError extends boolean = false>(options: Options<CreateAdminPortalSessionData, ThrowOnError>) => RequestResult<CreateAdminPortalSessionResponses, CreateAdminPortalSessionErrors, ThrowOnError>;
/**
 * 組織の認証ポリシー取得
 *
 * 指定された組織の認証ポリシー（MFA を必須にするか）を取得します。
 *
 * 値は認証基盤からリクエストのたびに読み取ります。このサーバーには保存しません。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 */
export declare const getOrganizationAuthenticationPolicy: <ThrowOnError extends boolean = false>(options: Options<GetOrganizationAuthenticationPolicyData, ThrowOnError>) => RequestResult<GetOrganizationAuthenticationPolicyResponses, GetOrganizationAuthenticationPolicyErrors, ThrowOnError>;
/**
 * 組織の認証ポリシー更新
 *
 * 指定された組織の認証ポリシー（MFA を必須にするか）を切り替えます。
 *
 * 値は認証基盤に書き込みます。このサーバーには保存しません。応答の `mfa_required` は認証基盤が確定した値です。
 *
 * MFA を必須にしても、既存のセッションと発行済みのトークンは失効しません。MFA が求められるのは、メンバーが次に
 * SSO 以外の方法でログイン（再認証を含む）したときです。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 * **再認証**: この操作には、ログイン（アクセストークンの `auth_time`）から 900 秒以内のトークンが必要です。過ぎたトークンと `auth_time` の無いトークンには 401（`admin/reauthentication-required`）を返し、`WWW-Authenticate` に `realm="admin"`、`error="insufficient_user_authentication"`、`max_age="900"` を付けます（RFC 9470）。refresh しても `auth_time` は進まないので、`prompt=login` と `max_age` を付けてログインし直してください。社員として許可されない場合は 403 が先に返ります。この要求は段階的に有効にし、無効の間は 401 を返しません。
 */
export declare const updateOrganizationAuthenticationPolicy: <ThrowOnError extends boolean = false>(options: Options<UpdateOrganizationAuthenticationPolicyData, ThrowOnError>) => RequestResult<UpdateOrganizationAuthenticationPolicyResponses, UpdateOrganizationAuthenticationPolicyErrors, ThrowOnError>;
/**
 * ユーザーの MFA リセット
 *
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
 */
export declare const resetUserMfa: <ThrowOnError extends boolean = false>(options: Options<ResetUserMfaData, ThrowOnError>) => RequestResult<ResetUserMfaResponses, ResetUserMfaErrors, ThrowOnError>;
/**
 * ユーザーの MFA リセット（ユーザー ID で指定）
 *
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
 */
export declare const resetUserMfaById: <ThrowOnError extends boolean = false>(options: Options<ResetUserMfaByIdData, ThrowOnError>) => RequestResult<ResetUserMfaByIdResponses, ResetUserMfaByIdErrors, ThrowOnError>;
/**
 * ユーザーの第 2 要素の件数取得
 *
 * 指定したユーザーが登録している第 2 要素（認証アプリの TOTP）の数を返します。ユーザーの MFA リセットの対象になる
 * 要素があるかを、実行する前に確かめるために使います。
 *
 * 値は認証基盤からリクエストのたびに読み取ります。返すのは件数だけで、要素の中身は返しません。
 *
 * **認証**: 管理者権限を持つ Bearer トークンが必要です。
 */
export declare const getUserSecondFactors: <ThrowOnError extends boolean = false>(options: Options<GetUserSecondFactorsData, ThrowOnError>) => RequestResult<GetUserSecondFactorsResponses, GetUserSecondFactorsErrors, ThrowOnError>;
/**
 * 自分が所属する組織情報取得（組織メンバー向け）
 *
 * 認証済みユーザーが所属する組織の詳細情報（name・display_name・状態フラグ等）を取得します。
 *
 * **認証**: ユーザーの Bearer トークン（OAuth アクセストークン）が必要です。
 * **認可**: リクエストユーザーが対象組織のメンバーであることが必要です（ロール不問）。
 * **トークンの組織**: アクセストークンの `org_id` がパスの `organization_id` と一致することが必要です。`org_id` が無い、または別の組織を指すトークンは、対象組織のメンバーであっても 403（`membership-required`）を返します。別の組織を操作するには、その組織向けに発行されたトークンを使ってください。
 * 組織が無効（`is_active: false`）な場合は、メンバーであっても同じ 403（`membership-required`）を返します。
 */
export declare const getMyOrganization: <ThrowOnError extends boolean = false>(options: Options<GetMyOrganizationData, ThrowOnError>) => RequestResult<GetMyOrganizationResponses, GetMyOrganizationErrors, ThrowOnError>;
/**
 * 自分が所属する組織情報更新（組織メンバー向け）
 *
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
 */
export declare const updateMyOrganization: <ThrowOnError extends boolean = false>(options: Options<UpdateMyOrganizationData, ThrowOnError>) => RequestResult<UpdateMyOrganizationResponses, UpdateMyOrganizationErrors, ThrowOnError>;
/**
 * 保留中の招待一覧取得（組織メンバー向け）
 *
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
 */
export declare const listInvitations: <ThrowOnError extends boolean = false>(options: Options<ListInvitationsData, ThrowOnError>) => RequestResult<ListInvitationsResponses, ListInvitationsErrors, ThrowOnError>;
/**
 * 組織Adminによるメンバー招待
 *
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
 */
export declare const sendInvitation: <ThrowOnError extends boolean = false>(options: Options<SendInvitationData, ThrowOnError>) => RequestResult<SendInvitationResponses, SendInvitationErrors, ThrowOnError>;
/**
 * 招待取消（組織メンバー向け）
 *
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
 */
export declare const revokeInvitation: <ThrowOnError extends boolean = false>(options: Options<RevokeInvitationData, ThrowOnError>) => RequestResult<RevokeInvitationResponses, RevokeInvitationErrors, ThrowOnError>;
/**
 * 組織メンバー一覧取得（組織メンバー向け）
 *
 * 組織メンバー自身が、自分の所属組織のメンバー一覧をページネーション付きで取得します。
 *
 * sort/filter/search パラメータでメンバーを絞り込めます。
 * `include_counts=true` を指定した場合のみ、フィルタ適用前のロール別/ドメイン分類別集計を含めます。
 *
 * **認証**: ユーザーの Bearer トークン（OAuth アクセストークン）が必要です。
 * **認可**: リクエストユーザーが対象組織のメンバーであることが必要です（ロール不問）。
 * **トークンの組織**: アクセストークンの `org_id` がパスの `organization_id` と一致することが必要です。`org_id` が無い、または別の組織を指すトークンは、対象組織のメンバーであっても 403（`membership-required`）を返します。別の組織を操作するには、その組織向けに発行されたトークンを使ってください。
 * 組織が無効（`is_active: false`）な場合は、メンバーであっても同じ 403（`membership-required`）を返します。
 */
export declare const listMembers: <ThrowOnError extends boolean = false>(options: Options<ListMembersData, ThrowOnError>) => RequestResult<ListMembersResponses, ListMembersErrors, ThrowOnError>;
/**
 * 自分自身の組織メンバー情報取得（組織メンバー向け）
 *
 * 認証済みユーザー自身の組織メンバー情報（ロール・アバター・最終アクセス・ドメイン分類等）と、この組織で自分にできること（`capabilities`）を取得します。
 *
 * **認証**: ユーザーの Bearer トークン（OAuth アクセストークン）が必要です。
 * **認可**: リクエストユーザーが対象組織のメンバーであることが必要です（ロール不問）。
 * **トークンの組織**: アクセストークンの `org_id` がパスの `organization_id` と一致することが必要です。`org_id` が無い、または別の組織を指すトークンは、対象組織のメンバーであっても 403（`membership-required`）を返します。別の組織を操作するには、その組織向けに発行されたトークンを使ってください。
 * 組織が無効（`is_active: false`）な場合は、メンバーであっても同じ 403（`membership-required`）を返します。
 */
export declare const getMemberMe: <ThrowOnError extends boolean = false>(options: Options<GetMemberMeData, ThrowOnError>) => RequestResult<GetMemberMeResponses, GetMemberMeErrors, ThrowOnError>;
/**
 * メンバー削除（組織メンバー向け）
 *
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
 */
export declare const removeMember: <ThrowOnError extends boolean = false>(options: Options<RemoveMemberData, ThrowOnError>) => RequestResult<RemoveMemberResponses, RemoveMemberErrors, ThrowOnError>;
/**
 * メンバー取得（組織メンバー向け）
 *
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
 */
export declare const getMember: <ThrowOnError extends boolean = false>(options: Options<GetMemberData, ThrowOnError>) => RequestResult<GetMemberResponses, GetMemberErrors, ThrowOnError>;
/**
 * メンバーロール変更（組織メンバー向け）
 *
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
 * Owner 以外のロール（Admin / Security Admin / Member）が他メンバーを対象にした場合は 403 を返します（`owner-required`）。
 * - **自分自身のロール変更**: 任意のロールから「厳密な降格」のみ許可されます。
 * ロールの partial order は Owner > Admin > Member、Owner > Security Admin > Member であり、
 * Admin と Security Admin は権限集合が重ならないため横移動も拒否されます。
 * 昇格や横移動を要求した場合は 422 を返します（`self-role-change-must-be-downgrade`）。
 * 同じロールを指定した場合は冪等に 200 を返します。
 *
 * **制約**:
 * - 組織内の最後の Owner のロールは変更できません（ロックアウト防止のため、409）。
 * 自分自身を降格しようとした場合も、自分が最後の Owner であればこのガードで弾かれます。
 */
export declare const updateMemberRole: <ThrowOnError extends boolean = false>(options: Options<UpdateMemberRoleData, ThrowOnError>) => RequestResult<UpdateMemberRoleResponses, UpdateMemberRoleErrors, ThrowOnError>;
/**
 * 自組織のAdmin Portal セッション生成（組織メンバー向け）
 *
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
 */
export declare const createMyAdminPortalSession: <ThrowOnError extends boolean = false>(options: Options<CreateMyAdminPortalSessionData, ThrowOnError>) => RequestResult<CreateMyAdminPortalSessionResponses, CreateMyAdminPortalSessionErrors, ThrowOnError>;
/**
 * 自組織の認証ポリシー取得（組織メンバー向け）
 *
 * 認証済みユーザーが所属する組織の認証ポリシー（MFA を必須にするか）を取得します。
 *
 * 値は認証基盤からリクエストのたびに読み取ります。このサーバーには保存しません。
 *
 * **認証**: ユーザーの Bearer トークン（OAuth アクセストークン）が必要です。
 * **認可**: リクエストユーザーが対象組織の Owner / Security Admin のいずれかであることが必要です。
 * Admin / Member ロールは 403 を返します。
 * **トークンの組織**: アクセストークンの `org_id` がパスの `organization_id` と一致することが必要です。`org_id` が無い、または別の組織を指すトークンは、対象組織のメンバーであっても 403（`membership-required`）を返します。別の組織を操作するには、その組織向けに発行されたトークンを使ってください。
 * 組織が無効（`is_active: false`）な場合は、メンバーであっても同じ 403（`membership-required`）を返します。
 */
export declare const getMyOrganizationAuthenticationPolicy: <ThrowOnError extends boolean = false>(options: Options<GetMyOrganizationAuthenticationPolicyData, ThrowOnError>) => RequestResult<GetMyOrganizationAuthenticationPolicyResponses, GetMyOrganizationAuthenticationPolicyErrors, ThrowOnError>;
/**
 * 自組織の認証ポリシー更新（組織メンバー向け）
 *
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
 */
export declare const updateMyOrganizationAuthenticationPolicy: <ThrowOnError extends boolean = false>(options: Options<UpdateMyOrganizationAuthenticationPolicyData, ThrowOnError>) => RequestResult<UpdateMyOrganizationAuthenticationPolicyResponses, UpdateMyOrganizationAuthenticationPolicyErrors, ThrowOnError>;
/**
 * SSO 強制判定エンドポイント
 *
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
 */
export declare const checkSsoEnforcement: <ThrowOnError extends boolean = false>(options?: Options<CheckSsoEnforcementData, ThrowOnError>) => RequestResult<CheckSsoEnforcementResponses, CheckSsoEnforcementErrors, ThrowOnError>;
//# sourceMappingURL=sdk.gen.d.ts.map