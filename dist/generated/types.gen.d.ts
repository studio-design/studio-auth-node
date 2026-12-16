export type ClientOptions = {
    baseUrl: 'https://auth.local.studio.design' | 'https://auth.staging.studio.design' | 'https://auth.studio.design' | (string & {});
};
/**
 * ヘルスチェック応答で返されるステータス情報。
 */
export type HealthStatus = {
    /**
     * サービスが稼働している場合は常に `ok` を返します。
     */
    status: 'ok';
    /**
     * ヘルスチェックを実行した日時。
     */
    checkedAt: string;
};
/**
 * RFC 9457 Problem Details for HTTP APIs を表現する共通レスポンススキーマ。
 *
 * RFC 上はすべてのメンバーが任意ですが、本サービスはコアメンバー
 * (`type` / `title` / `status` / `detail`) と共通の拡張メンバー
 * (`trace_id` / `correlation_id` / `service_tag` / `occurred_at` / `log_reference`)
 * を **常に** 返却するため、いずれも `required` として宣言しています。
 * `correlation_id` と `log_reference` は値が `null` になることはありますが、キーは常に存在します。
 * `instance` は返却しません。trace ID は同じトレース内の複数の発生で共有されるため、発生を識別しないからです。
 * 問い合わせやログとの突き合わせには `trace_id` を使ってください。
 *
 * `errors` / `invalid_params` はバリデーション失敗時のみ付与されるため任意です。
 * エンドポイント固有の拡張メンバー（`organization_id` など）は
 * `additionalProperties: true` により追加で返却されることがあります。
 */
export type ProblemDetails = {
    /**
     * 問題タイプを識別する URI 参照 (RFC 3986)。
     * この URI は問題タイプを識別するもので、人間が読める説明へのリンクであることが推奨されます。
     */
    type: string;
    /**
     * 問題タイプの短い、人間が読める要約。
     * ローカライズを除き、同じ問題タイプでは常に同じ値であるべきです。
     */
    title: string;
    /**
     * この問題の HTTP ステータスコード。
     * 情報提供的な性質を持ち、実際の HTTP レスポンスのステータスコードと一致する必要があります。
     */
    status: number;
    /**
     * この問題の特定の発生に関する、人間が読める説明。
     * 問題の詳細を提供し、クライアントが問題を理解・解決するのを助けることに焦点を当てます。
     */
    detail: string;
    /**
     * W3C Trace Context に準拠した OpenTelemetry の trace ID（32 桁の小文字 16 進数）。
     * サポートへの問い合わせ時にこの値を伝えると、該当リクエストのトレースを特定できます。
     */
    trace_id: string;
    /**
     * クライアントがリクエストヘッダーで指定した相関 ID。
     * 指定がなかった場合は `null` になります（キー自体は常に存在します）。
     */
    correlation_id: string | null;
    /**
     * エラーが発生したサービス／エンドポイントの識別子。
     */
    service_tag: string;
    /**
     * エラーが発生した時刻 (RFC 3339 / ISO 8601)。
     */
    occurred_at: string;
    /**
     * ログ検索用の参照 ID。付与されない場合は `null` になります（キー自体は常に存在します）。
     */
    log_reference: string | null;
    errors?: ValidationErrorMessages;
    invalid_params?: InvalidParamList;
    [key: string]: unknown;
};
/**
 * リクエストのバリデーション失敗 (`type: https://auth.studio.design/problems/validation-error`) を表す Problem Details。
 * 共通の `ProblemDetails` に加え、`errors` と `invalid_params` を常に返却します。
 *
 * URL のパーセントエンコードが不正な場合など、リクエストを解釈できずに棄却したときの 400 は
 * `type: about:blank` の汎用 Problem Details で返り、この形式には従いません。
 */
export type ValidationProblemDetails = ProblemDetails & {
    errors: ValidationErrorMessages;
    invalid_params: InvalidParamList;
};
/**
 * `prompt` パラメータに並べられる値 (OIDC Core 1.0 Section 3.1.2.1 の subset)。
 * - `none`: ユーザーインタラクションなしで認証を試みる。セッションがない場合、またはセッションを再利用できない場合
 * （`max_age` を満たさない、トークンをバインドする組織で認証されていない、SSO 強制組織に非SSO で認証した）は
 * `login_required` エラーをリダイレクト。他の値と併用できない
 * - `login`: 既存セッションを無視して再認証を強制
 * - `consent`: 同意が必要なクライアントでは、既存の同意があっても同意画面を表示する。同意が不要なクライアントや、
 * 同意を得られない場合は `consent_required` エラーをリダイレクト。MCP クライアントを受け付けている環境だけで
 * 受理し、`prompt_values_supported` にもその環境だけで載る（それ以外の環境では 400）
 */
export declare const PromptValue: {
    readonly NONE: "none";
    readonly LOGIN: "login";
    readonly CONSENT: "consent";
};
/**
 * `prompt` パラメータに並べられる値 (OIDC Core 1.0 Section 3.1.2.1 の subset)。
 * - `none`: ユーザーインタラクションなしで認証を試みる。セッションがない場合、またはセッションを再利用できない場合
 * （`max_age` を満たさない、トークンをバインドする組織で認証されていない、SSO 強制組織に非SSO で認証した）は
 * `login_required` エラーをリダイレクト。他の値と併用できない
 * - `login`: 既存セッションを無視して再認証を強制
 * - `consent`: 同意が必要なクライアントでは、既存の同意があっても同意画面を表示する。同意が不要なクライアントや、
 * 同意を得られない場合は `consent_required` エラーをリダイレクト。MCP クライアントを受け付けている環境だけで
 * 受理し、`prompt_values_supported` にもその環境だけで載る（それ以外の環境では 400）
 */
export type PromptValue = typeof PromptValue[keyof typeof PromptValue];
/**
 * 対象の組織を特定できる 403 / 404 の Problem Details。
 * 共通の `ProblemDetails` に加え、`organization_id` を常に返却します。
 * ロールが不足している場合は、呼び出し元の組織内ロール `current_role` も返却します。
 */
export type OrganizationProblemDetails = ProblemDetails & {
    /**
     * 対象の組織 ID。
     */
    organization_id: string;
    current_role?: OrganizationRole;
};
/**
 * 管理者向け Admin Portal セッション作成の 403 の Problem Details。
 * 組織のメンバーシップやロールが原因で拒否した場合は `organization_id` を、ロールが不足している場合は
 * さらに `current_role` を返却します。管理者 API へのアクセス自体を拒否した場合 (`admin/access-denied`) は
 * どちらも返却しません。
 */
export type AdminPortalSessionForbiddenProblemDetails = ProblemDetails & {
    /**
     * 対象の組織 ID。
     */
    organization_id?: string;
    current_role?: OrganizationRole;
};
/**
 * 対象の組織メンバーを特定できる 404 / 409 の Problem Details。
 * 共通の `ProblemDetails` に加え、`organization_id` と `member_id` を常に返却します。
 */
export type OrganizationMemberProblemDetails = ProblemDetails & {
    /**
     * 対象の組織 ID。
     */
    organization_id: string;
    /**
     * 対象のメンバー ID。
     */
    member_id: string;
};
/**
 * 自分自身のロールを、現在より権限の低いロール以外に変更しようとした場合
 * (`type: https://auth.studio.design/problems/organization/self-role-change-must-be-downgrade`) の Problem Details。
 * 共通の `ProblemDetails` に加え、`organization_id` `member_id` `current_role` `requested_role` を常に返却します。
 */
export type SelfRoleChangeProblemDetails = ProblemDetails & {
    /**
     * 対象の組織 ID。
     */
    organization_id: string;
    /**
     * 対象のメンバー ID（呼び出し元自身）。
     */
    member_id: string;
    current_role: OrganizationRole;
    requested_role: OrganizationRole;
};
/**
 * 取り消し対象の招待が見つからない場合の Problem Details。
 * 共通の `ProblemDetails` に加え、`organization_id` と `invitation_id` を常に返却します。
 */
export type InvitationNotFoundProblemDetails = ProblemDetails & {
    /**
     * 対象の組織 ID。
     */
    organization_id: string;
    /**
     * 対象の招待 ID。
     */
    invitation_id: string;
};
/**
 * 招待が取り消せる状態にない場合の Problem Details。
 * 共通の `ProblemDetails` に加え、`invitation_id` `expected_state` `actual_state` を常に返却します。
 */
export type InvitationNotRevocableProblemDetails = ProblemDetails & {
    /**
     * 対象の招待 ID。
     */
    invitation_id: string;
    /**
     * 取り消しに必要な招待の状態。
     */
    expected_state: string;
    /**
     * 招待の現在の状態。判別できない場合は `null` になります（キー自体は常に存在します）。
     */
    actual_state: string | null;
};
/**
 * 招待が既存の招待やメンバーシップと競合した場合の Problem Details。
 * 共通の `ProblemDetails` に加え、`email` と `reason` を常に返却します。
 */
export type InvitationConflictProblemDetails = ProblemDetails & {
    /**
     * 招待しようとしたメールアドレス。
     */
    email: string;
    /**
     * 競合の理由。
     * - `duplicate_invitation`: 同じメールアドレスへの招待が既にある。
     * - `already_member`: 既に組織のメンバーである。
     * - `unknown`: 理由を判別できない競合。
     */
    reason: string;
};
/**
 * 組織名が既存の組織と重複した場合の Problem Details。
 * 共通の `ProblemDetails` に加え、`organization_name` を常に返却します。
 */
export type OrganizationNameConflictProblemDetails = ProblemDetails & {
    /**
     * 重複した組織名。
     */
    organization_name: string;
};
/**
 * 対象のクライアントが見つからない場合の Problem Details。
 * 共通の `ProblemDetails` に加え、`client_id` を常に返却します。
 */
export type ClientNotFoundProblemDetails = ProblemDetails & {
    client_id: ClientId;
};
/**
 * クライアントの登録・更新を処理できない場合の 422 の Problem Details。
 * 原因によって次の拡張メンバーを返却します。
 * - クライアント名の重複: `client_name`
 * - 登録内容の拒否: `reason`
 * - `token_endpoint_auth_method` の変更が未対応の組み合わせ: `from` と `to`
 * - Client ID Metadata Document で管理されているクライアントの変更: 拡張メンバーなし
 */
export type ClientUnprocessableProblemDetails = ProblemDetails & {
    /**
     * 重複したクライアント名。
     */
    client_name?: string;
    /**
     * 登録内容を拒否した理由。
     */
    reason?: string;
    from?: TokenEndpointAuthMethod;
    to?: TokenEndpointAuthMethod;
};
/**
 * 認可リクエストを処理できない場合 (`type: https://auth.studio.design/problems/oauth/<error>`) の Problem Details。
 * 共通の `ProblemDetails` に加え、`state` と `client_redirect_uri` を常に返却します。
 * `scope` が不正な場合 (`type: https://auth.studio.design/problems/oauth/invalid-scope`) は `scope_violation` を、
 * 満たすべき要件を特定できる場合は `requirement` も返却します。
 */
export type OauthAuthorizeProblemDetails = ProblemDetails & {
    /**
     * リクエストで指定された `state`。
     */
    state: string;
    /**
     * リクエストで指定された `redirect_uri`。
     */
    client_redirect_uri: string;
    scope_violation?: OauthScopeViolation;
    /**
     * 満たすべき要件。
     * - `openid_required`: `scope` に `openid` を含める。
     * - `offline_access_not_allowed`: `scope` から `offline_access` を除く。
     * - `response_type_code_only`: `response_type` に `code` を指定する。
     * - `pkce_s256_required`: `code_challenge_method=S256` の PKCE を使う。
     */
    requirement?: string;
};
/**
 * レート制限を超過した場合 (`type: https://auth.studio.design/problems/rate-limit-exceeded`) の Problem Details。
 * 共通の `ProblemDetails` に加え、`retry_after_seconds` と `burst_limit` を常に返却します。
 */
export type RateLimitProblemDetails = ProblemDetails & {
    /**
     * 次のリクエストまでの待機秒数。`Retry-After` ヘッダーと同じ値です。
     */
    retry_after_seconds: number;
    /**
     * 窓あたりの上限回数。
     */
    burst_limit: number;
};
/**
 * サーバー内部エラー (`type: https://auth.studio.design/problems/internal-error`) の Problem Details。
 * 共通の `ProblemDetails` に加え、`retryable` を常に返却します。
 */
export type InternalErrorProblemDetails = ProblemDetails & {
    /**
     * 同じリクエストを時間をおいて再送すれば成功しうるか。`false` なら再送しても同じ結果になります。
     */
    retryable: boolean;
    /**
     * 障害を起こした依存先を示す診断用のラベル。返らないことがあり、値は増えるので分岐に使わないでください。
     */
    upstream?: string;
};
/**
 * 依存先の一時障害 (`type: https://auth.studio.design/problems/service-unavailable`) の Problem Details。
 * 共通の `ProblemDetails` に加え、`retry_after_seconds` と `upstream` を常に返却します。
 */
export type ServiceUnavailableProblemDetails = ProblemDetails & {
    /**
     * 再送までの待機秒数。`Retry-After` ヘッダーと同じ値です。
     */
    retry_after_seconds: number;
    /**
     * 障害を起こした依存先を示す診断用のラベル。値は増えるので分岐に使わないでください。
     */
    upstream: string;
};
/**
 * `/oauth/callback` の 403 の Problem Details。
 * 共通の `ProblemDetails` に加え、ログインを拒否した理由 `callback_error` を常に返却します。
 */
export type CallbackProblemDetails = ProblemDetails & {
    /**
     * ログインを拒否した理由。`user_disabled`（アカウントが無効化されている）か
     * `account_conflict`（同じメールアドレスの別アカウントがある）。
     * 値は今後増えることがあります。
     */
    callback_error: string;
};
/**
 * ブラウザ向けエンドポイント（`/oauth/authorize`・`/oauth/callback`・`/oauth/logout`）の 400 の Problem Details。
 * 共通の `ProblemDetails` に加え、エラーに応じて次の拡張メンバーを返却します（いずれも該当するエラーのときだけ）。
 * パラメータの検証エラー（`type: https://auth.studio.design/problems/validation-error`）は `errors` と `invalid_params` を返却します。
 */
export type LocalErrorProblemDetails = ProblemDetails & {
    /**
     * `/oauth/authorize` で Client ID Metadata Document を使えなかったとき
     * （`type: https://auth.studio.design/problems/invalid-client`）の、`client_id` のホスト。
     */
    client_id_host?: string;
    /**
     * `/oauth/callback` でログインを完了できなかった理由（`type: https://auth.studio.design/problems/callback/<callback_error>`）。
     * 値は今後増えることがあります。
     */
    callback_error?: string;
    /**
     * `/oauth/logout` で `id_token_hint` か `post_logout_redirect_uri` を受け付けなかった理由
     * （`malformed`・`invalid_audience`・`not_registered` など）。値は今後増えることがあります。
     */
    error_reason?: string;
};
export type TokenRequest = ({
    grant_type: 'authorization_code';
} | {
    grant_type: 'refresh_token';
} | {
    grant_type: 'urn:ietf:params:oauth:grant-type:token-exchange';
}) & {
    grant_type: GrantType;
    client_id?: ClientIdOrMetadataUrl & unknown;
    /**
     * OAuth 2.0 クライアントシークレット。`client_secret_post` 認証方式でのみ使用します。
     *
     * `client_assertion` と同時に送ることはできません（排他）。HTTP Basic 認証でクレデンシャルを送信する場合は本文に含めないでください。
     */
    client_secret?: string;
    /**
     * `client_assertion` が JWT bearer assertion であることを示す識別子 (RFC 7521 §4.2)。
     * `private_key_jwt` 認証方式を使う場合は必ず `client_assertion` と同時に送信してください。
     */
    client_assertion_type?: 'urn:ietf:params:oauth:client-assertion-type:jwt-bearer';
    /**
     * `private_key_jwt` 認証方式 (RFC 7523) におけるクライアントアサーション JWT。
     *
     * - `header.alg`: 認可サーバーが対応する非対称アルゴリズム (`RS256` / `ES256`)
     * - `header.kid`: 認可サーバーに登録された公開鍵の識別子
     * - `iss` / `sub`: ともに `client_id` と一致する必要があります
     * - `aud`: Issuer URL（トークンエンドポイント URL も現在は受理します）
     * - `exp` / `iat`: 必須。`iat` は認可サーバーの現在時刻より未来であってはならず、`exp - iat` は認可サーバーの許容ライフタイム以内
     * - `jti`: 必須。リプレイ検知のため短期間の一意性が強制されます
     */
    client_assertion?: string;
    /**
     * `/oauth/authorize` で発行された認可コード。単回使用で、発行後短時間で失効します。
     */
    code?: string;
    redirect_uri?: RedirectUri;
    code_verifier?: PkceVerifierString & unknown;
    /**
     * 事前に発行されたリフレッシュトークン。再発行時には同じスコープまたはそのサブセットを要求できます。
     */
    refresh_token?: string;
    scope?: Scope & unknown;
    /**
     * アクセストークンを使う先の資源サーバ（RFC 8707）。省略するか、認可リクエストで指定した値と同じ値だけを指定できます。
     * 認可リクエストで指定した場合、発行するアクセストークンの `aud` はその値になります。
     * Token Exchange グラントでは送れません（`invalid_target`）。交換先は `audience` で指定します。
     */
    resource?: string;
    /**
     * Token Exchange グラント（RFC 8693）で交換するアクセストークン。この認可サーバーが発行し、`aud` がリクエストしたクライアントの資源サーバであるものに限ります。
     */
    subject_token?: string;
    /**
     * `subject_token` の種類（RFC 8693 §3）。アクセストークンだけを受け付けます。
     */
    subject_token_type?: 'urn:ietf:params:oauth:token-type:access_token';
    /**
     * Token Exchange グラントで発行するアクセストークンの `aud`（RFC 8693 §2.1）。認可サーバーが交換先として許可した値と完全一致する必要があります。
     */
    audience?: string;
    /**
     * Token Exchange グラントで発行するトークンの種類（RFC 8693 §2.1）。省略するか、アクセストークンだけを指定できます。
     */
    requested_token_type?: 'urn:ietf:params:oauth:token-type:access_token';
};
/**
 * RFC 6749 OAuth 2.0 Token Response に準拠したトークン発行レスポンス。
 *
 * アクセストークンを必ず含み、条件に応じてリフレッシュトークンおよび OpenID Connect の ID トークンを含みます。
 */
export type TokenResponse = {
    /**
     * Bearer トークン (JWT)。HTTP Authorization ヘッダーで `Bearer {token}` として利用します。
     */
    access_token: string;
    token_type: TokenType;
    /**
     * アクセストークンの有効期限 (秒)。クライアントはこの値を参考にトークン更新をスケジュールします。
     */
    expires_in: number;
    /**
     * 長寿命トークン。アクセストークンの更新に使用します。セキュアストレージで保管し、漏洩時は即座に失効させてください。
     * 認可リクエストに `offline_access` スコープを含む場合のみ返却されます。
     */
    refresh_token?: string;
    /**
     * OpenID Connect ID Token (JWT)。ユーザー認証結果としてクレームセットを含みます。
     */
    id_token?: string;
    scope?: Scope & unknown;
    /**
     * 発行したトークンの種類（RFC 8693 §2.2.1）。Token Exchange グラントでだけ返却されます。
     */
    issued_token_type?: 'urn:ietf:params:oauth:token-type:access_token';
};
/**
 * RFC 6749 Section 5.2 に準拠した OAuth 2.0 トークンエンドポイントのエラーレスポンス。
 *
 * トークンリクエストが失敗した場合、認可サーバーは HTTP 400 (Bad Request) または
 * 401 (Unauthorized) ステータスコードと共にこのレスポンスを返します。
 */
export type TokenErrorResponse = {
    error: TokenErrorCode;
    /**
     * 人間が読める形式のエラー説明（ASCII 文字のみ）。
     * クライアント開発者がエラーを理解するための追加情報を提供します。
     * エンドユーザーに直接表示することは意図されていません。
     */
    error_description: string;
    /**
     * エラーに関する追加情報を提供する人間が読める Web ページの URI。
     * クライアント開発者向けのドキュメントへのリンクとして使用されます。
     */
    error_uri?: string;
};
/**
 * OpenID Connect Discovery 1.0 プロバイダーメタデータ（RFC 8414 の認可サーバメタデータと同じ内容）。
 * クライアントがエンドポイントやサポート機能を自動検出するために使用します。
 */
export type OpenIdProviderMetadataResponse = {
    /**
     * 発行者識別子 (Issuer Identifier)。
     * HTTPS URL で、クエリやフラグメントを含まない。
     */
    issuer: string;
    /**
     * 認可エンドポイントの URL。
     */
    authorization_endpoint: string;
    /**
     * トークンエンドポイントの URL。
     */
    token_endpoint: string;
    /**
     * UserInfo エンドポイントの URL。
     */
    userinfo_endpoint: string;
    /**
     * JSON Web Key Set (JWKS) の URL。
     * ID トークンの署名検証に使用する公開鍵を提供します。
     */
    jwks_uri: string;
    /**
     * サポートする OAuth 2.0 スコープ値のリスト。
     */
    scopes_supported: Array<string>;
    /**
     * サポートする OAuth 2.0 response_type 値のリスト。
     */
    response_types_supported: Array<string>;
    /**
     * サポートする OAuth 2.0 response_mode 値のリスト。
     */
    response_modes_supported: Array<string>;
    /**
     * サポートする OAuth 2.0 グラントタイプのリスト。
     */
    grant_types_supported: Array<string>;
    /**
     * サポートする Subject Identifier タイプのリスト。
     */
    subject_types_supported: Array<SubjectType>;
    /**
     * ID トークンの署名に使用できる JWS アルゴリズムのリスト。
     */
    id_token_signing_alg_values_supported: Array<string>;
    /**
     * トークンエンドポイントでサポートするクライアント認証方式のリスト。
     */
    token_endpoint_auth_methods_supported: Array<string>;
    /**
     * トークンエンドポイントで private_key_jwt の client assertion に受け付ける JWS アルゴリズムのリスト (RFC 8414 Section 2)。
     */
    token_endpoint_auth_signing_alg_values_supported: Array<string>;
    /**
     * イントロスペクションエンドポイントでサポートするクライアント認証方式のリスト (RFC 8414 Section 2)。
     */
    introspection_endpoint_auth_methods_supported: Array<string>;
    /**
     * イントロスペクションエンドポイントで private_key_jwt の client assertion に受け付ける JWS アルゴリズムのリスト (RFC 8414 Section 2)。
     */
    introspection_endpoint_auth_signing_alg_values_supported: Array<string>;
    /**
     * トークン取り消しエンドポイントでサポートするクライアント認証方式のリスト (RFC 8414 Section 2)。
     */
    revocation_endpoint_auth_methods_supported: Array<string>;
    /**
     * トークン取り消しエンドポイントで private_key_jwt の client assertion に受け付ける JWS アルゴリズムのリスト (RFC 8414 Section 2)。
     */
    revocation_endpoint_auth_signing_alg_values_supported: Array<string>;
    /**
     * サポートするクレーム名のリスト。
     */
    claims_supported: Array<string>;
    /**
     * サポートする PKCE code_challenge_method 値のリスト (RFC 7636)。
     */
    code_challenge_methods_supported: Array<string>;
    /**
     * サポートする prompt パラメータ値のリスト (OIDC Discovery 1.0 Section 3)。値は `PromptValue` を参照。
     * `consent` は MCP クライアントを受け付けている環境だけで載る。
     * 今後値が増えうるので、未知の値は無視すること。
     */
    prompt_values_supported: Array<string>;
    /**
     * 認可応答（成功・エラーとも）に `iss` パラメータを付けるか (RFC 9207 Section 3)。
     */
    authorization_response_iss_parameter_supported: boolean;
    /**
     * URL 形式の `client_id`（Client ID Metadata Document）を受け付けるか (draft-ietf-oauth-client-id-metadata-document §8)。
     */
    client_id_metadata_document_supported: boolean;
    /**
     * 認可リクエストの `request` パラメータ（Request Object）に対応するか (OIDC Discovery 1.0 Section 3)。本 OP は常に `false` です。
     */
    request_parameter_supported: boolean;
    /**
     * 認可リクエストの `request_uri` パラメータに対応するか (OIDC Discovery 1.0 Section 3)。省略すると `true` と読まれるため、本 OP は `false` を明示します。
     */
    request_uri_parameter_supported: boolean;
    /**
     * 画面の表示に対応する言語の BCP47 言語タグのリスト (OIDC Discovery 1.0 Section 3、RFC 8414 Section 2)。`ui_locales` はこの言語と主タグで照合されます。
     */
    ui_locales_supported: Array<string>;
    /**
     * トークン取り消しエンドポイントの URL (RFC 7009)。
     */
    revocation_endpoint: string;
    /**
     * トークンイントロスペクションエンドポイントの URL (RFC 7662)。
     */
    introspection_endpoint: string;
    /**
     * ログアウトエンドポイントの URL。
     */
    end_session_endpoint: string;
    [key: string]: unknown;
};
/**
 * JSON Web Key Set (JWKS) レスポンス。
 * ID トークンの署名検証に使用する公開鍵のセットを返します (RFC 7517)。
 */
export type JwksResponse = {
    /**
     * JSON Web Key (JWK) の配列。
     */
    keys: Array<JsonWebKey>;
    [key: string]: unknown;
};
/**
 * UserInfo エンドポイントのレスポンス。
 * アクセストークンに関連付けられたユーザーの情報を返します (OpenID Connect Core 1.0 Section 5.3)。
 *
 * 返却されるクレームは、認可リクエスト時に要求されたスコープに依存します:
 * - `openid`: sub (必須)
 * - `profile`: name
 * - `email`: email, email_verified
 */
export type UserinfoResponse = {
    /**
     * サブジェクト識別子 (Subject Identifier)。
     * 発行者内でユーザーを一意に識別する値。
     */
    sub: string;
    /**
     * ユーザーのフルネーム。
     * `profile` スコープが要求された場合に含まれます。
     */
    name?: string;
    /**
     * ユーザーのメールアドレス。
     * `email` スコープが要求された場合に含まれます。
     */
    email?: string;
    /**
     * メールアドレスが検証済みかどうか。
     * `email` スコープが要求された場合に含まれます。
     */
    email_verified?: boolean;
    /**
     * アクセストークンに紐づく組織識別子（UUID形式）。
     * スコープによらず常に返却され、組織コンテキストを持たないトークンでは `null`。
     * 値が返るのは、ユーザーがその組織に所属していて組織が有効なときだけです（そうでなければ 401）。
     */
    org_id: string | null;
    [key: string]: unknown;
};
/**
 * RFC 7009 OAuth 2.0 Token Revocation に準拠したトークン無効化リクエスト。
 *
 * クライアントは不要になったトークン（ログアウト時など）を明示的に無効化します。
 * **クライアント認証方式** (RFC 7009 Section 2.1):
 * - `client_secret_basic` — HTTP `Authorization: Basic` ヘッダーで送信
 * - `private_key_jwt` — 本文に `client_assertion_type` / `client_assertion` を送信。`client_id` は省略でき、省略すると `client_assertion` の `sub` でクライアントを特定します。`client_assertion` が 8,192 バイトを超える場合は省略できません。送る場合は、前後の空白を除いた値が `sub` と同じ文字列である必要があります。
 *
 * いずれかひとつの方式のみが許可され、Basic と assertion の併用は `400`（RFC 6749 §2.3）。
 */
export type RevokeRequest = {
    /**
     * 無効化するリフレッシュトークン文字列。
     *
     * 本サーバーが無効化できるのはリフレッシュトークンのみです。アクセストークンを渡した場合も
     * HTTP 200 が返りますが（RFC 7009 Section 2.2.1 の `unsupported_token_type` エラーは返しません）、
     * そのアクセストークンは無効にはなりません。
     */
    token: string;
    token_type_hint?: TokenTypeHint;
    client_id?: ClientId & unknown;
    /**
     * `client_assertion` が JWT bearer assertion であることを示す識別子 (RFC 7521 §4.2)。
     * `private_key_jwt` 認証方式を使う場合は必ず `client_assertion` と同時に送信してください。
     */
    client_assertion_type?: 'urn:ietf:params:oauth:client-assertion-type:jwt-bearer';
    /**
     * `private_key_jwt` 認証方式 (RFC 7523) におけるクライアントアサーション JWT。
     * 検証規則はトークンエンドポイントと同じです。
     *
     * - `header.alg`: 認可サーバーが対応する非対称アルゴリズム (`RS256` / `ES256`)
     * - `header.kid`: 認可サーバーに登録された公開鍵の識別子
     * - `iss` / `sub`: ともに `client_id` と一致する必要があります
     * - `aud`: Issuer URL（トークンエンドポイント URL も現在は受理します）
     * - `exp` / `iat`: 必須。`exp - iat` は認可サーバーの許容ライフタイム以内
     * - `jti`: 必須。トークンエンドポイントと共通のストアでリプレイを検知します
     */
    client_assertion?: string;
};
/**
 * RFC 7009 Section 2.2.1 に準拠した OAuth 2.0 Token Revocation エンドポイントのエラーレスポンス。
 *
 * トークン無効化リクエストが失敗した場合、認可サーバーは HTTP 400 (Bad Request) または
 * 401 (Unauthorized) ステータスコードと共にこのレスポンスを返します。
 *
 * 注意: 無効なトークン（既に失効済み、存在しない等）を無効化しようとしても、
 * エラーにはならず HTTP 200 が返されます（RFC 7009 Section 2.2）。
 */
export type RevokeErrorResponse = {
    error: RevokeErrorCode;
    /**
     * 人間が読める形式のエラー説明（ASCII 文字のみ）。
     * クライアント開発者がエラーを理解するための追加情報を提供します。
     * エンドユーザーに直接表示することは意図されていません。
     */
    error_description: string;
    /**
     * エラーに関する追加情報を提供する人間が読める Web ページの URI。
     * クライアント開発者向けのドキュメントへのリンクとして使用されます。
     */
    error_uri?: string;
};
/**
 * RFC 7662 OAuth 2.0 Token Introspection に準拠したトークンイントロスペクションリクエスト。
 *
 * リソースサーバーは、受け取ったトークンの有効性とメタ情報を確認するために
 * このリクエストを送信します。
 *
 * **クライアント認証方式** (`token_endpoint_auth_method`):
 * - `client_secret_basic` — HTTP `Authorization: Basic` ヘッダーでクレデンシャル送信。本文には `client_id` を含めない
 * - `private_key_jwt` (RFC 7521 / RFC 7523) — 本文に `client_assertion_type` / `client_assertion` を送信。`client_id` は省略でき、省略すると `client_assertion` の `sub` でクライアントを特定します。`client_assertion` が 8,192 バイトを超える場合は省略できません。送る場合は、前後の空白を除いた値が `sub` と同じ文字列である必要があります。
 *
 * いずれかひとつの方式のみが許可され、`Authorization: Basic` と `client_assertion` を同じリクエストで送ると `400` が返ります（RFC 6749 §2.3）。
 */
export type IntrospectRequest = {
    /**
     * イントロスペクション対象のアクセストークン文字列（トークンレスポンスの `access_token` の値）。
     *
     * 本サーバーの introspection はアクセストークンのみを対象とします。リフレッシュトークンを
     * 渡した場合は HTTP 200 で `active: false` が返ります（RFC 7662 Section 2.2）。
     */
    token: string;
    token_type_hint?: TokenTypeHint;
    client_id?: ClientId & unknown;
    /**
     * `client_assertion` が JWT bearer assertion であることを示す識別子 (RFC 7521 §4.2)。
     * `private_key_jwt` 認証方式を使う場合は必ず `client_assertion` と同時に送信してください。
     */
    client_assertion_type?: 'urn:ietf:params:oauth:client-assertion-type:jwt-bearer';
    /**
     * `private_key_jwt` 認証方式 (RFC 7523) におけるクライアントアサーション JWT。
     * 検証規則はトークンエンドポイントと同じです。
     *
     * - `header.alg`: 認可サーバーが対応する非対称アルゴリズム (`RS256` / `ES256`)
     * - `header.kid`: 認可サーバーに登録された公開鍵の識別子
     * - `iss` / `sub`: ともに `client_id` と一致する必要があります
     * - `aud`: Issuer URL（トークンエンドポイント URL も現在は受理します）
     * - `exp` / `iat`: 必須。`exp - iat` は認可サーバーの許容ライフタイム以内
     * - `jti`: 必須。トークンエンドポイントと共通のストアでリプレイを検知します
     */
    client_assertion?: string;
};
/**
 * End Session エンドポイントへの POST リクエストボディ。
 * すべてのプロパティはオプションです。
 */
export type EndSessionRequest = {
    /**
     * ログアウト対象のユーザーを特定するための ID トークン。
     *
     * OP (OpenID Provider) は、このトークンを使用してログアウト対象の
     * エンドユーザーのセッションを特定します。トークンは暗号化されていても構いません。
     *
     * OP は必ずしもトークンの署名を検証する必要はありませんが、
     * `aud` クレームに自身が含まれていることを確認します。
     */
    id_token_hint?: string;
    /**
     * ログアウト対象のエンドユーザーに関するヒント。
     *
     * OP がエンドユーザーを特定するために使用できる追加情報です。
     * `id_token_hint` が提供されていない場合に、ユーザーを特定するための
     * 補助的な手段として使用されることがあります。
     */
    logout_hint?: string;
    /**
     * ログアウト完了後にユーザーをリダイレクトする URI。
     *
     * この URI は、事前にクライアント登録時に `post_logout_redirect_uris` として
     * 登録されている必要があります。登録されていない URI が指定された場合、
     * リダイレクトは行われません。
     */
    post_logout_redirect_uri?: string;
    client_id?: ClientId;
    /**
     * RP がセッション状態を維持するための不透明な値。
     *
     * `post_logout_redirect_uri` へのリダイレクト時にクエリパラメータとして
     * そのまま返却されます。CSRF 攻撃を防ぐために使用できます。
     */
    state?: string;
    /**
     * エンドユーザーの優先言語およびスクリプトを表す BCP47 言語タグのスペース区切りリスト。
     *
     * OP はこの値を使用して、ログアウト確認画面やエラーメッセージの表示言語を
     * 決定することができます。優先度の高い順に並べます。
     */
    ui_locales?: string;
};
/**
 * RFC 7662 OAuth 2.0 Token Introspection に準拠したトークンイントロスペクションレスポンス。
 *
 * `active` フィールドは常に含まれ、トークンが有効かどうかを示します。
 * トークンが有効な場合（`active: true`）、追加のメタ情報（スコープ、有効期限等）が含まれます。
 * トークンが無効な場合（`active: false`）、通常は `active` フィールドのみが返されます。
 *
 * 認可サーバーは、トークンの種類やリソースサーバーに応じて、
 * 返却する情報を制限する場合があります。
 */
export type IntrospectResponse = {
    /**
     * トークンが現在アクティブ（有効）かどうかを示すブール値。
     *
     * `true` の場合、トークンは有効であり、追加のメタ情報が含まれます。
     * `false` の場合、トークンは無効です（期限切れ、署名不正、ユーザー無効化済み、
     * 発行先クライアント〔`client_id`〕が削除済み・無効、
     * `org_id` を持つトークンでその組織にユーザーの所属が無い〔組織から外された〕かその組織が無効、
     * アクセストークンでない〔リフレッシュトークン・ID トークン等〕、存在しない等）。
     * `/oauth/revoke` はアクセストークンを無効化しないため、`active` には反映されません。
     */
    active: boolean;
    /**
     * トークンに関連付けられたスコープのスペース区切りリスト。
     * 認可サーバーは、リソースサーバーに応じて返却するスコープを制限する場合があります。
     */
    scope?: string;
    /**
     * トークンを要求したクライアントの識別子。
     */
    client_id?: string;
    token_type?: TokenType;
    /**
     * トークンの有効期限を示す UNIX タイムスタンプ（秒）。
     * RFC 7519 Section 4.1.4 で定義されています。
     */
    exp?: number;
    /**
     * トークンが発行された時刻を示す UNIX タイムスタンプ（秒）。
     * RFC 7519 Section 4.1.6 で定義されています。
     */
    iat?: number;
    /**
     * トークンが有効になる時刻（この時刻より前は無効）を示す UNIX タイムスタンプ（秒）。
     * RFC 7519 Section 4.1.5 で定義されています。
     */
    nbf?: number;
    /**
     * トークンのサブジェクト（主体）を識別する一意の識別子。
     * 通常はリソースオーナー（ユーザー）の識別子です。
     * RFC 7519 Section 4.1.2 で定義されています。
     */
    sub?: string;
    /**
     * トークンの対象となるオーディエンス（受信者）。
     * 単一の文字列または文字列の配列で表されます。
     * RFC 7519 Section 4.1.3 で定義されています。
     */
    aud?: string | Array<string>;
    /**
     * トークンを発行した認可サーバーの識別子（URL）。
     * RFC 7519 Section 4.1.1 で定義されています。
     */
    iss?: string;
    /**
     * トークンの一意識別子（JWT ID）。
     * RFC 7519 Section 4.1.7 で定義されています。
     */
    jti?: string;
    /**
     * トークンに関連付けられたユーザーのメールアドレス。
     * "email" スコープがトークンのスコープに含まれる場合のみ返されます。
     */
    email?: string;
    /**
     * ユーザーのメールアドレスが検証済みかどうかを示すブール値。
     * "email" スコープがトークンのスコープに含まれる場合のみ返されます。
     */
    email_verified?: boolean;
    /**
     * トークンに紐づく組織識別子（UUID形式）。
     * アクセストークンに `org_id` クレームが含まれている場合に返却されます。
     * 組織コンテキストを持たないトークンの場合は `null` または不在となります。
     */
    org_id?: string | null;
    /**
     * トークンに紐づく組織が SSO ログインを強制しているかどうかを示すブール値。
     * アクセストークンに `org_id` クレームが含まれ、その組織が解決できた場合のみ返却されます。
     * 値は introspection 時点の組織設定を反映します（トークン発行時点ではありません）。
     * `org_id` を持たないトークンや組織が解決できない場合は不在となります。
     * このトークンが SSO でのログインから発行されたかは表しません（それは `acr` が表します）。
     * 問い合わせるクライアントによって値が変わることもありません。
     */
    sso_enforced?: boolean;
    /**
     * トークンの元になったログインの認証コンテキストクラス参照。
     * RFC 9470 Section 6.2 で定義されています。
     * SSO で認証したログインでは `https://auth.studio.design/acr/sso` が返ります（AAL2 は表明しません）。
     * SSO 以外のログイン、または認証方法が分からないログインでは不在となります。
     * refresh や token exchange で再発行したトークンでも、元のログインの値を引き継ぎます。
     */
    acr?: string;
    /**
     * トークンの元になったログインで、ユーザーが能動的に認証した時刻（Unix 秒）。
     * RFC 9470 Section 6.2 で定義されています。
     * 値は IdP が認可コードを交換した時刻で、資格情報を検証した時刻より IdP の認可コードの寿命の分だけ遅れることがあります。
     * refresh や token exchange で再発行したトークンでも、元のログインの値を引き継ぎます。
     */
    auth_time?: number;
    [key: string]: unknown;
};
/**
 * RFC 7662 Section 2.3 に準拠した OAuth 2.0 Token Introspection エンドポイントのエラーレスポンス。
 *
 * トークンイントロスペクションリクエストが失敗した場合、認可サーバーは
 * HTTP 400 (Bad Request) または 401 (Unauthorized) ステータスコードと共にこのレスポンスを返します。
 *
 * 注意: 無効なトークン（期限切れ、署名不正、ユーザー無効化済み、存在しない等）を検証しようとしても、
 * エラーにはならず HTTP 200 で `active: false` が返されます（RFC 7662 Section 2.2）。
 */
export type IntrospectErrorResponse = {
    error: IntrospectErrorCode;
    /**
     * 人間が読める形式のエラー説明（ASCII 文字のみ）。
     * クライアント開発者がエラーを理解するための追加情報を提供します。
     * エンドユーザーに直接表示することは意図されていません。
     */
    error_description: string;
    /**
     * エラーに関する追加情報を提供する人間が読める Web ページの URI。
     * クライアント開発者向けのドキュメントへのリンクとして使用されます。
     */
    error_uri?: string;
};
/**
 * OAuth 2.0 クライアント情報。
 * 認可サーバーに登録されたクライアントアプリケーションを表します。
 */
export type Client = {
    /**
     * クライアント識別子（一意）。
     */
    client_id: string;
    /**
     * クライアントアプリケーションの表示名。
     */
    client_name: string;
    /**
     * クライアントの説明。
     */
    description: string | null;
    client_type: ClientType;
    /**
     * 許可されたリダイレクト URI のリスト。token exchange だけを使うクライアントでは空です。
     */
    redirect_uris: Array<string>;
    /**
     * RP-initiated logout（OIDC）でログアウト後に戻す先として登録された URI のリスト。
     * 登録が無い場合は空配列を返します。
     */
    post_logout_redirect_uris: Array<string>;
    /**
     * このクライアントに許可されたスコープのリスト。
     */
    allowed_scopes: Array<ScopeValue>;
    /**
     * このクライアントに許可されたグラントタイプのリスト。
     */
    grant_types_supported: Array<GrantType>;
    token_endpoint_auth_method: TokenEndpointAuthMethod;
    /**
     * client assertion の署名アルゴリズム。`private_key_jwt` 以外では `null`。
     */
    token_endpoint_auth_signing_alg: ClientAssertionSigningAlg | null;
    /**
     * 公開鍵を取得する JWK Set の URL。静的登録のクライアントと secret 系のクライアントでは `null`。
     */
    jwks_uri: string | null;
    /**
     * このクライアントのログインに使う IdP 側の application の識別子。既定の application を使う場合は `null`。
     */
    idp_application_id: string | null;
    /**
     * このクライアントのアクセストークンを受け取る資源サーバの URI（RFC 8707）。登録していないクライアントでは `null`。
     */
    resource_indicator: string | null;
    /**
     * Client ID Metadata Document の URL。この URL を client_id として認可要求を受けたときに認可サーバーが作ったクライアントでだけ値が入り、それ以外は `null`。
     * 値が入っているクライアントは削除できず、更新できるのは `is_active` だけです（422 `client-metadata-document-managed`）。
     */
    readonly client_id_metadata_url: string | null;
    /**
     * このクライアントのアプリでログインを始めるページの URL。登録していないクライアントでは `null`。
     * OpenID Connect の `initiate_login_uri` ではなく、アプリの通常のページを指します。
     */
    login_start_uri: string | null;
    /**
     * クライアントが有効かどうか。無効なクライアントは認可リクエストを受け付けません。発行済みのアクセストークンは introspection で `active: false` になります。
     */
    is_active: boolean;
    /**
     * クライアント登録日時（ISO 8601 形式）。
     */
    created_at: string;
    /**
     * クライアント最終更新日時（ISO 8601 形式）。
     */
    updated_at: string;
};
/**
 * 組織情報。
 * システムに登録された組織を表します。
 */
export type Organization = {
    /**
     * 組織識別子（UUID形式、一意）。
     */
    organization_id: string;
    /**
     * 組織の識別名（一意）。システム内部での識別に使用されます。
     *
     * - 小文字英数字とハイフンのみ使用可能
     * - 先頭・末尾にハイフンは使用不可
     */
    name: string;
    /**
     * 組織の表示名。UI上での表示に使用されます。
     */
    display_name: string | null;
    /**
     * 組織が有効かどうか。無効な組織は操作を受け付けません。
     */
    is_active: boolean;
    /**
     * SSOログインを強制するかどうか。
     * `true` の場合、この組織のドメインに属するユーザーはSSO認証のみが許可されます。
     */
    is_sso_enforced: boolean;
    /**
     * 監査ログを WorkOS へ転送しているかどうか（組織単位の opt-in）。
     * `false` の組織では、Admin Portal の `audit_log` intent は 403 になります。
     */
    is_audit_forwarding_enabled: boolean;
    /**
     * 組織登録日時（ISO 8601 形式）。
     */
    created_at: string;
    /**
     * 組織最終更新日時（ISO 8601 形式）。
     */
    updated_at: string;
};
/**
 * 組織メンバー向けエンドポイントが返す組織情報。
 * 共通の `Organization` フィールドに加え、ドメイン認証 / SSO connection の派生ステータスを含みます。
 */
export type MyOrganization = Organization & {
    domain_verification_status: DomainVerificationStatus;
    sso_connection_status: SsoConnectionStatus;
};
/**
 * 組織メンバー情報。
 */
export type OrganizationMember = {
    /**
     * メンバー識別子（UUID形式）。
     */
    id: string;
    user: OrganizationMemberUser;
    role: OrganizationRole;
    /**
     * メンバーのアバター画像 URL。アバター未設定時は `null`。
     * ユーザーレコードの `picture_url` を参照します。
     */
    avatar_src: string | null;
    /**
     * 組織への最終アクセス日時（ISO 8601 形式）。
     * 組織コンテキストでまだアクセスしていないメンバーは `null`。
     */
    last_access: string | null;
    domain_type: OrganizationMemberDomainType;
    /**
     * 組織への参加日時（ISO 8601 形式）。
     */
    joined_at: string;
};
/**
 * 組織メンバーのユーザー情報。
 */
export type OrganizationMemberUser = {
    /**
     * ユーザー識別子（UUID形式）。
     */
    id: string;
    /**
     * ユーザーのメールアドレス。
     */
    email: string;
    /**
     * ユーザーの表示名（姓名を結合したロケール依存の形式）。未設定時は `null`。
     */
    name: string | null;
    /**
     * ユーザーの名（given name）。姓名を分けて表示するクライアント向け。未設定時は `null`。
     */
    given_name: string | null;
    /**
     * ユーザーの姓（family name）。姓名を分けて表示するクライアント向け。未設定時は `null`。
     */
    family_name: string | null;
};
/**
 * メンバーのメールドメインが、組織に登録された verified ドメイン（`organization_email_domains`）と一致するかどうかを示す分類。
 * - `corporate`: メンバーのメールドメインが組織の verified ドメインと一致する。
 * - `personal`: 一致しない（フリーメールや個人利用と想定されるドメインを含む）。
 *
 * この分類はメンバーの email から動的に算出されるため、組織のドメイン登録状況に応じて変化します。
 */
export declare const OrganizationMemberDomainType: {
    readonly CORPORATE: "corporate";
    readonly PERSONAL: "personal";
};
/**
 * メンバーのメールドメインが、組織に登録された verified ドメイン（`organization_email_domains`）と一致するかどうかを示す分類。
 * - `corporate`: メンバーのメールドメインが組織の verified ドメインと一致する。
 * - `personal`: 一致しない（フリーメールや個人利用と想定されるドメインを含む）。
 *
 * この分類はメンバーの email から動的に算出されるため、組織のドメイン登録状況に応じて変化します。
 */
export type OrganizationMemberDomainType = typeof OrganizationMemberDomainType[keyof typeof OrganizationMemberDomainType];
/**
 * ロール別のメンバー数集計（フィルタ適用前の総件数）。
 * `include_counts=true` の場合のみレスポンスに含まれます。
 */
export type MemberRoleCounts = {
    /**
     * Owner ロールのメンバー数。
     */
    owner: number;
    /**
     * Admin ロールのメンバー数。
     */
    admin: number;
    /**
     * Security Admin ロールのメンバー数。
     */
    security_admin: number;
    /**
     * 一般 Member ロールのメンバー数。
     */
    member: number;
};
/**
 * メールドメイン分類別のメンバー数集計（フィルタ適用前の総件数）。
 * `include_counts=true` の場合のみレスポンスに含まれます。
 */
export type MemberDomainTypeCounts = {
    /**
     * 組織の verified ドメインに一致するメールを持つメンバー数。
     */
    corporate: number;
    /**
     * 組織の verified ドメインに一致しないメールを持つメンバー数。
     */
    personal: number;
};
/**
 * ページネーション情報。
 */
export type PaginationMeta = {
    /**
     * 現在のページ番号（1始まり）。
     */
    current_page: number;
    /**
     * 1ページあたりの件数。
     */
    per_page: number;
    /**
     * 総件数。
     */
    total: number;
    /**
     * 最終ページ番号。
     */
    last_page: number;
};
/**
 * クライアント登録リクエスト。
 */
export type AdminClientCreateRequest = {
    /**
     * クライアントアプリケーションの表示名。
     */
    client_name: string;
    /**
     * クライアントの説明（オプション）。
     */
    description?: string;
    /**
     * `public` は `token_endpoint_auth_method: none` とだけ、`confidential` は `none` 以外とだけ組み合わせられる。
     */
    client_type: ClientType;
    /**
     * 許可するリダイレクト URI のリスト。必須で、1 件以上を指定します。
     * ただし認可サーバーで token exchange を有効にしている場合は、`grant_types_supported` に `authorization_code` を含まないクライアント（token exchange だけを使うクライアント）に限り省略できます。
     */
    redirect_uris?: Array<string>;
    /**
     * RP-initiated logout（OIDC）でログアウト後に戻す URI のリスト（オプション）。
     * ここに登録された URI のみ end-session の `post_logout_redirect_uri` として利用できます。
     */
    post_logout_redirect_uris?: Array<string>;
    /**
     * このクライアントに許可するスコープのリスト。
     */
    allowed_scopes: Array<ScopeValue>;
    /**
     * このクライアントに許可するグラントタイプのリスト。
     * `urn:ietf:params:oauth:grant-type:token-exchange` は認可サーバーで token exchange を有効にしている場合だけ受け付け、public client（`token_endpoint_auth_method` が `none`）には付けられません（422 `client-registration-rejected`）。
     */
    grant_types_supported: Array<GrantType>;
    /**
     * このクライアントのアクセストークンを受け取る資源サーバの URI（RFC 8707）。認可リクエストの `resource` にはこの値を指定でき、token exchange ではこの値を `aud` に持つトークンだけを交換できます。
     * 認可サーバーで MCP クライアントを有効にしている場合だけ受け付け、他のクライアントと同じ値は登録できません（422 `client-registration-rejected`）。public client には指定できません。作成後は変更できません。
     */
    resource_indicator?: string | null;
    /**
     * このクライアントのアプリでログインを始めるページの URL（オプション）。
     * 絶対 URL で、認可サーバーが https を必須にしている環境では https に限ります。フラグメントとユーザー情報（`user@`）は含められません。
     * OpenID Connect の `initiate_login_uri` ではなく、アプリの通常のページを指します。
     */
    login_start_uri?: string | null;
    /**
     * `client_type: public` では `none` が必須（省略できない）、`confidential` では `none` を指定できない。
     * `none` ではクライアントシークレットを発行せず、`jwks` / `jwks_uri` も指定できない。
     */
    token_endpoint_auth_method?: TokenEndpointAuthMethod;
    /**
     * `token_endpoint_auth_method: private_key_jwt` のときのみ指定可。省略時は `RS256`。
     */
    token_endpoint_auth_signing_alg?: ClientAssertionSigningAlg;
    /**
     * `token_endpoint_auth_method: private_key_jwt` のとき、`jwks` と `jwks_uri` のどちらか一方が必須
     * （両方は指定できない、RFC 7591 §2）。それ以外の認証方式では指定できない。
     */
    jwks?: ClientJwkSet;
    /**
     * 公開鍵を取得する JWK Set の URL（`jwks` と排他、RFC 7591 §2）。`token_endpoint_auth_method: private_key_jwt`
     * かつ `token_endpoint_auth_signing_alg: ES256` のときのみ指定可。https（ポート 443）で、ホストはサーバー側の
     * 許可リストに一致する必要がある。登録時に一度取得・検証し、取得できないか EC P-256 の署名鍵以外を含む場合は
     * 422 `client-registration-rejected`（`reason` が `jwks_uri_` で始まる）で拒否する。作成後は変更できない。
     */
    jwks_uri?: string;
};
/**
 * クライアント登録成功レスポンス。
 *
 * **重要**: `client_secret` はこのレスポンスでのみ返却されます。
 * 後から再取得することはできないため、安全な場所に保存してください。
 */
export type AdminClientCreatedResponse = {
    /**
     * 発行されたクライアント識別子。
     */
    client_id: string;
    /**
     * 発行されたクライアントシークレット。`token_endpoint_auth_method` が secret 系のときだけ値が入り、`private_key_jwt` では `null`。
     *
     * **重要**: この値は一度しか表示されません。安全な場所に保存してください。
     */
    client_secret: string | null;
    /**
     * クライアントアプリケーションの表示名。
     */
    client_name: string;
    /**
     * クライアントの説明。
     */
    description: string | null;
    client_type: ClientType;
    /**
     * 許可されたリダイレクト URI のリスト。
     */
    redirect_uris: Array<string>;
    /**
     * RP-initiated logout（OIDC）でログアウト後に戻す先として登録された URI のリスト。
     */
    post_logout_redirect_uris: Array<string>;
    /**
     * このクライアントに許可されたスコープのリスト。
     */
    allowed_scopes: Array<string>;
    /**
     * このクライアントに許可されたグラントタイプのリスト。
     */
    grant_types_supported: Array<string>;
    /**
     * トークンエンドポイントでのクライアント認証方式。
     */
    token_endpoint_auth_method: string;
    /**
     * client assertion の署名アルゴリズム。`private_key_jwt` 以外では `null`。
     */
    token_endpoint_auth_signing_alg: ClientAssertionSigningAlg | null;
    /**
     * 公開鍵を取得する JWK Set の URL。静的登録のクライアントと secret 系のクライアントでは `null`。
     */
    jwks_uri: string | null;
    /**
     * このクライアントのログインに使う IdP 側の application の識別子。登録時は既定の application を使うので常に `null`。
     */
    idp_application_id: string | null;
    /**
     * このクライアントのアクセストークンを受け取る資源サーバの URI（RFC 8707）。登録していないクライアントでは `null`。
     */
    resource_indicator: string | null;
    /**
     * Client ID Metadata Document の URL。admin API で登録したクライアントでは常に `null`。
     */
    readonly client_id_metadata_url: string | null;
    /**
     * このクライアントのアプリでログインを始めるページの URL。登録していないクライアントでは `null`。
     */
    login_start_uri: string | null;
    /**
     * クライアントが有効かどうか。
     */
    is_active: boolean;
    /**
     * クライアント登録日時（ISO 8601 形式）。
     */
    created_at: string;
    /**
     * クライアント最終更新日時（ISO 8601 形式）。
     */
    updated_at: string;
};
/**
 * クライアント一覧レスポンス（ページネーション付き）。
 */
export type AdminClientListResponse = {
    /**
     * クライアントの配列。
     */
    data: Array<Client>;
    meta: PaginationMeta;
};
/**
 * 組織一覧レスポンス（ページネーション付き）。
 */
export type AdminOrganizationListResponse = {
    /**
     * 組織の配列。
     */
    data: Array<Organization>;
    meta: PaginationMeta;
};
/**
 * クライアント更新リクエスト。
 * 指定されたフィールドのみが更新されます。
 * `client_id_metadata_url` が入っているクライアントでは `is_active` だけを指定できます。
 */
export type AdminClientUpdateRequest = {
    /**
     * クライアントアプリケーションの表示名。
     */
    client_name?: string;
    /**
     * クライアントの説明。`null` を指定すると説明を削除します。
     */
    description?: string | null;
    /**
     * 許可するリダイレクト URI のリスト。
     */
    redirect_uris?: Array<string>;
    /**
     * RP-initiated logout（OIDC）でログアウト後に戻す URI のリスト。
     * 指定した場合は既存の登録をこの内容で置き換えます。空配列を指定するとすべて削除します。
     */
    post_logout_redirect_uris?: Array<string>;
    /**
     * このクライアントに許可するスコープのリスト。
     */
    allowed_scopes?: Array<ScopeValue>;
    /**
     * このクライアントに許可するグラントタイプのリスト。
     * `urn:ietf:params:oauth:grant-type:token-exchange` は認可サーバーで token exchange を有効にしている場合だけ受け付け、public client には付けられません（422 `client-registration-rejected`）。
     */
    grant_types_supported?: Array<GrantType>;
    /**
     * 変更できるのは `client_secret_basic` と `client_secret_post` の間だけ。それ以外の変更は 422 で拒否する。
     */
    token_endpoint_auth_method?: TokenEndpointAuthMethod;
    /**
     * クライアントの有効/無効を切り替えます。
     */
    is_active?: boolean;
    /**
     * このクライアントのログインに使う IdP 側の application の識別子（1〜255 文字の印字可能 ASCII）。
     * `null` または空文字を指定すると既定の application に戻します。既定の application の識別子は指定できません。
     */
    idp_application_id?: string | null;
    /**
     * このクライアントのアプリでログインを始めるページの URL。`null` を指定すると登録を削除します。
     * 絶対 URL で、認可サーバーが https を必須にしている環境では https に限ります。フラグメントとユーザー情報（`user@`）は含められません。
     */
    login_start_uri?: string | null;
};
/**
 * 組織登録リクエスト。
 */
export type AdminOrganizationCreateRequest = {
    /**
     * 組織の識別名。システム内部での識別に使用されます。
     *
     * - 小文字英数字とハイフンのみ使用可能
     * - 先頭・末尾にハイフンは使用不可
     * - システム内で一意である必要があります
     */
    name: string;
    /**
     * 組織の表示名（オプション）。UI上での表示に使用されます。`null` を指定するか省略すると表示名なしになります。
     */
    display_name?: string | null;
};
/**
 * 組織登録成功レスポンス。
 */
export type AdminOrganizationCreatedResponse = {
    /**
     * 発行された組織識別子（UUID形式）。
     */
    organization_id: string;
    /**
     * 組織の識別名。
     */
    name: string;
    /**
     * 組織の表示名。
     */
    display_name: string | null;
    /**
     * 組織が有効かどうか。
     */
    is_active: boolean;
    /**
     * SSOログインを強制するかどうか。
     * `true` の場合、この組織のドメインに属するユーザーはSSO認証のみが許可されます。
     */
    is_sso_enforced: boolean;
    /**
     * 組織登録日時（ISO 8601 形式）。
     */
    created_at: string;
    /**
     * 組織最終更新日時（ISO 8601 形式）。
     */
    updated_at: string;
};
/**
 * 組織更新リクエスト。
 * 指定されたフィールドのみが更新されます。
 */
export type AdminOrganizationUpdateRequest = {
    /**
     * 組織の識別名。システム内部での識別に使用されます。
     *
     * - 小文字英数字とハイフンのみ使用可能
     * - 先頭・末尾にハイフンは使用不可
     * - システム内で一意である必要があります
     */
    name?: string;
    /**
     * 組織の表示名。`null` を指定すると表示名を削除します。
     */
    display_name?: string | null;
    /**
     * 組織の有効/無効を切り替えます。
     * `false` を指定すると組織を無効化（論理削除）し、
     * `true` を指定すると再有効化します。
     * 無効な組織では、組織 API（`/organizations/{organization_id}*`）がメンバーにも 403 を返し、
     * 組織に紐づく認可コードの交換とリフレッシュトークンの更新が `invalid_grant` になり、
     * 組織に紐づくアクセストークンは introspection で `active: false` になります。
     * 再有効化すると、発行済みのリフレッシュトークンも再び使えます。
     */
    is_active?: boolean;
    /**
     * SSOログインを強制するかどうかを切り替えます。
     * `true` を指定すると、この組織のドメインに属するユーザーはSSO認証のみが許可されます。
     */
    is_sso_enforced?: boolean;
    /**
     * この組織の監査ログを WorkOS Audit Logs に転送するかどうかを切り替えます。
     * `true` にした時刻以降に起きたイベントだけが転送されます。すでに `true` の組織に `true` を指定しても、その時刻は変わりません。
     * `false` を指定すると転送を止めます。
     */
    is_audit_forwarding_enabled?: boolean;
};
/**
 * 組織メンバー一覧レスポンス（ページネーション付き）。
 * `include_counts=true` クエリ指定時のみ `role_counts` と `domain_counts` を含みます（フィルタ適用前の総件数）。
 */
export type AdminOrganizationMemberListResponse = {
    /**
     * 組織メンバーの配列。
     */
    data: Array<OrganizationMember>;
    meta: PaginationMeta;
    role_counts?: MemberRoleCounts;
    domain_counts?: MemberDomainTypeCounts;
};
/**
 * 組織メンバー一覧レスポンス（ページネーション付き）。
 * `include_counts=true` クエリ指定時のみ `role_counts` と `domain_counts` を含みます（フィルタ適用前の総件数）。
 */
export type OrganizationMemberListResponse = {
    /**
     * 組織メンバーの配列。
     */
    data: Array<OrganizationMember>;
    meta: PaginationMeta;
    role_counts?: MemberRoleCounts;
    domain_counts?: MemberDomainTypeCounts;
};
/**
 * メンバーロール変更リクエスト。
 */
export type AdminOrganizationMemberUpdateRequest = {
    role: OrganizationRole;
};
/**
 * 組織内でのロール。
 * - `owner`: 組織のオーナー。すべての権限を持つ。
 * - `admin`: 管理者。メンバーの招待・削除および請求管理が可能。ロール変更やセキュリティ管理は不可。
 * - `security_admin`: セキュリティ管理者。セキュリティ設定の管理が可能。メンバー管理や請求管理は不可。
 * - `member`: 一般メンバー。管理権限なし。
 */
export declare const OrganizationRole: {
    readonly OWNER: "owner";
    readonly ADMIN: "admin";
    readonly SECURITY_ADMIN: "security_admin";
    readonly MEMBER: "member";
};
/**
 * 組織内でのロール。
 * - `owner`: 組織のオーナー。すべての権限を持つ。
 * - `admin`: 管理者。メンバーの招待・削除および請求管理が可能。ロール変更やセキュリティ管理は不可。
 * - `security_admin`: セキュリティ管理者。セキュリティ設定の管理が可能。メンバー管理や請求管理は不可。
 * - `member`: 一般メンバー。管理権限なし。
 */
export type OrganizationRole = typeof OrganizationRole[keyof typeof OrganizationRole];
/**
 * 組織への招待情報。
 * メンバーを組織に招待する際に作成されます。
 */
export type OrganizationInvitation = {
    /**
     * 招待識別子（UUID形式、一意）。
     */
    id: string;
    /**
     * 招待先のメールアドレス。
     */
    email: string;
    role: OrganizationRole;
    /**
     * 招待のステータス。
     * - `pending`: 招待が送信され、承認待ち。
     * - `accepted`: 招待が承認された。
     * - `expired`: 招待の有効期限が切れた。
     * - `revoked`: 招待が取り消された。
     */
    status: 'pending' | 'accepted' | 'expired' | 'revoked';
    /**
     * 招待の有効期限（ISO 8601 形式）。
     */
    expires_at: string;
    /**
     * 招待作成日時（ISO 8601 形式）。
     */
    created_at: string;
};
/**
 * 組織へのメンバー招待リクエスト。
 */
export type AdminOrganizationInvitationCreateRequest = {
    /**
     * 招待先のメールアドレス。
     */
    email: string;
    role: OrganizationRole;
};
/**
 * 組織へのメンバー招待成功レスポンス。
 */
export type AdminOrganizationInvitationCreatedResponse = {
    /**
     * 発行された招待識別子（UUID形式）。
     */
    id: string;
    /**
     * 招待先のメールアドレス。
     */
    email: string;
    role: OrganizationRole;
    /**
     * 招待のステータス。新規作成時は常に `pending`。
     */
    status: 'pending';
    /**
     * 招待の有効期限（ISO 8601 形式）。
     */
    expires_at: string;
    /**
     * 招待の作成日時（ISO 8601 形式）。
     */
    created_at: string;
};
/**
 * WorkOS Admin Portal セッション作成リクエスト。
 * Admin Portal は組織のIT管理者がSSO接続の設定、ドメイン認証、監査ログの閲覧等をセルフサービスで行うための画面です。
 */
export type AdminPortalSessionCreateRequest = {
    intent: AdminPortalIntent;
};
/**
 * WorkOS Admin Portal セッション作成成功レスポンス。
 * 生成されたポータル URL は5分間有効です。
 */
export type AdminPortalSessionCreatedResponse = {
    /**
     * WorkOS Admin Portal の URL。
     * IT管理者がこの URL にアクセスすることで、SSO接続の設定を行えます。
     * この URL は発行から5分間有効です。
     */
    admin_portal_url: string;
};
/**
 * ユーザーの MFA リセットリクエスト。
 */
export type AdminUserMfaResetRequest = {
    /**
     * 対象ユーザーのメールアドレス（studio-auth が最後のログインで記録したもの）。
     */
    email: string;
    /**
     * 本人確認の記録を残したサポートチケットの番号。監査ログに記録されます。
     * チケット番号だけを入れ、氏名・電話番号などの個人情報を入れないでください。
     */
    reference: string;
};
/**
 * ユーザーの MFA リセット成功レスポンス。
 */
export type AdminUserMfaResetResponse = {
    /**
     * 対象ユーザーの識別子（UUID形式）。監査ログと突き合わせるときに使います。
     */
    user_id: string;
    /**
     * 削除した第 2 要素の数。リクエストの途中で既に無くなっていた要素も含みます。
     * 0 の場合は、要素が登録されていなかったか、指定したユーザーが意図した相手ではない可能性があります。
     */
    removed_second_factors: number;
};
/**
 * 組織Adminによるメンバー招待リクエスト。
 */
export type OrganizationInvitationCreateRequest = {
    /**
     * 招待先のメールアドレス。
     */
    email: string;
    role: OrganizationRole;
};
/**
 * 組織Adminによるメンバー招待成功レスポンス。
 */
export type OrganizationInvitationCreatedResponse = {
    /**
     * 発行された招待識別子（UUID形式）。
     */
    id: string;
    /**
     * 招待先のメールアドレス。
     */
    email: string;
    role: OrganizationRole;
    /**
     * 招待のステータス。新規作成時は常に `pending`。
     */
    status: 'pending';
    /**
     * 招待の有効期限（ISO 8601 形式）。
     */
    expires_at: string;
    /**
     * 招待の作成日時（ISO 8601 形式）。
     */
    created_at: string;
};
/**
 * メンバーロール変更リクエスト（組織メンバー向け）。
 */
export type OrganizationMemberUpdateRequest = {
    role: OrganizationRole;
};
/**
 * SSO 強制判定レスポンス
 */
export type CheckSsoEnforcementResponse = {
    /**
     * 判定対象のメールアドレスのドメインを検証済みのドメインとして持つ有効な組織が、SSO でのログインを強制しているかどうか。
     * 呼び出し元のクライアントや、そのユーザーが直前に SSO でログインしたかには依りません
     */
    enforced: boolean;
    /**
     * SSO でのログインを強制している、判定対象のメールアドレスのドメインを持つ組織の ID（呼び出し元のクライアントの組織ではない）。
     * 強制されていない場合は null
     */
    org_id: string | null;
};
/**
 * SSO 強制判定エンドポイントのエラーレスポンス
 */
export type SsoEnforcementErrorResponse = {
    /**
     * エラーコード
     */
    error: string;
    /**
     * エラーの説明
     */
    error_description: string;
};
/**
 * サービス情報のレスポンススキーマ。サービス名と OpenID Connect Discovery エンドポイントへのリンクを含みます。
 */
export type ServiceInfoResponse = {
    /**
     * サービス名
     */
    name: string;
    /**
     * OpenID Connect Discovery エンドポイントの URL
     */
    documentation: string;
};
/**
 * OAuth 2.0 認可リクエストのレスポンスタイプ (RFC 6749 Section 3.1.1)。本実装は Authorization Code フロー のみをサポートします。
 *
 * - `code`: Authorization Code フロー。認可サーバーは `redirect_uri` に認可コードを付与してリダイレクトします。
 */
export declare const ResponseType: {
    readonly CODE: "code";
};
/**
 * OAuth 2.0 認可リクエストのレスポンスタイプ (RFC 6749 Section 3.1.1)。本実装は Authorization Code フロー のみをサポートします。
 *
 * - `code`: Authorization Code フロー。認可サーバーは `redirect_uri` に認可コードを付与してリダイレクトします。
 */
export type ResponseType2 = typeof ResponseType[keyof typeof ResponseType];
/**
 * OAuth 2.0 グラントタイプ (RFC 6749)。
 *
 * - `authorization_code`: Authorization Code グラント (RFC 6749 Section 4.1)。`/oauth/authorize` で発行された認可コードをアクセストークンに交換します。
 * - `refresh_token`: Refresh Token グラント (RFC 6749 Section 6)。有効期限切れのアクセストークンを再発行します。
 * - `urn:ietf:params:oauth:grant-type:token-exchange`: Token Exchange グラント (RFC 8693)。受け取ったアクセストークンを、別のリソース向けのアクセストークンに交換します。認可サーバーで有効にしている場合だけ受け付け、無効なら `unsupported_grant_type` を返します。
 */
export declare const GrantType: {
    /**
     * AUTHORIZATION_CODE
     */
    readonly AUTHORIZATION_CODE: "authorization_code";
    /**
     * REFRESH_TOKEN
     */
    readonly REFRESH_TOKEN: "refresh_token";
    /**
     * TOKEN_EXCHANGE
     */
    readonly TOKEN_EXCHANGE: "urn:ietf:params:oauth:grant-type:token-exchange";
};
/**
 * OAuth 2.0 グラントタイプ (RFC 6749)。
 *
 * - `authorization_code`: Authorization Code グラント (RFC 6749 Section 4.1)。`/oauth/authorize` で発行された認可コードをアクセストークンに交換します。
 * - `refresh_token`: Refresh Token グラント (RFC 6749 Section 6)。有効期限切れのアクセストークンを再発行します。
 * - `urn:ietf:params:oauth:grant-type:token-exchange`: Token Exchange グラント (RFC 8693)。受け取ったアクセストークンを、別のリソース向けのアクセストークンに交換します。認可サーバーで有効にしている場合だけ受け付け、無効なら `unsupported_grant_type` を返します。
 */
export type GrantType = typeof GrantType[keyof typeof GrantType];
/**
 * OAuth 2.0 トークンタイプ (RFC 6749 Section 7.1 / RFC 6750)。本実装は Bearer トークンのみをサポートします。
 *
 * - `Bearer`: HTTP `Authorization: Bearer {token}` ヘッダーで提示する Bearer トークン。
 */
export declare const TokenType: {
    readonly BEARER: "Bearer";
};
/**
 * OAuth 2.0 トークンタイプ (RFC 6749 Section 7.1 / RFC 6750)。本実装は Bearer トークンのみをサポートします。
 *
 * - `Bearer`: HTTP `Authorization: Bearer {token}` ヘッダーで提示する Bearer トークン。
 */
export type TokenType = typeof TokenType[keyof typeof TokenType];
/**
 * クライアントが対象にしようとしているトークンの種類を示すヒント。
 * RFC 7009 (Revocation) および RFC 7662 (Introspection) で定義されます。
 *
 * 認可サーバーはこのヒントを参考にトークン検索を最適化できますが、
 * ヒントと異なる種類のトークンであっても処理を試みます。
 * 列挙値以外のヒントはエラーにせず、指定が無いものとして扱います (RFC 7009 Section 2.2)。
 *
 * - `access_token`: 短寿命のリソースアクセス用 Bearer トークン
 * - `refresh_token`: 長寿命のアクセストークン再発行用トークン
 */
export declare const TokenTypeHint: {
    readonly ACCESS_TOKEN: "access_token";
    readonly REFRESH_TOKEN: "refresh_token";
};
/**
 * クライアントが対象にしようとしているトークンの種類を示すヒント。
 * RFC 7009 (Revocation) および RFC 7662 (Introspection) で定義されます。
 *
 * 認可サーバーはこのヒントを参考にトークン検索を最適化できますが、
 * ヒントと異なる種類のトークンであっても処理を試みます。
 * 列挙値以外のヒントはエラーにせず、指定が無いものとして扱います (RFC 7009 Section 2.2)。
 *
 * - `access_token`: 短寿命のリソースアクセス用 Bearer トークン
 * - `refresh_token`: 長寿命のアクセストークン再発行用トークン
 */
export type TokenTypeHint = typeof TokenTypeHint[keyof typeof TokenTypeHint];
/**
 * RFC 6749 Section 5.2 で定義される OAuth 2.0 Token エンドポイントのエラーコード。
 *
 * - `invalid_request`: リクエストに必須パラメータが不足、無効なパラメータ値、重複パラメータ、または不正な形式。Token Exchange グラントでは、リクエストの形式不正に加え、`subject_token` が無効・期限切れ・このクライアント宛でない、またはユーザーの同意や所属が失われた場合 (RFC 8693 Section 2.2.2)
 * - `invalid_client`: クライアント認証失敗（未知のクライアント、認証情報なし、サポートされていない認証方式）
 * - `invalid_grant`: 認可コードまたはリフレッシュトークンが無効、期限切れ、失効、`redirect_uri` 不一致、または別クライアントに発行された。同意が必要なクライアントでは、`resource` を伴わずに発行された認可コード・リフレッシュトークンも含む
 * - `unauthorized_client`: 認証されたクライアントがこのグラントタイプを使用する権限がない。Token Exchange グラントでは、クライアントに資源サーバ（`resource_indicator`）が登録されていない場合も含む
 * - `unsupported_grant_type`: 認可サーバーがこのグラントタイプをサポートしていない
 * - `invalid_scope`: 要求されたスコープが無効、未知、不正、または元の認可範囲を超過
 * - `invalid_target`: `resource` が認可時に指定した資源サーバと異なる、形式不正・複数指定、または MCP クライアントの受け付けが無効な環境での指定 (RFC 8707 Section 2)。Token Exchange グラントでは、`audience` が交換先として許可されていない、または `resource` を送った場合 (RFC 8693 Section 2.2.2)
 */
export declare const TokenErrorCode: {
    readonly INVALID_REQUEST: "invalid_request";
    readonly INVALID_CLIENT: "invalid_client";
    readonly INVALID_GRANT: "invalid_grant";
    readonly UNAUTHORIZED_CLIENT: "unauthorized_client";
    readonly UNSUPPORTED_GRANT_TYPE: "unsupported_grant_type";
    readonly INVALID_SCOPE: "invalid_scope";
    readonly INVALID_TARGET: "invalid_target";
};
/**
 * RFC 6749 Section 5.2 で定義される OAuth 2.0 Token エンドポイントのエラーコード。
 *
 * - `invalid_request`: リクエストに必須パラメータが不足、無効なパラメータ値、重複パラメータ、または不正な形式。Token Exchange グラントでは、リクエストの形式不正に加え、`subject_token` が無効・期限切れ・このクライアント宛でない、またはユーザーの同意や所属が失われた場合 (RFC 8693 Section 2.2.2)
 * - `invalid_client`: クライアント認証失敗（未知のクライアント、認証情報なし、サポートされていない認証方式）
 * - `invalid_grant`: 認可コードまたはリフレッシュトークンが無効、期限切れ、失効、`redirect_uri` 不一致、または別クライアントに発行された。同意が必要なクライアントでは、`resource` を伴わずに発行された認可コード・リフレッシュトークンも含む
 * - `unauthorized_client`: 認証されたクライアントがこのグラントタイプを使用する権限がない。Token Exchange グラントでは、クライアントに資源サーバ（`resource_indicator`）が登録されていない場合も含む
 * - `unsupported_grant_type`: 認可サーバーがこのグラントタイプをサポートしていない
 * - `invalid_scope`: 要求されたスコープが無効、未知、不正、または元の認可範囲を超過
 * - `invalid_target`: `resource` が認可時に指定した資源サーバと異なる、形式不正・複数指定、または MCP クライアントの受け付けが無効な環境での指定 (RFC 8707 Section 2)。Token Exchange グラントでは、`audience` が交換先として許可されていない、または `resource` を送った場合 (RFC 8693 Section 2.2.2)
 */
export type TokenErrorCode = typeof TokenErrorCode[keyof typeof TokenErrorCode];
/**
 * RFC 7009 Section 2.2.1 および RFC 6749 Section 5.2 で定義される
 * `/oauth/revoke` エンドポイントのエラーコード。
 *
 * - `invalid_request`: リクエストに必須パラメータが不足、無効なパラメータ値、重複パラメータ、または不正な形式
 * - `invalid_client`: クライアント認証失敗（未知のクライアント、認証情報なし、サポートされていない認証方式）
 * - `unsupported_token_type`: 認可サーバーが提示されたトークンタイプの無効化をサポートしていない
 */
export declare const RevokeErrorCode: {
    readonly INVALID_REQUEST: "invalid_request";
    readonly INVALID_CLIENT: "invalid_client";
    readonly UNSUPPORTED_TOKEN_TYPE: "unsupported_token_type";
};
/**
 * RFC 7009 Section 2.2.1 および RFC 6749 Section 5.2 で定義される
 * `/oauth/revoke` エンドポイントのエラーコード。
 *
 * - `invalid_request`: リクエストに必須パラメータが不足、無効なパラメータ値、重複パラメータ、または不正な形式
 * - `invalid_client`: クライアント認証失敗（未知のクライアント、認証情報なし、サポートされていない認証方式）
 * - `unsupported_token_type`: 認可サーバーが提示されたトークンタイプの無効化をサポートしていない
 */
export type RevokeErrorCode = typeof RevokeErrorCode[keyof typeof RevokeErrorCode];
/**
 * RFC 7662 Section 2.3 および RFC 6749 Section 5.2 で定義される
 * `/oauth/introspect` エンドポイントのエラーコード。
 *
 * - `invalid_request`: リクエストに必須パラメータが不足、無効なパラメータ値、重複パラメータ、または不正な形式
 * - `invalid_client`: クライアント認証失敗（未知のクライアント、認証情報なし、サポートされていない認証方式）
 */
export declare const IntrospectErrorCode: {
    readonly INVALID_REQUEST: "invalid_request";
    readonly INVALID_CLIENT: "invalid_client";
};
/**
 * RFC 7662 Section 2.3 および RFC 6749 Section 5.2 で定義される
 * `/oauth/introspect` エンドポイントのエラーコード。
 *
 * - `invalid_request`: リクエストに必須パラメータが不足、無効なパラメータ値、重複パラメータ、または不正な形式
 * - `invalid_client`: クライアント認証失敗（未知のクライアント、認証情報なし、サポートされていない認証方式）
 */
export type IntrospectErrorCode = typeof IntrospectErrorCode[keyof typeof IntrospectErrorCode];
/**
 * `/oauth/authorize` が 302 リダイレクトの `?error=` クエリパラメータに設定するエラーコード
 * (OIDC Core 1.0 Section 3.1.2.6)。
 *
 * RFC 6749 Section 4.1.2.1 が定義する他のエラー (`unsupported_response_type` など) と、下記以外の
 * `invalid_request` は本実装では 422 Problem Details として `application/problem+json` 形式で返され、
 * `OauthAuthorizeErrorCode` を参照してください。
 *
 * `login_required` / `interaction_required` は `prompt=none` が指定されたときにのみ返されます。
 * `consent_required` は `prompt=none` か `prompt` に `consent` が指定されたときにのみ返されます。
 * それ以外では、対話が必要な状況では認可サーバがそのための画面を表示します。
 *
 * - `login_required`: 対話的な**認証**が必要だが `prompt=none` のため実行できない
 * (OIDC Core Section 3.1.2.6)。セッションが無い場合、トークンをバインドする organization で
 * 認証されていない（別の organization で認証した、または organization が不明な）セッションを
 * 再利用しようとした場合、SSO 強制 organization に対して非 SSO セッションを再利用しようとした
 * 場合に返します
 * - `interaction_required`: ユーザーは認証済みだが、続行するには対話が必要
 * (OIDC Core Section 3.1.2.6)。active な organization に 2 件以上所属していて
 * `organization_id` の指定が無く、どの organization にトークンをバインドするか
 * 確定できない場合に返します。`prompt=none` でなければ、この状況では認可サーバが
 * organization の選択画面を表示するため、クライアント側に選択 UI の実装は不要です。
 * `invitation_token` を指定した場合も、再利用可能なセッションがあれば返します。
 * 招待の受諾は IdP 側でしか行えず、`prompt=none` では IdP へリダイレクトできないためです
 * (セッションが無い場合や、対象 organization での再認証が必要な場合は `login_required` が優先されます)
 * - `consent_required`: ユーザーは認証済みだが、クライアントへのアクセス許可にユーザーの同意が必要
 * (OIDC Core Section 3.1.2.6)。同意が必要なクライアントで、そのユーザーがまだ同意していないか、
 * 同意済みの範囲を超える scope を要求した場合に返します。`prompt=none` でなければ、
 * 認可サーバが同意画面を表示します。`prompt` に `consent` を指定した場合は、同意が不要なクライアントに
 * 返します（OIDC Core Section 3.1.2.1 は同意を得られなければエラーを求めるため）
 * - `unauthorized_client`: 同意が必要な事前登録クライアント（`token_endpoint_auth_method=none`）の認可が、
 * この環境では現在無効になっている場合に返します。他の検証をすべて通った要求にだけ、`prompt` に関係なく
 * 返します。同じ環境で URL 形式の `client_id`（Client ID Metadata Document）は 400、`resource` を指定した要求は
 * 422 の `invalid_target` になり、この値には到達しません。`authorization_code` grant が登録されていない
 * 場合の `unauthorized_client` は 422 Problem Details（`OauthAuthorizeErrorCode`）です
 * - `invalid_request`: `prompt` で `none` と他の値を併用した、または `prompt` キーを重複させた場合に返します
 * (RFC 6749 Section 3.1、OIDC Core Section 3.1.2.1)。他の検証をすべて通った要求にだけ返し、
 * `prompt=none` と `max_age=0` の `login_required` より優先します
 * - `request_not_supported`: `request` パラメータ（Request Object）を指定した場合に返します
 * (OIDC Core Section 3.1.2.6)。本 OP は Request Object に対応していません。他の検証をすべて通った要求にだけ返します
 * - `request_uri_not_supported`: `request_uri` パラメータを指定した場合に返します (OIDC Core Section 6.2)。
 * `request` と同時に指定した場合もこの値です。他の検証をすべて通った要求にだけ返します
 */
export declare const OidcAuthorizeErrorCode: {
    readonly LOGIN_REQUIRED: "login_required";
    readonly INTERACTION_REQUIRED: "interaction_required";
    readonly CONSENT_REQUIRED: "consent_required";
    readonly UNAUTHORIZED_CLIENT: "unauthorized_client";
    readonly INVALID_REQUEST: "invalid_request";
    readonly REQUEST_NOT_SUPPORTED: "request_not_supported";
    readonly REQUEST_URI_NOT_SUPPORTED: "request_uri_not_supported";
};
/**
 * `/oauth/authorize` が 302 リダイレクトの `?error=` クエリパラメータに設定するエラーコード
 * (OIDC Core 1.0 Section 3.1.2.6)。
 *
 * RFC 6749 Section 4.1.2.1 が定義する他のエラー (`unsupported_response_type` など) と、下記以外の
 * `invalid_request` は本実装では 422 Problem Details として `application/problem+json` 形式で返され、
 * `OauthAuthorizeErrorCode` を参照してください。
 *
 * `login_required` / `interaction_required` は `prompt=none` が指定されたときにのみ返されます。
 * `consent_required` は `prompt=none` か `prompt` に `consent` が指定されたときにのみ返されます。
 * それ以外では、対話が必要な状況では認可サーバがそのための画面を表示します。
 *
 * - `login_required`: 対話的な**認証**が必要だが `prompt=none` のため実行できない
 * (OIDC Core Section 3.1.2.6)。セッションが無い場合、トークンをバインドする organization で
 * 認証されていない（別の organization で認証した、または organization が不明な）セッションを
 * 再利用しようとした場合、SSO 強制 organization に対して非 SSO セッションを再利用しようとした
 * 場合に返します
 * - `interaction_required`: ユーザーは認証済みだが、続行するには対話が必要
 * (OIDC Core Section 3.1.2.6)。active な organization に 2 件以上所属していて
 * `organization_id` の指定が無く、どの organization にトークンをバインドするか
 * 確定できない場合に返します。`prompt=none` でなければ、この状況では認可サーバが
 * organization の選択画面を表示するため、クライアント側に選択 UI の実装は不要です。
 * `invitation_token` を指定した場合も、再利用可能なセッションがあれば返します。
 * 招待の受諾は IdP 側でしか行えず、`prompt=none` では IdP へリダイレクトできないためです
 * (セッションが無い場合や、対象 organization での再認証が必要な場合は `login_required` が優先されます)
 * - `consent_required`: ユーザーは認証済みだが、クライアントへのアクセス許可にユーザーの同意が必要
 * (OIDC Core Section 3.1.2.6)。同意が必要なクライアントで、そのユーザーがまだ同意していないか、
 * 同意済みの範囲を超える scope を要求した場合に返します。`prompt=none` でなければ、
 * 認可サーバが同意画面を表示します。`prompt` に `consent` を指定した場合は、同意が不要なクライアントに
 * 返します（OIDC Core Section 3.1.2.1 は同意を得られなければエラーを求めるため）
 * - `unauthorized_client`: 同意が必要な事前登録クライアント（`token_endpoint_auth_method=none`）の認可が、
 * この環境では現在無効になっている場合に返します。他の検証をすべて通った要求にだけ、`prompt` に関係なく
 * 返します。同じ環境で URL 形式の `client_id`（Client ID Metadata Document）は 400、`resource` を指定した要求は
 * 422 の `invalid_target` になり、この値には到達しません。`authorization_code` grant が登録されていない
 * 場合の `unauthorized_client` は 422 Problem Details（`OauthAuthorizeErrorCode`）です
 * - `invalid_request`: `prompt` で `none` と他の値を併用した、または `prompt` キーを重複させた場合に返します
 * (RFC 6749 Section 3.1、OIDC Core Section 3.1.2.1)。他の検証をすべて通った要求にだけ返し、
 * `prompt=none` と `max_age=0` の `login_required` より優先します
 * - `request_not_supported`: `request` パラメータ（Request Object）を指定した場合に返します
 * (OIDC Core Section 3.1.2.6)。本 OP は Request Object に対応していません。他の検証をすべて通った要求にだけ返します
 * - `request_uri_not_supported`: `request_uri` パラメータを指定した場合に返します (OIDC Core Section 6.2)。
 * `request` と同時に指定した場合もこの値です。他の検証をすべて通った要求にだけ返します
 */
export type OidcAuthorizeErrorCode = typeof OidcAuthorizeErrorCode[keyof typeof OidcAuthorizeErrorCode];
/**
 * `/oauth/authorize` が 422 Problem Details (`application/problem+json`) のレスポンスボディで
 * `extensions.error` に設定する OAuth 2.0 エラーコード (RFC 6749 Section 4.1.2.1)。
 *
 * 本実装が実際に返す値のみ列挙しています。`invalid_scope` については `extensions.error` ではなく
 * より詳細な `extensions.scope_violation` 経由で通知されるため本 enum には含みません。
 *
 * - `invalid_request`: リクエストに必須パラメータが不足、無効なパラメータ値、または不正な形式 (PKCE S256 未指定、`state` / `nonce` 不正、組織指定不正など)
 * - `unsupported_response_type`: `response_type` が `code` 以外。本実装は Authorization Code フローのみサポート
 * - `unauthorized_client`: クライアント登録の `grant_types_supported` に `authorization_code` が無い (RFC 6749 Section 4.1.2.1)。認可リクエスト行も IdP へのリダイレクトも作られません
 * - `invalid_target`: `resource` が未登録・形式不正・複数指定、または MCP クライアントの受け付けが無効な環境での指定 (RFC 8707 Section 2)
 */
export declare const OauthAuthorizeErrorCode: {
    readonly INVALID_REQUEST: "invalid_request";
    readonly UNSUPPORTED_RESPONSE_TYPE: "unsupported_response_type";
    readonly UNAUTHORIZED_CLIENT: "unauthorized_client";
    readonly INVALID_TARGET: "invalid_target";
};
/**
 * `/oauth/authorize` が 422 Problem Details (`application/problem+json`) のレスポンスボディで
 * `extensions.error` に設定する OAuth 2.0 エラーコード (RFC 6749 Section 4.1.2.1)。
 *
 * 本実装が実際に返す値のみ列挙しています。`invalid_scope` については `extensions.error` ではなく
 * より詳細な `extensions.scope_violation` 経由で通知されるため本 enum には含みません。
 *
 * - `invalid_request`: リクエストに必須パラメータが不足、無効なパラメータ値、または不正な形式 (PKCE S256 未指定、`state` / `nonce` 不正、組織指定不正など)
 * - `unsupported_response_type`: `response_type` が `code` 以外。本実装は Authorization Code フローのみサポート
 * - `unauthorized_client`: クライアント登録の `grant_types_supported` に `authorization_code` が無い (RFC 6749 Section 4.1.2.1)。認可リクエスト行も IdP へのリダイレクトも作られません
 * - `invalid_target`: `resource` が未登録・形式不正・複数指定、または MCP クライアントの受け付けが無効な環境での指定 (RFC 8707 Section 2)
 */
export type OauthAuthorizeErrorCode = typeof OauthAuthorizeErrorCode[keyof typeof OauthAuthorizeErrorCode];
/**
 * 認可リクエストの `scope` が不正な理由。
 * - `missing_openid`: `openid` が含まれていない。
 * - `unsupported`: サポートしていない値が含まれている。
 * - `offline_not_allowed`: このクライアントには `offline_access` が許可されていない。
 */
export declare const OauthScopeViolation: {
    readonly MISSING_OPENID: "missing_openid";
    readonly UNSUPPORTED: "unsupported";
    readonly OFFLINE_NOT_ALLOWED: "offline_not_allowed";
};
/**
 * 認可リクエストの `scope` が不正な理由。
 * - `missing_openid`: `openid` が含まれていない。
 * - `unsupported`: サポートしていない値が含まれている。
 * - `offline_not_allowed`: このクライアントには `offline_access` が許可されていない。
 */
export type OauthScopeViolation = typeof OauthScopeViolation[keyof typeof OauthScopeViolation];
/**
 * IdP (WorkOS) からの `/oauth/callback` 応答で `?error=` クエリパラメータに設定されるエラーコード
 * (RFC 6749 Section 4.1.2.1)。`/oauth/authorize` が本実装から返すエラーコード
 * (`OidcAuthorizeErrorCode` / `OauthAuthorizeErrorCode`) とは emit 元が異なるため別 enum として定義。
 *
 * - `access_denied`: ユーザーが認可を拒否した
 * - `server_error`: IdP でサーバーエラーが発生した
 * - `temporarily_unavailable`: IdP が一時的に利用不可
 * - `invalid_request`: リクエストが不正
 * - `unauthorized_client`: クライアントが認可されていない
 * - `unsupported_response_type`: `response_type` がサポートされていない
 * - `invalid_scope`: スコープが不正
 */
export declare const IdpAuthorizeErrorCode: {
    readonly ACCESS_DENIED: "access_denied";
    readonly SERVER_ERROR: "server_error";
    readonly TEMPORARILY_UNAVAILABLE: "temporarily_unavailable";
    readonly INVALID_REQUEST: "invalid_request";
    readonly UNAUTHORIZED_CLIENT: "unauthorized_client";
    readonly UNSUPPORTED_RESPONSE_TYPE: "unsupported_response_type";
    readonly INVALID_SCOPE: "invalid_scope";
};
/**
 * IdP (WorkOS) からの `/oauth/callback` 応答で `?error=` クエリパラメータに設定されるエラーコード
 * (RFC 6749 Section 4.1.2.1)。`/oauth/authorize` が本実装から返すエラーコード
 * (`OidcAuthorizeErrorCode` / `OauthAuthorizeErrorCode`) とは emit 元が異なるため別 enum として定義。
 *
 * - `access_denied`: ユーザーが認可を拒否した
 * - `server_error`: IdP でサーバーエラーが発生した
 * - `temporarily_unavailable`: IdP が一時的に利用不可
 * - `invalid_request`: リクエストが不正
 * - `unauthorized_client`: クライアントが認可されていない
 * - `unsupported_response_type`: `response_type` がサポートされていない
 * - `invalid_scope`: スコープが不正
 */
export type IdpAuthorizeErrorCode = typeof IdpAuthorizeErrorCode[keyof typeof IdpAuthorizeErrorCode];
/**
 * フィールド名をキーとした、バリデーションエラーメッセージ配列のマップ。
 * 機械可読な用途には `invalid_params` を使用してください。
 */
export type ValidationErrorMessages = {
    [key: string]: Array<string>;
};
/**
 * バリデーションに失敗したパラメータ 1 件分の情報。
 * RFC 9457 の拡張メンバー `invalid_params` の要素として返却されます。
 */
export type InvalidParam = {
    /**
     * 失敗したパラメータ名。リクエストボディのフィールド名、クエリパラメータ名、パスパラメータ名のいずれか。
     */
    name: string;
    /**
     * 失敗理由の人間可読な説明。
     */
    reason: string;
};
/**
 * バリデーションに失敗したパラメータの一覧。
 */
export type InvalidParamList = Array<InvalidParam>;
/**
 * Subject Identifier タイプ (OIDC Core 1.0 Section 8)。
 * - `public`: すべての RP に同一の `sub` を返す
 */
export declare const SubjectType: {
    readonly PUBLIC: "public";
};
/**
 * Subject Identifier タイプ (OIDC Core 1.0 Section 8)。
 * - `public`: すべての RP に同一の `sub` を返す
 */
export type SubjectType = typeof SubjectType[keyof typeof SubjectType];
/**
 * JSON Web Key (JWK) の基底スキーマ (RFC 7517)。
 * `kty` discriminator で具象サブクラス (RsaJsonWebKey / EcJsonWebKey) にルーティングされます。
 */
export type JsonWebKey = {
    kty: JwkKeyType;
    use: JwkKeyUse;
    /**
     * 鍵 ID (Key ID)。
     * JWT ヘッダーの kid と照合して使用する鍵を特定します。
     */
    kid: string;
    alg: JwkSigningAlg;
    [key: string]: unknown;
};
/**
 * RSA JSON Web Key (JWK)。
 * RSA 公開鍵を JSON 形式で表現します (RFC 7517)。
 */
export type RsaJsonWebKey = Omit<JsonWebKey, 'kty'> & {
    /**
     * RSA 公開鍵のモジュラス (Modulus)。
     * Base64url エンコードされた値。
     */
    n: string;
    /**
     * RSA 公開鍵の指数 (Exponent)。
     * Base64url エンコードされた値。
     */
    e: string;
    kty: 'RSA';
    [key: string]: unknown;
};
/**
 * EC JSON Web Key (JWK)。
 * 楕円曲線 (Elliptic Curve) 公開鍵を JSON 形式で表現します (RFC 7517)。
 */
export type EcJsonWebKey = Omit<JsonWebKey, 'kty'> & {
    /**
     * 楕円曲線名 (Curve)。
     * ES256 の場合は "P-256"。
     */
    crv: 'P-256';
    /**
     * 楕円曲線の x 座標 (X Coordinate)。
     * Base64url エンコードされた値。
     */
    x: string;
    /**
     * 楕円曲線の y 座標 (Y Coordinate)。
     * Base64url エンコードされた値。
     */
    y: string;
    kty: 'EC';
    [key: string]: unknown;
};
/**
 * 鍵タイプ (Key Type, RFC 7517)。
 * JWK の discriminator として使用されます。
 */
export declare const JwkKeyType: {
    readonly RSA: "RSA";
    readonly EC: "EC";
};
/**
 * 鍵タイプ (Key Type, RFC 7517)。
 * JWK の discriminator として使用されます。
 */
export type JwkKeyType = typeof JwkKeyType[keyof typeof JwkKeyType];
/**
 * 公開鍵の用途 (Public Key Use, RFC 7517)。
 * 署名検証用の場合は `sig`。
 */
export declare const JwkKeyUse: {
    readonly SIG: "sig";
};
/**
 * 公開鍵の用途 (Public Key Use, RFC 7517)。
 * 署名検証用の場合は `sig`。
 */
export type JwkKeyUse = typeof JwkKeyUse[keyof typeof JwkKeyUse];
/**
 * 署名アルゴリズム (Algorithm, RFC 7517)。
 * この鍵で使用する JWS アルゴリズムを示します。
 */
export declare const JwkSigningAlg: {
    readonly RS256: "RS256";
    readonly PS256: "PS256";
    readonly ES256: "ES256";
};
/**
 * 署名アルゴリズム (Algorithm, RFC 7517)。
 * この鍵で使用する JWS アルゴリズムを示します。
 */
export type JwkSigningAlg = typeof JwkSigningAlg[keyof typeof JwkSigningAlg];
/**
 * OAuth 2.0 クライアント識別子。登録済みクライアントの識別子（英数字小文字・ハイフン、8〜128 文字）か、
 * Client ID Metadata Document の URL（`https://` で始まる 512 バイト以下の URL）。
 *
 * URL 形式は、ディスカバリーの `client_id_metadata_document_supported` が `true` のときだけ受け付けます。
 * URL は送ったバイト列のまま照合し、正規化しません。
 */
export type ClientIdOrMetadataUrl = string;
/**
 * 認証後にリダイレクトする URI。登録済みのコールバック URI と一致する必要があります。
 *
 * **重要**: `/oauth/authorize` で使用した値と `/oauth/token` で送信する値は完全一致する必要があります（RFC 6749 Section 4.1.3）。
 * クライアントは事前に認可サーバーへリダイレクト URI を登録し、ホワイトリスト化されたもののみが許可されます。
 */
export type RedirectUri = string;
/**
 * 要求するスコープを空白区切りで指定します（例: `openid profile email`）。
 *
 * **許可されたスコープ値**:
 * - `openid`: OpenID Connect 認証（必須）
 * - `profile`: ユーザープロファイル情報へのアクセス
 * - `email`: メールアドレスへのアクセス
 * - `offline_access`: リフレッシュトークンの発行
 * - `studio.design.read` / `studio.design.write`: Studio のデザインデータの読み取り / 書き込み（認可サーバーで MCP クライアントを有効にしている場合だけ受け付ける）
 */
export type Scope = string;
/**
 * PKCE コードチャレンジメソッド。本実装は S256（SHA-256）のみをサポートします。
 *
 * **RFC 7636 Section 4.3**:
 * - `S256`: code_challenge = BASE64URL(SHA256(ASCII(code_verifier)))
 * - `plain`: セキュリティ上のリスクがあるため、本実装では非サポート
 *
 * クライアントは必ず S256 メソッドを使用してください。
 */
export declare const CodeChallengeMethod: {
    readonly S256: "S256";
};
/**
 * PKCE コードチャレンジメソッド。本実装は S256（SHA-256）のみをサポートします。
 *
 * **RFC 7636 Section 4.3**:
 * - `S256`: code_challenge = BASE64URL(SHA256(ASCII(code_verifier)))
 * - `plain`: セキュリティ上のリスクがあるため、本実装では非サポート
 *
 * クライアントは必ず S256 メソッドを使用してください。
 */
export type CodeChallengeMethod2 = typeof CodeChallengeMethod[keyof typeof CodeChallengeMethod];
/**
 * PKCE (RFC 7636) で使用する文字列。unreserved 文字セット（A-Z, a-z, 0-9, -, ., _, ~）のみで構成されます。
 *
 * **RFC 7636 Section 4.1**:
 * > unreserved = ALPHA / DIGIT / "-" / "." / "_" / "~"
 *
 * このスキーマは code_challenge と code_verifier の両方に使用されます。
 */
export type PkceVerifierString = string;
/**
 * OIDC 認証プロンプト制御 (OIDC Core 1.0 Section 3.1.2.1)。`PromptValue` の値を半角スペース 1 つで区切って並べる。
 * 同じ値の重複はまとめて扱う。未指定ならセッションがあれば利用、なければ IdP リダイレクト（`invitation_token`
 * 指定時はセッションがあっても IdP へリダイレクト）。
 *
 * 次の要求は 400（`validation-error`）で、クライアントへリダイレクトしない:
 * - `PromptValue` に無い値、大文字、先頭・末尾・連続の空白、タブなどの区切り
 * - 65 バイト以上、`prompt[]=` のような配列形式
 *
 * 次の要求は `error=invalid_request` をクライアントの `redirect_uri` へリダイレクトする:
 * - `none` と他の値の併用（`none login`）
 * - `prompt` キーの重複（`prompt=login&prompt=login`）
 *
 * `max_age=0` は `login` と同等に扱われます。`none` と `max_age=0` を併用した場合は
 * `login_required` を返します。
 */
export type Prompt = string;
/**
 * WorkOS AuthKit で最初に表示する画面のヒント。
 * - `sign-up`: サインアップ画面を表示するようヒントを送る
 * - `sign-in`: サインイン画面を表示するようヒントを送る
 * - 未指定: 本サーバは値を送らず、WorkOS 側の既定に従う（WorkOS SDK v9 の定義では `sign-in`）
 */
export declare const ScreenHint: {
    readonly SIGN_UP: "sign-up";
    readonly SIGN_IN: "sign-in";
};
/**
 * WorkOS AuthKit で最初に表示する画面のヒント。
 * - `sign-up`: サインアップ画面を表示するようヒントを送る
 * - `sign-in`: サインイン画面を表示するようヒントを送る
 * - 未指定: 本サーバは値を送らず、WorkOS 側の既定に従う（WorkOS SDK v9 の定義では `sign-in`）
 */
export type ScreenHint2 = typeof ScreenHint[keyof typeof ScreenHint];
/**
 * OAuth 2.0 クライアント識別子（英数字小文字・ハイフン）。
 *
 * クライアントは事前に認可サーバーに登録され、一意の識別子が発行されます。
 * パブリッククライアント（SPA、モバイルアプリ）と機密クライアント（サーバーサイドアプリ）の両方で使用されます。
 */
export type ClientId = string;
/**
 * クライアントタイプ。
 *
 * - `confidential`: 機密クライアント（サーバーサイドアプリ）。クライアントシークレットを安全に保持可能。
 * - `public`: 公開クライアント（ネイティブアプリ・ブラウザアプリ）。クライアントシークレットを保持できない。段階投入中で、有効な環境でのみ受け付ける。
 */
export declare const ClientType: {
    readonly CONFIDENTIAL: "confidential";
    readonly PUBLIC: "public";
};
/**
 * クライアントタイプ。
 *
 * - `confidential`: 機密クライアント（サーバーサイドアプリ）。クライアントシークレットを安全に保持可能。
 * - `public`: 公開クライアント（ネイティブアプリ・ブラウザアプリ）。クライアントシークレットを保持できない。段階投入中で、有効な環境でのみ受け付ける。
 */
export type ClientType = typeof ClientType[keyof typeof ClientType];
/**
 * 個別のスコープ値。空白区切りの `scope` 文字列 (`Scope.yaml`) を構成する 1 要素。
 *
 * - `openid`: OpenID Connect による認証を要求する（必須）
 * - `profile`: 氏名等のプロフィールクレームを要求する
 * - `email`: メールアドレスのクレームを要求する
 * - `offline_access`: リフレッシュトークンの発行を要求する
 * - `studio.design.read`: Studio のデザインデータの読み取りを要求する（認可サーバーで MCP クライアントを有効にしている場合だけ受け付ける）
 * - `studio.design.write`: Studio のデザインデータの書き込みを要求する（認可サーバーで MCP クライアントを有効にしている場合だけ受け付ける）
 */
export declare const ScopeValue: {
    readonly OPENID: "openid";
    readonly PROFILE: "profile";
    readonly EMAIL: "email";
    readonly OFFLINE_ACCESS: "offline_access";
    readonly STUDIO_DESIGN_READ: "studio.design.read";
    readonly STUDIO_DESIGN_WRITE: "studio.design.write";
};
/**
 * 個別のスコープ値。空白区切りの `scope` 文字列 (`Scope.yaml`) を構成する 1 要素。
 *
 * - `openid`: OpenID Connect による認証を要求する（必須）
 * - `profile`: 氏名等のプロフィールクレームを要求する
 * - `email`: メールアドレスのクレームを要求する
 * - `offline_access`: リフレッシュトークンの発行を要求する
 * - `studio.design.read`: Studio のデザインデータの読み取りを要求する（認可サーバーで MCP クライアントを有効にしている場合だけ受け付ける）
 * - `studio.design.write`: Studio のデザインデータの書き込みを要求する（認可サーバーで MCP クライアントを有効にしている場合だけ受け付ける）
 */
export type ScopeValue = typeof ScopeValue[keyof typeof ScopeValue];
/**
 * トークンエンドポイントでのクライアント認証方式 (OIDC Core 1.0 Section 9)。
 *
 * - `client_secret_basic`: HTTP Basic 認証
 * - `client_secret_post`: リクエストボディでの送信
 * - `private_key_jwt`: JWT による認証
 * - `none`: クライアント認証なし（public client。PKCE で認可コードを保護する）。段階投入中で、有効な環境でのみ受け付ける
 */
export declare const TokenEndpointAuthMethod: {
    readonly CLIENT_SECRET_BASIC: "client_secret_basic";
    readonly CLIENT_SECRET_POST: "client_secret_post";
    readonly PRIVATE_KEY_JWT: "private_key_jwt";
    readonly NONE: "none";
};
/**
 * トークンエンドポイントでのクライアント認証方式 (OIDC Core 1.0 Section 9)。
 *
 * - `client_secret_basic`: HTTP Basic 認証
 * - `client_secret_post`: リクエストボディでの送信
 * - `private_key_jwt`: JWT による認証
 * - `none`: クライアント認証なし（public client。PKCE で認可コードを保護する）。段階投入中で、有効な環境でのみ受け付ける
 */
export type TokenEndpointAuthMethod = typeof TokenEndpointAuthMethod[keyof typeof TokenEndpointAuthMethod];
/**
 * private_key_jwt の client assertion に使う署名アルゴリズム。
 * サーバーが client assertion の検証に受け付けるのはこの 2 つ（`JwkSigningAlg` の `PS256` は ID トークン署名専用）。
 * `jwks_uri` で鍵を登録するクライアントは `ES256` のみ。
 */
export declare const ClientAssertionSigningAlg: {
    readonly RS256: "RS256";
    readonly ES256: "ES256";
};
/**
 * private_key_jwt の client assertion に使う署名アルゴリズム。
 * サーバーが client assertion の検証に受け付けるのはこの 2 つ（`JwkSigningAlg` の `PS256` は ID トークン署名専用）。
 * `jwks_uri` で鍵を登録するクライアントは `ES256` のみ。
 */
export type ClientAssertionSigningAlg = typeof ClientAssertionSigningAlg[keyof typeof ClientAssertionSigningAlg];
/**
 * クライアントが静的に登録する公開鍵（RFC 7517 JWK）。秘密鍵成分（`d` 等）を含めてはならない。
 * `kty: EC` は `crv: P-256` と `x` / `y`、`kty: RSA` は `n` / `e` を必須とする。
 */
export type ClientPublicJwk = {
    kty: JwkKeyType;
    /**
     * 鍵 ID。assertion の JWT ヘッダー `kid` と一致させる。
     */
    kid: string;
    use?: JwkKeyUse;
    alg?: ClientAssertionSigningAlg;
    /**
     * 楕円曲線名。`kty: EC` のとき `P-256`。
     */
    crv?: 'P-256';
    /**
     * EC 公開鍵の x 座標（base64url）。
     */
    x?: string;
    /**
     * EC 公開鍵の y 座標（base64url）。
     */
    y?: string;
    /**
     * RSA 公開鍵のモジュラス（base64url）。
     */
    n?: string;
    /**
     * RSA 公開鍵の指数（base64url）。
     */
    e?: string;
    [key: string]: unknown;
};
/**
 * クライアントが静的に登録する公開鍵の集合（RFC 7517 JWK Set）。
 */
export type ClientJwkSet = {
    keys: Array<ClientPublicJwk>;
};
/**
 * 組織メンバー一覧のソート基準フィールド。
 * - `name`: ユーザー表示名
 * - `email`: ユーザーメールアドレス
 * - `role`: 組織内ロール
 * - `joined_at`: 組織への参加日時
 * - `last_access`: 組織への最終アクセス日時
 */
export declare const OrganizationMemberSortBy: {
    readonly NAME: "name";
    readonly EMAIL: "email";
    readonly ROLE: "role";
    readonly JOINED_AT: "joined_at";
    readonly LAST_ACCESS: "last_access";
};
/**
 * 組織メンバー一覧のソート基準フィールド。
 * - `name`: ユーザー表示名
 * - `email`: ユーザーメールアドレス
 * - `role`: 組織内ロール
 * - `joined_at`: 組織への参加日時
 * - `last_access`: 組織への最終アクセス日時
 */
export type OrganizationMemberSortBy = typeof OrganizationMemberSortBy[keyof typeof OrganizationMemberSortBy];
/**
 * ソート順。
 * - `asc`: 昇順
 * - `desc`: 降順
 */
export declare const SortOrder: {
    readonly ASC: "asc";
    readonly DESC: "desc";
};
/**
 * ソート順。
 * - `asc`: 昇順
 * - `desc`: 降順
 */
export type SortOrder = typeof SortOrder[keyof typeof SortOrder];
/**
 * メンバー 1 件の取得エンドポイントが返す組織メンバー情報。
 * 一覧と共通の `OrganizationMember` フィールドに加え、メールアドレスの確認状態を含みます。
 */
export type OrganizationMemberDetail = OrganizationMember & {
    /**
     * `user.email` が確認済みかどうか。
     * ID トークンの `email_verified` クレームと同じ値です。
     */
    email_verified: boolean;
};
/**
 * 組織招待一覧レスポンス（ページネーション付き）。
 */
export type AdminOrganizationInvitationListResponse = {
    /**
     * 招待の配列。
     */
    data: Array<OrganizationInvitation>;
    meta: PaginationMeta;
};
/**
 * Admin Portal セッションで開く画面。
 * - `sso`: SSO connection の設定画面
 * - `domain_verification`: ドメイン認証の設定画面
 * - `audit_log`: 監査ログの閲覧画面
 */
export declare const AdminPortalIntent: {
    readonly SSO: "sso";
    readonly DOMAIN_VERIFICATION: "domain_verification";
    readonly AUDIT_LOG: "audit_log";
};
/**
 * Admin Portal セッションで開く画面。
 * - `sso`: SSO connection の設定画面
 * - `domain_verification`: ドメイン認証の設定画面
 * - `audit_log`: 監査ログの閲覧画面
 */
export type AdminPortalIntent = typeof AdminPortalIntent[keyof typeof AdminPortalIntent];
/**
 * 組織の認証ポリシー。
 */
export type OrganizationAuthenticationPolicy = {
    /**
     * `true` なら、この組織を選んで SSO 以外の方法でログインするメンバーに MFA を必須にします。
     * SSO でのログインには適用されません（MFA を求めるかは IdP 側の設定によります）。
     */
    mfa_required: boolean;
};
/**
 * 組織の認証ポリシー更新リクエスト。
 */
export type AdminOrganizationAuthenticationPolicyUpdateRequest = {
    /**
     * `true` なら、この組織を選んで SSO 以外の方法でログインするメンバーに MFA を必須にします。
     * 真偽値だけを受け付けます（`"true"` や `1` は 400 になります）。
     */
    mfa_required: boolean;
};
/**
 * ユーザー ID で対象を指定する MFA リセットリクエスト。
 */
export type AdminUserMfaResetByIdRequest = {
    /**
     * 本人確認の記録を残したサポートチケットの番号。監査ログに記録されます。
     * チケット番号だけを入れ、氏名・電話番号などの個人情報を入れないでください。
     */
    reference: string;
};
/**
 * ユーザーが登録している第 2 要素の件数。
 */
export type AdminUserSecondFactorsResponse = {
    /**
     * 対象ユーザーの識別子（UUID形式）。
     */
    user_id: string;
    /**
     * 登録を完了している第 2 要素（認証アプリの TOTP）の数。0 ならユーザーの MFA リセットで削除するものはありません。
     * 登録を完了していない（未検証の）要素は数えません。
     */
    enrolled_second_factors: number;
};
/**
 * 組織のドメイン認証の集約ステータス。
 * - `verified`: 認証済みドメインが 1 つ以上存在する
 * - `pending`: 申請中ドメインのみ存在する
 * - `none`: 申請されたドメインが存在しない、または外部プロバイダ未連携
 *
 * 外部プロバイダ (WorkOS) API 呼び出しに失敗した場合は `none` を返却します。
 */
export declare const DomainVerificationStatus: {
    readonly VERIFIED: "verified";
    readonly PENDING: "pending";
    readonly NONE: "none";
};
/**
 * 組織のドメイン認証の集約ステータス。
 * - `verified`: 認証済みドメインが 1 つ以上存在する
 * - `pending`: 申請中ドメインのみ存在する
 * - `none`: 申請されたドメインが存在しない、または外部プロバイダ未連携
 *
 * 外部プロバイダ (WorkOS) API 呼び出しに失敗した場合は `none` を返却します。
 */
export type DomainVerificationStatus = typeof DomainVerificationStatus[keyof typeof DomainVerificationStatus];
/**
 * 組織の SSO connection の集約ステータス。
 * - `active`: 有効化された connection が 1 つ以上存在する
 * - `validating`: 検証中の connection のみ存在する
 * - `inactive`: 登録済みだが無効化された connection のみ存在する
 * - `none`: connection が登録されていない、または外部プロバイダ未連携
 *
 * `is_sso_enforced` が SSO 強制 (ON/OFF) を表すのに対し、本フィールドは
 * 設定済み connection の有無を表す独立した派生ステータスです。
 * 外部プロバイダ (WorkOS) API 呼び出しに失敗した場合は `none` を返却します。
 */
export declare const SsoConnectionStatus: {
    readonly ACTIVE: "active";
    readonly VALIDATING: "validating";
    readonly INACTIVE: "inactive";
    readonly NONE: "none";
};
/**
 * 組織の SSO connection の集約ステータス。
 * - `active`: 有効化された connection が 1 つ以上存在する
 * - `validating`: 検証中の connection のみ存在する
 * - `inactive`: 登録済みだが無効化された connection のみ存在する
 * - `none`: connection が登録されていない、または外部プロバイダ未連携
 *
 * `is_sso_enforced` が SSO 強制 (ON/OFF) を表すのに対し、本フィールドは
 * 設定済み connection の有無を表す独立した派生ステータスです。
 * 外部プロバイダ (WorkOS) API 呼び出しに失敗した場合は `none` を返却します。
 */
export type SsoConnectionStatus = typeof SsoConnectionStatus[keyof typeof SsoConnectionStatus];
/**
 * 組織情報更新リクエスト（組織メンバー向け）。
 * 指定されたフィールドのみが更新されます。
 *
 * user-facing 版は `display_name` のみ更新可能です。
 * `name` (slug) / `is_active` / `is_sso_enforced` / `is_audit_forwarding_enabled` は管理者専用エンドポイント
 * (`PATCH /admin/organizations/{organization_id}`) からのみ更新できます。
 */
export type OrganizationUpdateRequest = {
    /**
     * 組織のヘッダー表示用の人間向け名称。
     */
    display_name?: string;
};
/**
 * 組織の保留中の招待一覧レスポンス（ページネーション付き）。
 */
export type OrganizationInvitationListResponse = {
    /**
     * 保留中の招待の配列。`status` は常に `pending` です。
     */
    data: Array<OrganizationInvitation>;
    meta: PaginationMeta;
};
/**
 * ロールから決まる、この組織で自分にできること。各操作のエンドポイントが施行する規則と同じものから作ります。
 * 最後の Owner の保護、自分自身の削除の禁止、ディレクトリ同期で管理されたメンバー、監査ログ転送の有無のように、実行時の状態で決まる制約は含みません。
 * それらによる拒否は、各操作のエンドポイントのエラーレスポンスを参照してください。
 */
export type OrganizationMemberCapabilities = {
    /**
     * 招待で付けられるロール。空なら招待できません。
     */
    invitable_roles: Array<OrganizationRole>;
    /**
     * 組織から削除できる他のメンバーのロール。空なら削除できません。
     */
    removable_roles: Array<OrganizationRole>;
    /**
     * 他のメンバーに付けられるロール（Owner への昇格を含む）。空なら他のメンバーのロールを変更できません。
     */
    assignable_roles: Array<OrganizationRole>;
    /**
     * 自分のロールを変更できる先。降格だけが許され、空なら変更できません。
     */
    self_assignable_roles: Array<OrganizationRole>;
    /**
     * 組織の表示名（`display_name`）を更新できるか。
     */
    can_update_profile: boolean;
    /**
     * Admin Portal の発行と認証ポリシーの取得・更新ができるか。
     */
    can_manage_security: boolean;
};
/**
 * 自分自身の組織メンバー情報の取得エンドポイントが返す組織メンバー情報。
 * 一覧と共通の `OrganizationMember` フィールドに加え、この組織で自分にできること（`capabilities`）を含みます。
 */
export type OrganizationMemberMe = OrganizationMember & {
    capabilities: OrganizationMemberCapabilities;
};
/**
 * 自組織の認証ポリシー更新リクエスト。
 */
export type OrganizationAuthenticationPolicyUpdateRequest = {
    /**
     * `true` なら、この組織を選んで SSO 以外の方法でログインするメンバーに MFA を必須にします。
     * 真偽値だけを受け付けます（`"true"` や `1` は 400 になります）。
     */
    mfa_required: boolean;
};
/**
 * OAuth 2.0 クライアント情報。
 * 認可サーバーに登録されたクライアントアプリケーションを表します。
 */
export type ClientWritable = {
    /**
     * クライアント識別子（一意）。
     */
    client_id: string;
    /**
     * クライアントアプリケーションの表示名。
     */
    client_name: string;
    /**
     * クライアントの説明。
     */
    description: string | null;
    client_type: ClientType;
    /**
     * 許可されたリダイレクト URI のリスト。token exchange だけを使うクライアントでは空です。
     */
    redirect_uris: Array<string>;
    /**
     * RP-initiated logout（OIDC）でログアウト後に戻す先として登録された URI のリスト。
     * 登録が無い場合は空配列を返します。
     */
    post_logout_redirect_uris: Array<string>;
    /**
     * このクライアントに許可されたスコープのリスト。
     */
    allowed_scopes: Array<ScopeValue>;
    /**
     * このクライアントに許可されたグラントタイプのリスト。
     */
    grant_types_supported: Array<GrantType>;
    token_endpoint_auth_method: TokenEndpointAuthMethod;
    /**
     * client assertion の署名アルゴリズム。`private_key_jwt` 以外では `null`。
     */
    token_endpoint_auth_signing_alg: ClientAssertionSigningAlg | null;
    /**
     * 公開鍵を取得する JWK Set の URL。静的登録のクライアントと secret 系のクライアントでは `null`。
     */
    jwks_uri: string | null;
    /**
     * このクライアントのログインに使う IdP 側の application の識別子。既定の application を使う場合は `null`。
     */
    idp_application_id: string | null;
    /**
     * このクライアントのアクセストークンを受け取る資源サーバの URI（RFC 8707）。登録していないクライアントでは `null`。
     */
    resource_indicator: string | null;
    /**
     * このクライアントのアプリでログインを始めるページの URL。登録していないクライアントでは `null`。
     * OpenID Connect の `initiate_login_uri` ではなく、アプリの通常のページを指します。
     */
    login_start_uri: string | null;
    /**
     * クライアントが有効かどうか。無効なクライアントは認可リクエストを受け付けません。発行済みのアクセストークンは introspection で `active: false` になります。
     */
    is_active: boolean;
    /**
     * クライアント登録日時（ISO 8601 形式）。
     */
    created_at: string;
    /**
     * クライアント最終更新日時（ISO 8601 形式）。
     */
    updated_at: string;
};
/**
 * クライアント登録成功レスポンス。
 *
 * **重要**: `client_secret` はこのレスポンスでのみ返却されます。
 * 後から再取得することはできないため、安全な場所に保存してください。
 */
export type AdminClientCreatedResponseWritable = {
    /**
     * 発行されたクライアント識別子。
     */
    client_id: string;
    /**
     * 発行されたクライアントシークレット。`token_endpoint_auth_method` が secret 系のときだけ値が入り、`private_key_jwt` では `null`。
     *
     * **重要**: この値は一度しか表示されません。安全な場所に保存してください。
     */
    client_secret: string | null;
    /**
     * クライアントアプリケーションの表示名。
     */
    client_name: string;
    /**
     * クライアントの説明。
     */
    description: string | null;
    client_type: ClientType;
    /**
     * 許可されたリダイレクト URI のリスト。
     */
    redirect_uris: Array<string>;
    /**
     * RP-initiated logout（OIDC）でログアウト後に戻す先として登録された URI のリスト。
     */
    post_logout_redirect_uris: Array<string>;
    /**
     * このクライアントに許可されたスコープのリスト。
     */
    allowed_scopes: Array<string>;
    /**
     * このクライアントに許可されたグラントタイプのリスト。
     */
    grant_types_supported: Array<string>;
    /**
     * トークンエンドポイントでのクライアント認証方式。
     */
    token_endpoint_auth_method: string;
    /**
     * client assertion の署名アルゴリズム。`private_key_jwt` 以外では `null`。
     */
    token_endpoint_auth_signing_alg: ClientAssertionSigningAlg | null;
    /**
     * 公開鍵を取得する JWK Set の URL。静的登録のクライアントと secret 系のクライアントでは `null`。
     */
    jwks_uri: string | null;
    /**
     * このクライアントのログインに使う IdP 側の application の識別子。登録時は既定の application を使うので常に `null`。
     */
    idp_application_id: string | null;
    /**
     * このクライアントのアクセストークンを受け取る資源サーバの URI（RFC 8707）。登録していないクライアントでは `null`。
     */
    resource_indicator: string | null;
    /**
     * このクライアントのアプリでログインを始めるページの URL。登録していないクライアントでは `null`。
     */
    login_start_uri: string | null;
    /**
     * クライアントが有効かどうか。
     */
    is_active: boolean;
    /**
     * クライアント登録日時（ISO 8601 形式）。
     */
    created_at: string;
    /**
     * クライアント最終更新日時（ISO 8601 形式）。
     */
    updated_at: string;
};
/**
 * クライアント一覧レスポンス（ページネーション付き）。
 */
export type AdminClientListResponseWritable = {
    /**
     * クライアントの配列。
     */
    data: Array<ClientWritable>;
    meta: PaginationMeta;
};
/**
 * OAuth 2.0 Authorization Code フローを示す固定値です。
 */
export type ResponseType = ResponseType2;
export type ClientId2 = ClientIdOrMetadataUrl;
export type RedirectUri2 = RedirectUri;
/**
 * 要求するスコープを空白区切りで指定します。値は `Scope` スキーマのとおりです。
 *
 * 利用者の同意が要るクライアントの `offline_access` は、次のとおり扱います。
 * - `openid` があり、`prompt` に `consent` が無い要求では、`offline_access` を無視します（OpenID Connect Core 1.0 §11）。登録条件とも照合しないので、`offline_access` を登録していなくても `invalid_scope` にはなりません。トークンレスポンスの `scope` に含まれないことで分かります。
 * - `openid` が無い要求では、同意画面で利用者の許可を得ます。許可は、このクライアントがこの resource について持つアクセス全体に及び、後から許可したスコープも含みます。
 */
export type Scope2 = Scope;
/**
 * CSRF 対策用のランダムなトークン。
 */
export type AuthorizeState = string;
export type CodeChallengeMethod = CodeChallengeMethod2;
export type CodeChallenge = PkceVerifierString & unknown;
/**
 * OIDC リプレイ攻撃対策用の値。レスポンスに含めて検証します。
 *
 * 必須です。ただし `resource` を指定し、かつ `scope` に `openid` を含めない場合は省略できます（ID トークンを発行しないため）。
 *
 */
export type Nonce = string;
/**
 * アクセストークンを使う先の資源サーバを示す絶対 URI（RFC 8707 Resource Indicators）。fragment は含められません。
 *
 * 指定した値は発行するアクセストークンの `aud` になります。認可サーバに登録された資源サーバのものだけを受け付け、未登録の値・形式が不正な値・複数指定は `invalid_target` になります。MCP クライアントの受け付けが無効な環境では、指定するだけで `invalid_target` になります。
 *
 * 指定した場合、`scope` に `openid` が無ければ `openid` と `nonce` は必須になりません。
 *
 */
export type Resource = string;
/**
 * 認可対象の組織を指定する組織 ID（認可サーバが発行する UUID）。
 *
 * IdP リダイレクトを伴うフローでは、指定された組織は組織固有の SSO プロバイダ（Okta, Azure AD 等）へのルーティングに使用されます。存在しない、非アクティブ、または IdP 未連携の組織 ID を指定した場合はエラーになります。
 *
 * IdP が組織を返さないログイン（Google / password / magic link 等）では、認証したユーザがこの組織の active メンバーであることをコールバック時に検証します（メンバーシップは認証が完了して初めて判定できるため、`/oauth/authorize` の時点では検証できません）。非メンバーだった場合は認可コードを発行せず、redirect_uri へ `error=access_denied` と `error_reason=organization_membership_denied` を返します。前回のセッションから引き継いだ組織 ID を指定している場合は、それを破棄して `organization_id` 無しで再試行してください。IdP が組織を返すログイン（組織の SSO 接続経由）ではこの検証は行われず、IdP が返した組織が `org_id` クレームの根拠になります。
 *
 * 有効なセッションがあっても、そのセッションがこの組織で認証されたもの（ログイン時に IdP がこの組織を示したもの）でなければ、セッションを再利用せず、この組織を指定して IdP で認証し直させます。組織ごとの認証ポリシー（MFA の必須化など）は IdP 側にあり、別の組織で認証したセッションには適用されていないためです。`prompt=none` の場合は `error=login_required` を返します。
 *
 * 未指定時は認可サーバが下記の順序で組織を解決します:
 * - ログイン時に IdP が組織を示した場合は、その組織にバインドします（新規ログイン）。
 * - 認可サーバ側でユーザが active な組織に対して active なメンバーシップをちょうど 1 つだけ持つ場合、その組織に自動的にバインドして `org_id` クレーム付きの id_token を発行します（silent SSO / 新規ログイン両フロー）。silent SSO では、上記の組織指定時と同じくセッションがその組織で認証されている必要があります。
 * - 2 つ以上持つ場合は、認可サーバの組織選択画面で選ばせます（`prompt=none` では `error=interaction_required`）。
 * - 組織未所属の場合は `org_id` クレーム無しの id_token が発行されます。
 *
 */
export type OrganizationId = string;
/**
 * WorkOS 招待メールに含まれるトークン。指定時は WorkOS AuthKit に招待受諾フローとして
 * パススルーされます。
 *
 * 招待の受諾は IdP 側でしか行えないため、このパラメータを指定したリクエストは、有効な
 * 認証セッションがあってもセッション再利用による即時発行 (silent SSO) や組織選択画面を
 * 経由せず、必ず IdP へリダイレクトします（`organization_id` に IdP 未連携の組織を指定した
 * 場合は、セッションが無い場合と同様に 422 で失敗します）。
 *
 * `prompt=none` を併用した場合は IdP へリダイレクトできないため、認可コードを発行せず
 * エラーをクライアントの `redirect_uri` へ返します。有効なセッションがある場合は
 * `error=interaction_required`（認証は済んでおり、足りないのは招待受諾という対話のため）、
 * セッションが無い場合や、対象組織のメンバーでその組織での再認証（組織の切り替え・SSO）が
 * 必要な場合は従来どおり `error=login_required` です。
 */
export type InvitationToken = string;
export type Prompt2 = Prompt;
/**
 * End-User の最終能動認証からの許容経過秒数です (OIDC Core 1.0 Section 3.1.2.1)。この秒数を
 * 超えている場合、OP はユーザーを再認証させます（ただし、この認可フロー開始後に能動認証した
 * 場合は経過秒数にかかわらず満たすとみなします）。能動認証時刻を確認できないセッション（`max_age`
 * 対応前に作成されたセッションなど）は `max_age` を満たさないものとして扱い、再認証させます。
 * `2147483647` は本 OP が受け付ける秒数の上限です。
 *
 * `0` は `prompt=login` と同等に扱われます。有効なセッションが `max_age` を満たさない
 * （`max_age=0` の場合や、能動認証時刻を確認できない場合を含む）状態で `prompt=none` を指定すると、
 * クライアントの redirect_uri へ `error=login_required` を返します。
 *
 * 正の値を指定した場合、`prompt=login` を伴わない通常の IdP リダイレクトでは upstream IdP (WorkOS) へ
 * 転送されます。転送する値は、指定値・OP が定めるセッションの全体上限・`86399` 秒のうち最も小さい値です。
 * このため upstream は、指定より早く再認証を求めることがあります。`max_age=0` による場合を含め
 * `prompt=login` を伴う経路では転送されません。
 *
 * 発行される ID token には常に `auth_time` が含まれます。組織選択画面を経由する等で追加の
 * 経過時間が生じ得るため、RP 側でも `auth_time` を要求した `max_age` と照合してください
 * (OIDC Core 1.0 Section 3.1.3.7 Step 13)。
 */
export type MaxAge = number;
/**
 * WorkOS AuthKit の Sign-in endpoint から渡される不透明トークン。招待受諾やパスワード
 * リセット等、アプリ外から開始されたフローのコンテキストを保持します。
 *
 * この値が IdP に届くのは、このエンドポイントのレスポンスが IdP へのリダイレクトである
 * 場合のみです（`prompt=none` の場合を除き、有効な認証セッションが無い場合、`prompt=login`
 * を指定した場合、SSO 強制組織への再認証が必要な場合を含みます）。IdP へリダイレクトしない
 * レスポンス（有効なセッションの再利用による認可コードの即時発行、および各種エラーリダイレクト）
 * では使用されません。
 *
 * 組織選択画面へ誘導された場合、context は保留状態に引き継がれません。選択後の認可コード
 * 発行にも、選択後の SSO 再認証による IdP リダイレクトにも渡りません。
 *
 * context の配送を必要とするフローでは `prompt=login` を併用してください。本サーバの
 * Sign-in endpoint が生成する認可リクエストは常に `prompt=login` を付与します。
 */
export type Context = string;
/**
 * WorkOS AuthKit で最初に表示する画面（サインアップ / サインイン）のヒント。指定時は WorkOS
 * AuthKit の `screen_hint` としてそのままパススルーされます。未指定の場合は値を送らず、
 * WorkOS 側の既定に従います（WorkOS SDK v9 の定義では `sign-in`）。
 *
 * この値が IdP に届くのは、このエンドポイントのレスポンスが IdP へのリダイレクトである
 * 場合のみです（`prompt=none` の場合を除き、有効な認証セッションが無い場合、`prompt=login`
 * を指定した場合、SSO 強制組織への再認証が必要な場合を含みます）。IdP へリダイレクトしない
 * レスポンス（有効なセッションの再利用による認可コードの即時発行、および各種エラーリダイレクト）
 * では使用されません。有効なセッションが再利用されて認可コードが即時発行される場合、その
 * ユーザーは既にアカウントを持っているため、`screen_hint=sign-up` を指定しても IdP へは
 * 送らず、そのまま認可コードを発行します。
 *
 * 組織選択画面へ誘導された場合、screen_hint は保留状態に引き継がれません。選択後の認可コード
 * 発行にも、選択後の SSO 再認証による IdP リダイレクトにも渡りません。
 *
 * ヒントを確実に IdP へ届けたい場合は `prompt=login` を併用してください。既存セッションを
 * 無視して必ず IdP へリダイレクトするため、`screen_hint` が脱落しません。ただし届けられるのは
 * ヒントまでで、最終的にどの画面を表示するかは WorkOS AuthKit が決定します。
 */
export type ScreenHint = ScreenHint2;
/**
 * エンドユーザーの優先言語およびスクリプトを表す BCP47 言語タグのスペース区切りリスト
 * (OIDC Core 1.0 Section 3.1.2.1)。優先度の高い順に並べます。
 *
 * OP は先頭から見て、主タグ（`ja-JP` なら `ja`）が `ui_locales_supported` にある最初の言語で
 * 画面を表示します。大文字小文字は区別しません。対応していない言語だけを指定してもエラーには
 * ならず、ブラウザの言語（`Accept-Language`）で表示します。
 *
 * 指定した言語は、このブラウザでの同意画面・組織選択画面など、同じ認可フローの後続の画面にも
 * 使われます。`ui_locales` を指定しない（または対応言語を含まない）認可リクエストを始めると、
 * 前の指定は引き継がれません。
 */
export type AuthorizeUiLocales = string;
/**
 * Request Object (OIDC Core 1.0 Section 6.1)。本 OP は対応していません
 * (discovery の `request_parameter_supported` は `false`)。
 *
 * 指定すると、他の検証をすべて通った要求に対して、クライアントの `redirect_uri` へ
 * `error=request_not_supported` を返します (OIDC Core 1.0 Section 3.1.2.6)。
 * 値は読みません。
 */
export type RequestObject = string;
/**
 * Request Object の参照 URL (OIDC Core 1.0 Section 6.2)。本 OP は対応していません
 * (discovery の `request_uri_parameter_supported` は `false`)。
 *
 * 指定すると、他の検証をすべて通った要求に対して、クライアントの `redirect_uri` へ
 * `error=request_uri_not_supported` を返します (OIDC Core 1.0 Section 6.2)。
 * `request` と同時に指定した場合も `request_uri_not_supported` を返します。URL は取得しません。
 */
export type RequestUri = string;
/**
 * IdP から発行された認可コード。
 * 認証が成功した場合にのみ含まれます。
 */
export type Code = string;
/**
 * `/oauth/authorize` リクエスト時にクライアントが送信した state パラメータを、
 * 認可サーバが IdP へ渡すために JSON エンベロープ
 * `{"value": "<state>", "client_id": <内部クライアントID>}` に包んだもの。
 * IdP はこの文字列をそのまま返し、認可サーバが元の認可リクエストを一意に特定するために使用します。
 */
export type CallbackState = string;
/**
 * IdP での認証・認可が失敗した場合のエラーコード (RFC 6749 Section 4.1.2.1)。
 */
export type Error = IdpAuthorizeErrorCode;
/**
 * IdP から返されたエラーの説明 (RFC 6749 Section 4.1.2.1)。受け付けるがクライアントへは転送せず、
 * redirect_uri の `error_description` には `error` ごとの固定文を載せる。
 */
export type ErrorDescription = string;
/**
 * ログアウト対象のユーザーを特定するための ID トークン。
 *
 * OP (OpenID Provider) は、このトークンを使用してログアウト対象の
 * エンドユーザーのセッションを特定します。トークンは暗号化されていても構いません。
 *
 * OP は必ずしもトークンの署名を検証する必要はありませんが、
 * `aud` クレームに自身が含まれていることを確認します。
 */
export type IdTokenHint = string;
/**
 * ログアウト対象のエンドユーザーに関するヒント。
 *
 * OP がエンドユーザーを特定するために使用できる追加情報です。
 * `id_token_hint` が提供されていない場合に、ユーザーを特定するための
 * 補助的な手段として使用されることがあります。
 */
export type LogoutHint = string;
/**
 * ログアウト完了後にユーザーをリダイレクトする URI。
 *
 * この URI は、事前にクライアント登録時に `post_logout_redirect_uris` として
 * 登録されている必要があります。登録されていない URI が指定された場合、
 * リダイレクトは行われません。
 *
 * `id_token_hint` が省略され、`client_id` が指定されている場合、
 * その `client_id` に登録されている URI と照合されます。
 *
 * `id_token_hint` と `client_id` の両方が省略された場合、
 * リダイレクトは行われず、ログアウト完了画面が表示されます。
 */
export type PostLogoutRedirectUri = string;
/**
 * RP (Relying Party) のクライアント識別子。
 *
 * `id_token_hint` が提供されない場合に、クライアントを特定するために使用されます。
 * `id_token_hint` と共に提供される場合は、ID トークンの発行先（`aud`）と一致しなければならず、
 * 一致しない場合は 400 で拒否されます
 * （[RP-Initiated Logout 1.0 §2](https://openid.net/specs/openid-connect-rpinitiated-1_0.html#RPLogout)）。
 *
 * URL を `client_id` にする Client ID Metadata Document のクライアントは、ログアウト後の戻り先を登録できないため対象外です。
 * URL の `client_id` は 400 で拒否されます。
 */
export type EndSessionClientId = ClientId;
/**
 * RP がセッション状態を維持するために生成する推測困難な任意の文字列（OP はこの値を解釈せずそのまま返却します）。
 *
 * `post_logout_redirect_uri` へのリダイレクト時にクエリパラメータとして
 * そのまま返却されます。CSRF 攻撃を防ぐために使用できます。
 */
export type EndSessionState = string;
/**
 * エンドユーザーの優先言語およびスクリプトを表す BCP47 言語タグのスペース区切りリスト。
 *
 * OP はこの値を使用して、ログアウト確認画面やエラーメッセージの表示言語を
 * 決定することができます。優先度の高い順に並べます。
 */
export type UiLocales = string;
/**
 * 取得するページ番号（1始まり）。
 */
export type Page = number;
/**
 * 1ページあたりの取得件数。
 */
export type PerPage = number;
/**
 * クライアント識別子。
 */
export type ClientIdPath = string;
/**
 * 組織識別子（UUID形式）。
 */
export type OrganizationIdPath = string;
/**
 * ソート基準フィールド。省略時は組織への参加日時 (`joined_at`)。
 */
export type MemberSortBy = OrganizationMemberSortBy;
/**
 * ソート順。省略時は降順 (`desc`)。
 */
export type MemberSortOrder = SortOrder;
/**
 * ロールでメンバーを絞り込みます。カンマ区切りで複数値を指定可能（例: `?role=owner,admin`）。
 * 未指定時は全ロールを返却します。
 */
export type MemberRoleFilter = Array<OrganizationRole>;
/**
 * メンバーのメールドメインが組織の verified ドメインと一致するか (`corporate`)、しないか (`personal`) で絞り込みます。
 * カンマ区切りで複数値を指定可能（例: `?domain_type=corporate,personal`）。未指定時は全件返却します。
 */
export type MemberDomainTypeFilter = Array<OrganizationMemberDomainType>;
/**
 * メンバーの表示名またはメールアドレスに対する部分一致検索文字列。
 * 1〜255 文字。空文字列はバリデーションエラー（400）となります。
 */
export type MemberSearch = string;
/**
 * `true` の場合、レスポンスのトップレベルに `role_counts` と `domain_counts`（フィルタ適用前の総件数集計）を含めて返却します。
 * 集計コストを避けるためデフォルトは `false`。
 */
export type IncludeCounts = boolean;
/**
 * メンバー識別子（UUID形式）。
 */
export type MemberIdPath = string;
/**
 * 招待識別子（UUID形式）。
 */
export type InvitationIdPath = string;
/**
 * ユーザー識別子（UUID形式）。トークンの `sub` と同じ値です。
 */
export type UserIdPath = string;
export type GetServiceInfoData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/';
};
export type GetServiceInfoErrors = {
    /**
     * エラーが発生した場合の Problem Details (RFC 9457) レスポンス。
     */
    404: ProblemDetails;
};
export type GetServiceInfoError = GetServiceInfoErrors[keyof GetServiceInfoErrors];
export type GetServiceInfoResponses = {
    /**
     * サービス情報の応答。
     */
    200: ServiceInfoResponse;
};
export type GetServiceInfoResponse = GetServiceInfoResponses[keyof GetServiceInfoResponses];
export type GetOpenIdConfigurationData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/.well-known/openid-configuration';
};
export type GetOpenIdConfigurationErrors = {
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
    /**
     * 依存先の一時障害。`Retry-After` の秒数をおいて再送してください。
     * メンテナンスモード中の 503 はこの形に従わず、拡張メンバーを持たない `type: about:blank` の Problem Details になります。
     */
    503: ServiceUnavailableProblemDetails;
};
export type GetOpenIdConfigurationError = GetOpenIdConfigurationErrors[keyof GetOpenIdConfigurationErrors];
export type GetOpenIdConfigurationResponses = {
    /**
     * OpenID Connect プロバイダーメタデータ。
     */
    200: OpenIdProviderMetadataResponse;
};
export type GetOpenIdConfigurationResponse = GetOpenIdConfigurationResponses[keyof GetOpenIdConfigurationResponses];
export type GetOAuthAuthorizationServerMetadataData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/.well-known/oauth-authorization-server';
};
export type GetOAuthAuthorizationServerMetadataErrors = {
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
    /**
     * 依存先の一時障害。`Retry-After` の秒数をおいて再送してください。
     * メンテナンスモード中の 503 はこの形に従わず、拡張メンバーを持たない `type: about:blank` の Problem Details になります。
     */
    503: ServiceUnavailableProblemDetails;
};
export type GetOAuthAuthorizationServerMetadataError = GetOAuthAuthorizationServerMetadataErrors[keyof GetOAuthAuthorizationServerMetadataErrors];
export type GetOAuthAuthorizationServerMetadataResponses = {
    /**
     * 認可サーバメタデータ。
     */
    200: OpenIdProviderMetadataResponse;
};
export type GetOAuthAuthorizationServerMetadataResponse = GetOAuthAuthorizationServerMetadataResponses[keyof GetOAuthAuthorizationServerMetadataResponses];
export type GetHealthStatusData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/health';
};
export type GetHealthStatusErrors = {
    /**
     * エラーが発生した場合の Problem Details (RFC 9457) レスポンス。
     */
    503: ProblemDetails;
};
export type GetHealthStatusError = GetHealthStatusErrors[keyof GetHealthStatusErrors];
export type GetHealthStatusResponses = {
    /**
     * ヘルスチェックが成功した場合の応答。
     */
    200: HealthStatus;
};
export type GetHealthStatusResponse = GetHealthStatusResponses[keyof GetHealthStatusResponses];
export type GetJwksData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/jwks';
};
export type GetJwksErrors = {
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
    /**
     * 依存先の一時障害。`Retry-After` の秒数をおいて再送してください。
     * メンテナンスモード中の 503 はこの形に従わず、拡張メンバーを持たない `type: about:blank` の Problem Details になります。
     */
    503: ServiceUnavailableProblemDetails;
};
export type GetJwksError = GetJwksErrors[keyof GetJwksErrors];
export type GetJwksResponses = {
    /**
     * JSON Web Key Set の取得に成功した場合のレスポンス。
     */
    200: JwksResponse;
};
export type GetJwksResponse = GetJwksResponses[keyof GetJwksResponses];
export type InitiateAuthorizationData = {
    body?: never;
    path?: never;
    query: {
        /**
         * OAuth 2.0 Authorization Code フローを示す固定値です。
         */
        response_type: ResponseType2;
        client_id: ClientIdOrMetadataUrl;
        redirect_uri: RedirectUri;
        /**
         * 要求するスコープを空白区切りで指定します。値は `Scope` スキーマのとおりです。
         *
         * 利用者の同意が要るクライアントの `offline_access` は、次のとおり扱います。
         * - `openid` があり、`prompt` に `consent` が無い要求では、`offline_access` を無視します（OpenID Connect Core 1.0 §11）。登録条件とも照合しないので、`offline_access` を登録していなくても `invalid_scope` にはなりません。トークンレスポンスの `scope` に含まれないことで分かります。
         * - `openid` が無い要求では、同意画面で利用者の許可を得ます。許可は、このクライアントがこの resource について持つアクセス全体に及び、後から許可したスコープも含みます。
         */
        scope: Scope;
        /**
         * CSRF 対策用のランダムなトークン。
         */
        state: string;
        code_challenge_method: CodeChallengeMethod2;
        code_challenge: PkceVerifierString & unknown;
        /**
         * OIDC リプレイ攻撃対策用の値。レスポンスに含めて検証します。
         *
         * 必須です。ただし `resource` を指定し、かつ `scope` に `openid` を含めない場合は省略できます（ID トークンを発行しないため）。
         *
         */
        nonce?: string;
        /**
         * アクセストークンを使う先の資源サーバを示す絶対 URI（RFC 8707 Resource Indicators）。fragment は含められません。
         *
         * 指定した値は発行するアクセストークンの `aud` になります。認可サーバに登録された資源サーバのものだけを受け付け、未登録の値・形式が不正な値・複数指定は `invalid_target` になります。MCP クライアントの受け付けが無効な環境では、指定するだけで `invalid_target` になります。
         *
         * 指定した場合、`scope` に `openid` が無ければ `openid` と `nonce` は必須になりません。
         *
         */
        resource?: string;
        /**
         * 認可対象の組織を指定する組織 ID（認可サーバが発行する UUID）。
         *
         * IdP リダイレクトを伴うフローでは、指定された組織は組織固有の SSO プロバイダ（Okta, Azure AD 等）へのルーティングに使用されます。存在しない、非アクティブ、または IdP 未連携の組織 ID を指定した場合はエラーになります。
         *
         * IdP が組織を返さないログイン（Google / password / magic link 等）では、認証したユーザがこの組織の active メンバーであることをコールバック時に検証します（メンバーシップは認証が完了して初めて判定できるため、`/oauth/authorize` の時点では検証できません）。非メンバーだった場合は認可コードを発行せず、redirect_uri へ `error=access_denied` と `error_reason=organization_membership_denied` を返します。前回のセッションから引き継いだ組織 ID を指定している場合は、それを破棄して `organization_id` 無しで再試行してください。IdP が組織を返すログイン（組織の SSO 接続経由）ではこの検証は行われず、IdP が返した組織が `org_id` クレームの根拠になります。
         *
         * 有効なセッションがあっても、そのセッションがこの組織で認証されたもの（ログイン時に IdP がこの組織を示したもの）でなければ、セッションを再利用せず、この組織を指定して IdP で認証し直させます。組織ごとの認証ポリシー（MFA の必須化など）は IdP 側にあり、別の組織で認証したセッションには適用されていないためです。`prompt=none` の場合は `error=login_required` を返します。
         *
         * 未指定時は認可サーバが下記の順序で組織を解決します:
         * - ログイン時に IdP が組織を示した場合は、その組織にバインドします（新規ログイン）。
         * - 認可サーバ側でユーザが active な組織に対して active なメンバーシップをちょうど 1 つだけ持つ場合、その組織に自動的にバインドして `org_id` クレーム付きの id_token を発行します（silent SSO / 新規ログイン両フロー）。silent SSO では、上記の組織指定時と同じくセッションがその組織で認証されている必要があります。
         * - 2 つ以上持つ場合は、認可サーバの組織選択画面で選ばせます（`prompt=none` では `error=interaction_required`）。
         * - 組織未所属の場合は `org_id` クレーム無しの id_token が発行されます。
         *
         */
        organization_id?: string;
        /**
         * WorkOS 招待メールに含まれるトークン。指定時は WorkOS AuthKit に招待受諾フローとして
         * パススルーされます。
         *
         * 招待の受諾は IdP 側でしか行えないため、このパラメータを指定したリクエストは、有効な
         * 認証セッションがあってもセッション再利用による即時発行 (silent SSO) や組織選択画面を
         * 経由せず、必ず IdP へリダイレクトします（`organization_id` に IdP 未連携の組織を指定した
         * 場合は、セッションが無い場合と同様に 422 で失敗します）。
         *
         * `prompt=none` を併用した場合は IdP へリダイレクトできないため、認可コードを発行せず
         * エラーをクライアントの `redirect_uri` へ返します。有効なセッションがある場合は
         * `error=interaction_required`（認証は済んでおり、足りないのは招待受諾という対話のため）、
         * セッションが無い場合や、対象組織のメンバーでその組織での再認証（組織の切り替え・SSO）が
         * 必要な場合は従来どおり `error=login_required` です。
         */
        invitation_token?: string;
        prompt?: Prompt;
        /**
         * End-User の最終能動認証からの許容経過秒数です (OIDC Core 1.0 Section 3.1.2.1)。この秒数を
         * 超えている場合、OP はユーザーを再認証させます（ただし、この認可フロー開始後に能動認証した
         * 場合は経過秒数にかかわらず満たすとみなします）。能動認証時刻を確認できないセッション（`max_age`
         * 対応前に作成されたセッションなど）は `max_age` を満たさないものとして扱い、再認証させます。
         * `2147483647` は本 OP が受け付ける秒数の上限です。
         *
         * `0` は `prompt=login` と同等に扱われます。有効なセッションが `max_age` を満たさない
         * （`max_age=0` の場合や、能動認証時刻を確認できない場合を含む）状態で `prompt=none` を指定すると、
         * クライアントの redirect_uri へ `error=login_required` を返します。
         *
         * 正の値を指定した場合、`prompt=login` を伴わない通常の IdP リダイレクトでは upstream IdP (WorkOS) へ
         * 転送されます。転送する値は、指定値・OP が定めるセッションの全体上限・`86399` 秒のうち最も小さい値です。
         * このため upstream は、指定より早く再認証を求めることがあります。`max_age=0` による場合を含め
         * `prompt=login` を伴う経路では転送されません。
         *
         * 発行される ID token には常に `auth_time` が含まれます。組織選択画面を経由する等で追加の
         * 経過時間が生じ得るため、RP 側でも `auth_time` を要求した `max_age` と照合してください
         * (OIDC Core 1.0 Section 3.1.3.7 Step 13)。
         */
        max_age?: number;
        /**
         * WorkOS AuthKit の Sign-in endpoint から渡される不透明トークン。招待受諾やパスワード
         * リセット等、アプリ外から開始されたフローのコンテキストを保持します。
         *
         * この値が IdP に届くのは、このエンドポイントのレスポンスが IdP へのリダイレクトである
         * 場合のみです（`prompt=none` の場合を除き、有効な認証セッションが無い場合、`prompt=login`
         * を指定した場合、SSO 強制組織への再認証が必要な場合を含みます）。IdP へリダイレクトしない
         * レスポンス（有効なセッションの再利用による認可コードの即時発行、および各種エラーリダイレクト）
         * では使用されません。
         *
         * 組織選択画面へ誘導された場合、context は保留状態に引き継がれません。選択後の認可コード
         * 発行にも、選択後の SSO 再認証による IdP リダイレクトにも渡りません。
         *
         * context の配送を必要とするフローでは `prompt=login` を併用してください。本サーバの
         * Sign-in endpoint が生成する認可リクエストは常に `prompt=login` を付与します。
         */
        context?: string;
        /**
         * WorkOS AuthKit で最初に表示する画面（サインアップ / サインイン）のヒント。指定時は WorkOS
         * AuthKit の `screen_hint` としてそのままパススルーされます。未指定の場合は値を送らず、
         * WorkOS 側の既定に従います（WorkOS SDK v9 の定義では `sign-in`）。
         *
         * この値が IdP に届くのは、このエンドポイントのレスポンスが IdP へのリダイレクトである
         * 場合のみです（`prompt=none` の場合を除き、有効な認証セッションが無い場合、`prompt=login`
         * を指定した場合、SSO 強制組織への再認証が必要な場合を含みます）。IdP へリダイレクトしない
         * レスポンス（有効なセッションの再利用による認可コードの即時発行、および各種エラーリダイレクト）
         * では使用されません。有効なセッションが再利用されて認可コードが即時発行される場合、その
         * ユーザーは既にアカウントを持っているため、`screen_hint=sign-up` を指定しても IdP へは
         * 送らず、そのまま認可コードを発行します。
         *
         * 組織選択画面へ誘導された場合、screen_hint は保留状態に引き継がれません。選択後の認可コード
         * 発行にも、選択後の SSO 再認証による IdP リダイレクトにも渡りません。
         *
         * ヒントを確実に IdP へ届けたい場合は `prompt=login` を併用してください。既存セッションを
         * 無視して必ず IdP へリダイレクトするため、`screen_hint` が脱落しません。ただし届けられるのは
         * ヒントまでで、最終的にどの画面を表示するかは WorkOS AuthKit が決定します。
         */
        screen_hint?: ScreenHint2;
        /**
         * エンドユーザーの優先言語およびスクリプトを表す BCP47 言語タグのスペース区切りリスト
         * (OIDC Core 1.0 Section 3.1.2.1)。優先度の高い順に並べます。
         *
         * OP は先頭から見て、主タグ（`ja-JP` なら `ja`）が `ui_locales_supported` にある最初の言語で
         * 画面を表示します。大文字小文字は区別しません。対応していない言語だけを指定してもエラーには
         * ならず、ブラウザの言語（`Accept-Language`）で表示します。
         *
         * 指定した言語は、このブラウザでの同意画面・組織選択画面など、同じ認可フローの後続の画面にも
         * 使われます。`ui_locales` を指定しない（または対応言語を含まない）認可リクエストを始めると、
         * 前の指定は引き継がれません。
         */
        ui_locales?: string;
        /**
         * Request Object (OIDC Core 1.0 Section 6.1)。本 OP は対応していません
         * (discovery の `request_parameter_supported` は `false`)。
         *
         * 指定すると、他の検証をすべて通った要求に対して、クライアントの `redirect_uri` へ
         * `error=request_not_supported` を返します (OIDC Core 1.0 Section 3.1.2.6)。
         * 値は読みません。
         */
        request?: string;
        /**
         * Request Object の参照 URL (OIDC Core 1.0 Section 6.2)。本 OP は対応していません
         * (discovery の `request_uri_parameter_supported` は `false`)。
         *
         * 指定すると、他の検証をすべて通った要求に対して、クライアントの `redirect_uri` へ
         * `error=request_uri_not_supported` を返します (OIDC Core 1.0 Section 6.2)。
         * `request` と同時に指定した場合も `request_uri_not_supported` を返します。URL は取得しません。
         */
        request_uri?: string;
    };
    url: '/oauth/authorize';
};
export type InitiateAuthorizationErrors = {
    /**
     * クライアントの redirect_uri にエラーを返せない場合（パラメータ検証エラーなど）のエラー応答。
     * `Accept` に応じて HTML のエラーページか Problem Details (RFC 9457) を返します。
     *
     * 次のいずれかに当たると `application/problem+json`、それ以外は `text/html` を返します。
     * - `Accept` の最優先が JSON 系の media type
     * - `Accept` が無い、または `**` だけ
     * - `Accept` のどこかに `application/json` か `application/problem+json` を含む
     *
     * 例えば `text/html, application/json` は Problem Details、`text/html, **` は HTML です。
     *
     * パラメータの検証エラーは `type` が `https://auth.studio.design/problems/validation-error` で、
     * `errors` と `invalid_params` を返します。それ以外はエラーごとの `type` と、エラーに応じた
     * 拡張メンバー（`callback_error`、`error_reason`、`client_id_host`）を返します。
     *
     * 問い合わせには `trace_id`（32 桁の小文字 16 進数）を使ってください。HTML のエラーページにも常に表示します。
     * `correlation_id` は、クライアントが `X-Client-Request-ID` ヘッダーを送ったときだけ値が入ります。
     */
    400: LocalErrorProblemDetails;
    /**
     * 認可リクエストを処理できない場合のエラーレスポンス。
     */
    422: OauthAuthorizeProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
    /**
     * 依存先の一時障害。`Retry-After` の秒数をおいて再送してください。
     * メンテナンスモード中の 503 はこの形に従わず、拡張メンバーを持たない `type: about:blank` の Problem Details になります。
     */
    503: ServiceUnavailableProblemDetails;
};
export type InitiateAuthorizationError = InitiateAuthorizationErrors[keyof InitiateAuthorizationErrors];
export type HandleIdpCallbackData = {
    body?: never;
    path?: never;
    query?: {
        /**
         * IdP から発行された認可コード。
         * 認証が成功した場合にのみ含まれます。
         */
        code?: string;
        /**
         * `/oauth/authorize` リクエスト時にクライアントが送信した state パラメータを、
         * 認可サーバが IdP へ渡すために JSON エンベロープ
         * `{"value": "<state>", "client_id": <内部クライアントID>}` に包んだもの。
         * IdP はこの文字列をそのまま返し、認可サーバが元の認可リクエストを一意に特定するために使用します。
         */
        state?: string;
        /**
         * IdP での認証・認可が失敗した場合のエラーコード (RFC 6749 Section 4.1.2.1)。
         */
        error?: IdpAuthorizeErrorCode;
        /**
         * IdP から返されたエラーの説明 (RFC 6749 Section 4.1.2.1)。受け付けるがクライアントへは転送せず、
         * redirect_uri の `error_description` には `error` ごとの固定文を載せる。
         */
        error_description?: string;
    };
    url: '/oauth/callback';
};
export type HandleIdpCallbackErrors = {
    /**
     * クライアントの redirect_uri にエラーを返せない場合（パラメータ検証エラーなど）のエラー応答。
     * `Accept` に応じて HTML のエラーページか Problem Details (RFC 9457) を返します。
     *
     * 次のいずれかに当たると `application/problem+json`、それ以外は `text/html` を返します。
     * - `Accept` の最優先が JSON 系の media type
     * - `Accept` が無い、または `**` だけ
     * - `Accept` のどこかに `application/json` か `application/problem+json` を含む
     *
     * 例えば `text/html, application/json` は Problem Details、`text/html, **` は HTML です。
     *
     * パラメータの検証エラーは `type` が `https://auth.studio.design/problems/validation-error` で、
     * `errors` と `invalid_params` を返します。それ以外はエラーごとの `type` と、エラーに応じた
     * 拡張メンバー（`callback_error`、`error_reason`、`client_id_host`）を返します。
     *
     * 問い合わせには `trace_id`（32 桁の小文字 16 進数）を使ってください。HTML のエラーページにも常に表示します。
     * `correlation_id` は、クライアントが `X-Client-Request-ID` ヘッダーを送ったときだけ値が入ります。
     */
    400: LocalErrorProblemDetails;
    /**
     * ログインを拒否したときのエラー応答（アカウントの無効化、同じメールアドレスの別アカウント）。
     * `Accept` に応じて HTML のエラーページか Problem Details (RFC 9457) を返します。
     *
     * 次のいずれかに当たると `application/problem+json`、それ以外は `text/html` を返します。
     * - `Accept` の最優先が JSON 系の media type
     * - `Accept` が無い、または `**` だけ
     * - `Accept` のどこかに `application/json` か `application/problem+json` を含む
     *
     * 例えば `text/html, application/json` は Problem Details、`text/html, **` は HTML です。
     *
     * 問い合わせには `trace_id`（32 桁の小文字 16 進数）を使ってください。HTML のエラーページにも常に表示します。
     * `correlation_id` は、クライアントが `X-Client-Request-ID` ヘッダーを送ったときだけ値が入ります。
     */
    403: CallbackProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
    /**
     * 依存先の一時障害。`Retry-After` の秒数をおいて再送してください。
     * メンテナンスモード中の 503 はこの形に従わず、拡張メンバーを持たない `type: about:blank` の Problem Details になります。
     */
    503: ServiceUnavailableProblemDetails;
};
export type HandleIdpCallbackError = HandleIdpCallbackErrors[keyof HandleIdpCallbackErrors];
export type IssueTokensData = {
    body: TokenRequest;
    path?: never;
    query?: never;
    url: '/oauth/token';
};
export type IssueTokensErrors = {
    /**
     * トークンリクエストが無効な場合のエラーレスポンス (RFC 6749 Section 5.2)。
     *
     * **返却されるエラーコード**:
     * - `invalid_request`: リクエストパラメータの不備。必須パラメータの欠落、型・形式違反、
     * 認証方式の併用、`client_id` の欠落・形式不正（`client_assertion` で認証する場合を除く）など、
     * 処理前の入力検証で棄却された要求を含みます
     * - `invalid_grant`: 認可コード/リフレッシュトークンの問題。コードやトークンが紐づく組織が無効な場合や、その組織にユーザーの所属が無い場合を含みます
     * - `unauthorized_client`: グラントタイプの権限不足
     * - `unsupported_grant_type`: 未サポートのグラントタイプ。他の入力検証を通過した場合だけで、
     * 他の検証にも違反していれば、その違反のエラー（`invalid_request`、資格情報の欠落なら 401 の `invalid_client`）になります
     * - `invalid_scope`: スコープの問題。Token Exchange 以外のグラントでは、入力検証で `scope` だけが不正だった要求を含みます
     *
     * `invalid_request` の `error_description` には、不正だったパラメータ名が含まれることがあります。
     * クライアント認証情報が無い場合の `invalid_client` は 401 で返却されます。
     * Token Exchange グラントの入力検証の失敗は、資格情報の欠落や `scope` の不正、`client_assertion` からクライアントを特定できない場合も含めて `invalid_request` です (RFC 8693 Section 2.2.2)。
     */
    400: TokenErrorResponse;
    /**
     * クライアント認証に失敗した場合のエラーレスポンス (RFC 6749 Section 5.2)。
     *
     * **返却されるエラーコード**:
     * - `invalid_client`: クライアント認証失敗。資格情報が誤っている場合に加え、`client_secret` も
     * `client_assertion` も無い場合（secret が空の Basic を含む。public client として受け付ける設定の
     * `client_id` だけの要求と、400 の `invalid_request` になる Token Exchange を除く）と、
     * Basic 認証の `client_id` が形式に合わない場合、`client_assertion` からクライアントを特定できない場合
     * （`client_id` が無く `sub` を読めない・`sub` が形式に合わない、送った `client_id` が形式に合わない・登録値と違う）を含みます
     *
     * `WWW-Authenticate: Basic realm="oauth"` が常に含まれます（RFC 9110 §15.5.2。本文や `private_key_jwt` で認証した場合と資格情報が無い場合も、ヘッダーで送れる唯一の方式として Basic を提示します）。
     */
    401: TokenErrorResponse;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
    /**
     * 依存先の一時障害。`Retry-After` の秒数をおいて再送してください。
     * メンテナンスモード中の 503 はこの形に従わず、拡張メンバーを持たない `type: about:blank` の Problem Details になります。
     */
    503: ServiceUnavailableProblemDetails;
};
export type IssueTokensError = IssueTokensErrors[keyof IssueTokensErrors];
export type IssueTokensResponses = {
    /**
     * トークンの発行に成功した場合のレスポンス。
     */
    200: TokenResponse;
};
export type IssueTokensResponse = IssueTokensResponses[keyof IssueTokensResponses];
export type GetUserinfoData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/oauth/userinfo';
};
export type GetUserinfoErrors = {
    /**
     * アクセストークンが無効または期限切れの場合のエラーレスポンス (RFC 6750)。
     * ユーザーや発行先クライアントが無効な場合、`org_id` の組織からユーザーが外された場合、その組織が無効な場合も含みます。
     */
    401: {
        /**
         * エラーコード。
         */
        error: 'invalid_token';
        /**
         * エラーの詳細な説明。
         */
        error_description: string;
    };
    /**
     * アクセストークンに必要なスコープが含まれていない場合のエラーレスポンス (RFC 6750)。
     */
    403: {
        /**
         * エラーコード。
         */
        error: 'insufficient_scope';
        /**
         * エラーの詳細な説明。
         */
        error_description: string;
    };
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
    /**
     * 依存先の一時障害。`Retry-After` の秒数をおいて再送してください。
     * メンテナンスモード中の 503 はこの形に従わず、拡張メンバーを持たない `type: about:blank` の Problem Details になります。
     */
    503: ServiceUnavailableProblemDetails;
};
export type GetUserinfoError = GetUserinfoErrors[keyof GetUserinfoErrors];
export type GetUserinfoResponses = {
    /**
     * ユーザー情報の取得に成功した場合のレスポンス。
     */
    200: UserinfoResponse;
};
export type GetUserinfoResponse = GetUserinfoResponses[keyof GetUserinfoResponses];
export type PostUserinfoData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/oauth/userinfo';
};
export type PostUserinfoErrors = {
    /**
     * アクセストークンが無効または期限切れの場合のエラーレスポンス (RFC 6750)。
     * ユーザーや発行先クライアントが無効な場合、`org_id` の組織からユーザーが外された場合、その組織が無効な場合も含みます。
     */
    401: {
        /**
         * エラーコード。
         */
        error: 'invalid_token';
        /**
         * エラーの詳細な説明。
         */
        error_description: string;
    };
    /**
     * アクセストークンに必要なスコープが含まれていない場合のエラーレスポンス (RFC 6750)。
     */
    403: {
        /**
         * エラーコード。
         */
        error: 'insufficient_scope';
        /**
         * エラーの詳細な説明。
         */
        error_description: string;
    };
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
    /**
     * 依存先の一時障害。`Retry-After` の秒数をおいて再送してください。
     * メンテナンスモード中の 503 はこの形に従わず、拡張メンバーを持たない `type: about:blank` の Problem Details になります。
     */
    503: ServiceUnavailableProblemDetails;
};
export type PostUserinfoError = PostUserinfoErrors[keyof PostUserinfoErrors];
export type PostUserinfoResponses = {
    /**
     * ユーザー情報の取得に成功した場合のレスポンス。
     */
    200: UserinfoResponse;
};
export type PostUserinfoResponse = PostUserinfoResponses[keyof PostUserinfoResponses];
export type RevokeTokenData = {
    body: RevokeRequest;
    path?: never;
    query?: never;
    url: '/oauth/revoke';
};
export type RevokeTokenErrors = {
    /**
     * トークン無効化リクエストのパラメータが不正な場合のエラーレスポンス (RFC 7009 Section 2.2.1 / RFC 6749 Section 5.2)。
     *
     * **返却されるエラーコード**:
     * - `invalid_request`: `token` の欠落・空文字・空白のみ、
     * `client_id` の形式不正（`client_assertion` で認証する場合を除く）、`client_assertion_type` の欠落・不正、本文の `client_secret`、
     * 認証方式の併用（Basic 認証と `client_assertion`）など
     *
     * `error_description` には、不正だったパラメータ名が含まれることがあります。
     * クライアント認証情報が無い場合の `invalid_client` は 401 で返却されます。
     */
    400: RevokeErrorResponse;
    /**
     * クライアント認証に失敗した場合のエラーレスポンス (RFC 7009 Section 2.1)。
     *
     * **返却されるエラーコード**:
     * - `invalid_client`: クライアント認証失敗（認証情報なし、secret が空の Basic 認証、Basic 認証の client_id の形式不正を含む）。
     * `client_assertion` からクライアントを特定できない場合（`client_id` が無く `sub` を読めない・`sub` が形式に合わない、
     * 送った `client_id` が形式に合わない・登録値と違う）も含みます
     *
     * `WWW-Authenticate: Basic realm="oauth"` が常に含まれます（RFC 7235 §3.1。`private_key_jwt` で失敗した場合も、ヘッダーで送れる唯一の方式として Basic を提示します）。
     */
    401: RevokeErrorResponse;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
    /**
     * 依存先の一時障害。`Retry-After` の秒数をおいて再送してください。
     * メンテナンスモード中の 503 はこの形に従わず、拡張メンバーを持たない `type: about:blank` の Problem Details になります。
     */
    503: ServiceUnavailableProblemDetails;
};
export type RevokeTokenError = RevokeTokenErrors[keyof RevokeTokenErrors];
export type RevokeTokenResponses = {
    /**
     * トークンの無効化に成功した場合のレスポンス。
     *
     * RFC 7009 Section 2.2 に従い、無効なトークン（既に失効済み、存在しない等）を
     * 無効化しようとした場合も HTTP 200 が返されます。これは、クライアントに
     * トークンの存在有無を漏洩させないためのセキュリティ上の設計です。
     */
    200: unknown;
};
export type IntrospectTokenData = {
    body: IntrospectRequest;
    path?: never;
    query?: never;
    url: '/oauth/introspect';
};
export type IntrospectTokenErrors = {
    /**
     * トークンイントロスペクションリクエストのパラメータが不正な場合のエラーレスポンス。
     * 401 と同じ RFC 6749 Section 5.2 形式で返却します。
     *
     * **返却されるエラーコード**:
     * - `invalid_request`: `token` の欠落・空文字・空白のみ、
     * `client_id` の形式不正（`client_assertion` で認証する場合を除く）、`client_assertion_type` の欠落・不正、本文の `client_secret`、
     * 認証方式の併用（Basic 認証と `client_assertion`）など
     *
     * `error_description` には、不正だったパラメータ名が含まれることがあります。
     * クライアント認証情報が無い場合の `invalid_client` は 401 で返却されます。
     */
    400: IntrospectErrorResponse;
    /**
     * クライアント認証に失敗した場合のエラーレスポンス (RFC 7662 Section 2.1)。
     *
     * **返却されるエラーコード**:
     * - `invalid_client`: クライアント認証失敗（認証情報なし、secret が空の Basic 認証、Basic 認証の client_id の形式不正を含む）。
     * `client_assertion` からクライアントを特定できない場合（`client_id` が無く `sub` を読めない・`sub` が形式に合わない、
     * 送った `client_id` が形式に合わない・登録値と違う）も含みます
     *
     * `WWW-Authenticate: Basic realm="oauth"` が常に含まれます（RFC 7235 §3.1。`private_key_jwt` で失敗した場合も、ヘッダーで送れる唯一の方式として Basic を提示します）。
     *
     * **注意**: トークンイントロスペクションエンドポイントは、トークンスキャン攻撃を防ぐため、
     * 認証なしでのアクセスを許可しません。リソースサーバーは必ず認証情報を提供する必要があります。
     */
    401: IntrospectErrorResponse;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
    /**
     * 依存先の一時障害。`Retry-After` の秒数をおいて再送してください。
     * メンテナンスモード中の 503 はこの形に従わず、拡張メンバーを持たない `type: about:blank` の Problem Details になります。
     */
    503: ServiceUnavailableProblemDetails;
};
export type IntrospectTokenError = IntrospectTokenErrors[keyof IntrospectTokenErrors];
export type IntrospectTokenResponses = {
    /**
     * トークンイントロスペクションの結果。
     *
     * RFC 7662 Section 2.2 に従い、トークンが無効（期限切れ、署名不正、ユーザー無効化済み、発行先クライアントが削除済み・無効、存在しない等）な場合でも
     * HTTP 200 が返され、`active: false` がレスポンスに含まれます。
     * これは、トークンの存在有無を漏洩させないためのセキュリティ上の設計です。
     */
    200: IntrospectResponse;
};
export type IntrospectTokenResponse = IntrospectTokenResponses[keyof IntrospectTokenResponses];
export type EndSessionData = {
    body?: never;
    path?: never;
    query?: {
        /**
         * ログアウト対象のユーザーを特定するための ID トークン。
         *
         * OP (OpenID Provider) は、このトークンを使用してログアウト対象の
         * エンドユーザーのセッションを特定します。トークンは暗号化されていても構いません。
         *
         * OP は必ずしもトークンの署名を検証する必要はありませんが、
         * `aud` クレームに自身が含まれていることを確認します。
         */
        id_token_hint?: string;
        /**
         * ログアウト対象のエンドユーザーに関するヒント。
         *
         * OP がエンドユーザーを特定するために使用できる追加情報です。
         * `id_token_hint` が提供されていない場合に、ユーザーを特定するための
         * 補助的な手段として使用されることがあります。
         */
        logout_hint?: string;
        /**
         * ログアウト完了後にユーザーをリダイレクトする URI。
         *
         * この URI は、事前にクライアント登録時に `post_logout_redirect_uris` として
         * 登録されている必要があります。登録されていない URI が指定された場合、
         * リダイレクトは行われません。
         *
         * `id_token_hint` が省略され、`client_id` が指定されている場合、
         * その `client_id` に登録されている URI と照合されます。
         *
         * `id_token_hint` と `client_id` の両方が省略された場合、
         * リダイレクトは行われず、ログアウト完了画面が表示されます。
         */
        post_logout_redirect_uri?: string;
        /**
         * RP (Relying Party) のクライアント識別子。
         *
         * `id_token_hint` が提供されない場合に、クライアントを特定するために使用されます。
         * `id_token_hint` と共に提供される場合は、ID トークンの発行先（`aud`）と一致しなければならず、
         * 一致しない場合は 400 で拒否されます
         * （[RP-Initiated Logout 1.0 §2](https://openid.net/specs/openid-connect-rpinitiated-1_0.html#RPLogout)）。
         *
         * URL を `client_id` にする Client ID Metadata Document のクライアントは、ログアウト後の戻り先を登録できないため対象外です。
         * URL の `client_id` は 400 で拒否されます。
         */
        client_id?: ClientId;
        /**
         * RP がセッション状態を維持するために生成する推測困難な任意の文字列（OP はこの値を解釈せずそのまま返却します）。
         *
         * `post_logout_redirect_uri` へのリダイレクト時にクエリパラメータとして
         * そのまま返却されます。CSRF 攻撃を防ぐために使用できます。
         */
        state?: string;
        /**
         * エンドユーザーの優先言語およびスクリプトを表す BCP47 言語タグのスペース区切りリスト。
         *
         * OP はこの値を使用して、ログアウト確認画面やエラーメッセージの表示言語を
         * 決定することができます。優先度の高い順に並べます。
         */
        ui_locales?: string;
    };
    url: '/oauth/logout';
};
export type EndSessionErrors = {
    /**
     * クライアントの redirect_uri にエラーを返せない場合（パラメータ検証エラーなど）のエラー応答。
     * `Accept` に応じて HTML のエラーページか Problem Details (RFC 9457) を返します。
     *
     * 次のいずれかに当たると `application/problem+json`、それ以外は `text/html` を返します。
     * - `Accept` の最優先が JSON 系の media type
     * - `Accept` が無い、または `**` だけ
     * - `Accept` のどこかに `application/json` か `application/problem+json` を含む
     *
     * 例えば `text/html, application/json` は Problem Details、`text/html, **` は HTML です。
     *
     * パラメータの検証エラーは `type` が `https://auth.studio.design/problems/validation-error` で、
     * `errors` と `invalid_params` を返します。それ以外はエラーごとの `type` と、エラーに応じた
     * 拡張メンバー（`callback_error`、`error_reason`、`client_id_host`）を返します。
     *
     * 問い合わせには `trace_id`（32 桁の小文字 16 進数）を使ってください。HTML のエラーページにも常に表示します。
     * `correlation_id` は、クライアントが `X-Client-Request-ID` ヘッダーを送ったときだけ値が入ります。
     */
    400: LocalErrorProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
    /**
     * 依存先の一時障害。`Retry-After` の秒数をおいて再送してください。
     * メンテナンスモード中の 503 はこの形に従わず、拡張メンバーを持たない `type: about:blank` の Problem Details になります。
     */
    503: ServiceUnavailableProblemDetails;
};
export type EndSessionError = EndSessionErrors[keyof EndSessionErrors];
export type EndSessionResponses = {
    /**
     * ログアウト完了画面または確認画面の HTML
     */
    200: string;
};
export type EndSessionResponse = EndSessionResponses[keyof EndSessionResponses];
export type EndSessionPostData = {
    body?: EndSessionRequest;
    path?: never;
    query?: never;
    url: '/oauth/logout';
};
export type EndSessionPostErrors = {
    /**
     * クライアントの redirect_uri にエラーを返せない場合（パラメータ検証エラーなど）のエラー応答。
     * `Accept` に応じて HTML のエラーページか Problem Details (RFC 9457) を返します。
     *
     * 次のいずれかに当たると `application/problem+json`、それ以外は `text/html` を返します。
     * - `Accept` の最優先が JSON 系の media type
     * - `Accept` が無い、または `**` だけ
     * - `Accept` のどこかに `application/json` か `application/problem+json` を含む
     *
     * 例えば `text/html, application/json` は Problem Details、`text/html, **` は HTML です。
     *
     * パラメータの検証エラーは `type` が `https://auth.studio.design/problems/validation-error` で、
     * `errors` と `invalid_params` を返します。それ以外はエラーごとの `type` と、エラーに応じた
     * 拡張メンバー（`callback_error`、`error_reason`、`client_id_host`）を返します。
     *
     * 問い合わせには `trace_id`（32 桁の小文字 16 進数）を使ってください。HTML のエラーページにも常に表示します。
     * `correlation_id` は、クライアントが `X-Client-Request-ID` ヘッダーを送ったときだけ値が入ります。
     */
    400: LocalErrorProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
    /**
     * 依存先の一時障害。`Retry-After` の秒数をおいて再送してください。
     * メンテナンスモード中の 503 はこの形に従わず、拡張メンバーを持たない `type: about:blank` の Problem Details になります。
     */
    503: ServiceUnavailableProblemDetails;
};
export type EndSessionPostError = EndSessionPostErrors[keyof EndSessionPostErrors];
export type EndSessionPostResponses = {
    /**
     * ログアウト完了画面または確認画面の HTML
     */
    200: string;
};
export type EndSessionPostResponse = EndSessionPostResponses[keyof EndSessionPostResponses];
export type ListClientsData = {
    body?: never;
    path?: never;
    query?: {
        /**
         * 取得するページ番号（1始まり）。
         */
        page?: number;
        /**
         * 1ページあたりの取得件数。
         */
        per_page?: number;
    };
    url: '/admin/clients';
};
export type ListClientsErrors = {
    /**
     * クエリパラメータのバリデーションエラーが発生した場合のエラーレスポンス。
     * - `page` が整数でない、または 1 未満
     * - `per_page` が整数でない、1 未満、または 100 超
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 権限が不足している場合のエラーレスポンス。
     */
    403: ProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type ListClientsError = ListClientsErrors[keyof ListClientsErrors];
export type ListClientsResponses = {
    /**
     * クライアント一覧の取得に成功した場合のレスポンス。
     */
    200: AdminClientListResponse;
};
export type ListClientsResponse = ListClientsResponses[keyof ListClientsResponses];
export type CreateClientData = {
    body: AdminClientCreateRequest;
    path?: never;
    query?: never;
    url: '/admin/clients';
};
export type CreateClientErrors = {
    /**
     * リクエストが不正な場合のエラーレスポンス。
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 権限が不足している場合のエラーレスポンス。
     */
    403: ProblemDetails;
    /**
     * バリデーションエラー、またはクライアント名の重複 / 鍵登録が認証方式に合わない /
     * `jwks_uri` から使える公開鍵を取得できない / public client に token exchange を付けた /
     * `resource_indicator` が他のクライアントと重複する場合のエラーレスポンス。
     */
    422: ClientUnprocessableProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type CreateClientError = CreateClientErrors[keyof CreateClientErrors];
export type CreateClientResponses = {
    /**
     * クライアントの登録に成功した場合のレスポンス。
     */
    201: AdminClientCreatedResponse;
};
export type CreateClientResponse = CreateClientResponses[keyof CreateClientResponses];
export type DeleteClientData = {
    body?: never;
    path: {
        /**
         * クライアント識別子。
         */
        client_id: string;
    };
    query?: never;
    url: '/admin/clients/{client_id}';
};
export type DeleteClientErrors = {
    /**
     * パスパラメータのバリデーションエラーが発生した場合のエラーレスポンス。
     * - `client_id` が 8 文字未満、128 文字超、または `^[a-z0-9-]+$` に一致しない
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 権限が不足している場合のエラーレスポンス。
     */
    403: ProblemDetails;
    /**
     * 指定されたクライアントが存在しない場合のエラーレスポンス。
     */
    404: ClientNotFoundProblemDetails;
    /**
     * Client ID Metadata Document から作られたクライアント（`client_id_metadata_url` が入っている）は削除できない（`client-metadata-document-managed`）。
     */
    422: ProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type DeleteClientError = DeleteClientErrors[keyof DeleteClientErrors];
export type DeleteClientResponses = {
    /**
     * クライアントの削除に成功した場合のレスポンス（ボディなし）。
     */
    204: void;
};
export type DeleteClientResponse = DeleteClientResponses[keyof DeleteClientResponses];
export type GetClientData = {
    body?: never;
    path: {
        /**
         * クライアント識別子。
         */
        client_id: string;
    };
    query?: never;
    url: '/admin/clients/{client_id}';
};
export type GetClientErrors = {
    /**
     * パスパラメータのバリデーションエラーが発生した場合のエラーレスポンス。
     * - `client_id` が 8 文字未満、128 文字超、または `^[a-z0-9-]+$` に一致しない
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 権限が不足している場合のエラーレスポンス。
     */
    403: ProblemDetails;
    /**
     * 指定されたクライアントが存在しない場合のエラーレスポンス。
     */
    404: ClientNotFoundProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type GetClientError = GetClientErrors[keyof GetClientErrors];
export type GetClientResponses = {
    /**
     * クライアント情報の取得に成功した場合のレスポンス。
     */
    200: Client;
};
export type GetClientResponse = GetClientResponses[keyof GetClientResponses];
export type UpdateClientData = {
    body: AdminClientUpdateRequest;
    path: {
        /**
         * クライアント識別子。
         */
        client_id: string;
    };
    query?: never;
    url: '/admin/clients/{client_id}';
};
export type UpdateClientErrors = {
    /**
     * リクエストが不正な場合のエラーレスポンス。
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 権限が不足している場合のエラーレスポンス。
     */
    403: ProblemDetails;
    /**
     * 指定されたクライアントが存在しない場合のエラーレスポンス。
     */
    404: ClientNotFoundProblemDetails;
    /**
     * バリデーションエラーが発生した場合のエラーレスポンス。
     * secret 系と鍵系（`private_key_jwt`）の間での `token_endpoint_auth_method` 変更は受け付けない。
     * public client に token exchange のグラントタイプを付けることもできない（`client-registration-rejected`）。
     * `client_id_metadata_url` が入っているクライアントでは `is_active` だけを指定でき、それ以外の指定や空の本文は受け付けない（`client-metadata-document-managed`）。
     */
    422: ClientUnprocessableProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type UpdateClientError = UpdateClientErrors[keyof UpdateClientErrors];
export type UpdateClientResponses = {
    /**
     * クライアントの更新に成功した場合のレスポンス。
     */
    200: Client;
};
export type UpdateClientResponse = UpdateClientResponses[keyof UpdateClientResponses];
export type ListOrganizationsData = {
    body?: never;
    path?: never;
    query?: {
        /**
         * 取得するページ番号（1始まり）。
         */
        page?: number;
        /**
         * 1ページあたりの取得件数。
         */
        per_page?: number;
    };
    url: '/admin/organizations';
};
export type ListOrganizationsErrors = {
    /**
     * クエリパラメータのバリデーションエラーが発生した場合のエラーレスポンス。
     * - `page` が整数でない、または 1 未満
     * - `per_page` が整数でない、1 未満、または 100 超
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 権限が不足している場合のエラーレスポンス。
     */
    403: ProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type ListOrganizationsError = ListOrganizationsErrors[keyof ListOrganizationsErrors];
export type ListOrganizationsResponses = {
    /**
     * 組織一覧の取得に成功した場合のレスポンス。
     */
    200: AdminOrganizationListResponse;
};
export type ListOrganizationsResponse = ListOrganizationsResponses[keyof ListOrganizationsResponses];
export type CreateOrganizationData = {
    body: AdminOrganizationCreateRequest;
    path?: never;
    query?: never;
    url: '/admin/organizations';
};
export type CreateOrganizationErrors = {
    /**
     * リクエストが不正な場合のエラーレスポンス。
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 管理者権限がない場合のエラーレスポンス。
     */
    403: ProblemDetails;
    /**
     * バリデーションエラーが発生した場合のエラーレスポンス。
     */
    422: OrganizationNameConflictProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type CreateOrganizationError = CreateOrganizationErrors[keyof CreateOrganizationErrors];
export type CreateOrganizationResponses = {
    /**
     * 組織の登録に成功した場合のレスポンス。
     */
    201: AdminOrganizationCreatedResponse;
};
export type CreateOrganizationResponse = CreateOrganizationResponses[keyof CreateOrganizationResponses];
export type GetOrganizationData = {
    body?: never;
    path: {
        /**
         * 組織識別子（UUID形式）。
         */
        organization_id: string;
    };
    query?: never;
    url: '/admin/organizations/{organization_id}';
};
export type GetOrganizationErrors = {
    /**
     * リクエストが不正な場合のエラーレスポンス。
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 権限が不足している場合のエラーレスポンス。
     */
    403: ProblemDetails;
    /**
     * 指定された組織が存在しない場合のエラーレスポンス。
     */
    404: OrganizationProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type GetOrganizationError = GetOrganizationErrors[keyof GetOrganizationErrors];
export type GetOrganizationResponses = {
    /**
     * 組織情報の取得に成功した場合のレスポンス。
     */
    200: Organization;
};
export type GetOrganizationResponse = GetOrganizationResponses[keyof GetOrganizationResponses];
export type UpdateOrganizationData = {
    body: AdminOrganizationUpdateRequest;
    path: {
        /**
         * 組織識別子（UUID形式）。
         */
        organization_id: string;
    };
    query?: never;
    url: '/admin/organizations/{organization_id}';
};
export type UpdateOrganizationErrors = {
    /**
     * リクエストが不正な場合のエラーレスポンス。
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 権限が不足している場合のエラーレスポンス。
     */
    403: ProblemDetails;
    /**
     * 指定された組織が存在しない場合のエラーレスポンス。
     */
    404: OrganizationProblemDetails;
    /**
     * バリデーションエラーが発生した場合のエラーレスポンス。
     * 一意制約違反（name が既に使用されている場合）もこのエラーとして返されます。
     */
    422: OrganizationNameConflictProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type UpdateOrganizationError = UpdateOrganizationErrors[keyof UpdateOrganizationErrors];
export type UpdateOrganizationResponses = {
    /**
     * 組織の更新に成功した場合のレスポンス。
     */
    200: Organization;
};
export type UpdateOrganizationResponse = UpdateOrganizationResponses[keyof UpdateOrganizationResponses];
export type ListOrganizationMembersData = {
    body?: never;
    path: {
        /**
         * 組織識別子（UUID形式）。
         */
        organization_id: string;
    };
    query?: {
        /**
         * 取得するページ番号（1始まり）。
         */
        page?: number;
        /**
         * 1ページあたりの取得件数。
         */
        per_page?: number;
        /**
         * ソート基準フィールド。省略時は組織への参加日時 (`joined_at`)。
         */
        sort_by?: OrganizationMemberSortBy;
        /**
         * ソート順。省略時は降順 (`desc`)。
         */
        sort_order?: SortOrder;
        /**
         * ロールでメンバーを絞り込みます。カンマ区切りで複数値を指定可能（例: `?role=owner,admin`）。
         * 未指定時は全ロールを返却します。
         */
        role?: Array<OrganizationRole>;
        /**
         * メンバーのメールドメインが組織の verified ドメインと一致するか (`corporate`)、しないか (`personal`) で絞り込みます。
         * カンマ区切りで複数値を指定可能（例: `?domain_type=corporate,personal`）。未指定時は全件返却します。
         */
        domain_type?: Array<OrganizationMemberDomainType>;
        /**
         * メンバーの表示名またはメールアドレスに対する部分一致検索文字列。
         * 1〜255 文字。空文字列はバリデーションエラー（400）となります。
         */
        search?: string;
        /**
         * `true` の場合、レスポンスのトップレベルに `role_counts` と `domain_counts`（フィルタ適用前の総件数集計）を含めて返却します。
         * 集計コストを避けるためデフォルトは `false`。
         */
        include_counts?: boolean;
    };
    url: '/admin/organizations/{organization_id}/members';
};
export type ListOrganizationMembersErrors = {
    /**
     * クエリパラメータが不正な場合のエラーレスポンス。
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 権限が不足している場合のエラーレスポンス。
     */
    403: ProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type ListOrganizationMembersError = ListOrganizationMembersErrors[keyof ListOrganizationMembersErrors];
export type ListOrganizationMembersResponses = {
    /**
     * 組織メンバー一覧の取得に成功した場合のレスポンス。
     */
    200: AdminOrganizationMemberListResponse;
};
export type ListOrganizationMembersResponse = ListOrganizationMembersResponses[keyof ListOrganizationMembersResponses];
export type RemoveOrganizationMemberData = {
    body?: never;
    path: {
        /**
         * 組織識別子（UUID形式）。
         */
        organization_id: string;
        /**
         * メンバー識別子（UUID形式）。
         */
        member_id: string;
    };
    query?: never;
    url: '/admin/organizations/{organization_id}/members/{member_id}';
};
export type RemoveOrganizationMemberErrors = {
    /**
     * リクエストが不正な場合のエラーレスポンス。
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 権限が不足している場合のエラーレスポンス。
     */
    403: ProblemDetails;
    /**
     * 指定された組織またはメンバーが存在しない場合のエラーレスポンス。
     */
    404: OrganizationMemberProblemDetails;
    /**
     * メンバーを削除できない状態の場合のエラーレスポンス。
     * - 組織内で唯一の Owner であるメンバーは削除できません
     */
    409: OrganizationMemberProblemDetails;
    /**
     * 削除対象のメンバーが IdP のディレクトリ同期で管理されている場合のエラーレスポンス（`member-directory-managed`）。
     * IdP のディレクトリからユーザーを外すと、同期によって組織からも外れます。
     */
    422: ProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type RemoveOrganizationMemberError = RemoveOrganizationMemberErrors[keyof RemoveOrganizationMemberErrors];
export type RemoveOrganizationMemberResponses = {
    /**
     * メンバーの削除に成功した場合のレスポンス（ボディなし）。
     */
    204: void;
};
export type RemoveOrganizationMemberResponse = RemoveOrganizationMemberResponses[keyof RemoveOrganizationMemberResponses];
export type GetOrganizationMemberData = {
    body?: never;
    path: {
        /**
         * 組織識別子（UUID形式）。
         */
        organization_id: string;
        /**
         * メンバー識別子（UUID形式）。
         */
        member_id: string;
    };
    query?: never;
    url: '/admin/organizations/{organization_id}/members/{member_id}';
};
export type GetOrganizationMemberErrors = {
    /**
     * リクエストが不正な場合のエラーレスポンス。
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 権限が不足している場合のエラーレスポンス。
     */
    403: ProblemDetails;
    /**
     * 指定された組織またはメンバーが存在しない場合のエラーレスポンス。
     */
    404: OrganizationMemberProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type GetOrganizationMemberError = GetOrganizationMemberErrors[keyof GetOrganizationMemberErrors];
export type GetOrganizationMemberResponses = {
    /**
     * メンバーの取得に成功した場合のレスポンス。
     */
    200: OrganizationMemberDetail;
};
export type GetOrganizationMemberResponse = GetOrganizationMemberResponses[keyof GetOrganizationMemberResponses];
export type UpdateOrganizationMemberRoleData = {
    body: AdminOrganizationMemberUpdateRequest;
    path: {
        /**
         * 組織識別子（UUID形式）。
         */
        organization_id: string;
        /**
         * メンバー識別子（UUID形式）。
         */
        member_id: string;
    };
    query?: never;
    url: '/admin/organizations/{organization_id}/members/{member_id}';
};
export type UpdateOrganizationMemberRoleErrors = {
    /**
     * リクエストが不正な場合のエラーレスポンス。
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 権限が不足している場合のエラーレスポンス。
     */
    403: ProblemDetails;
    /**
     * 指定された組織またはメンバーが存在しない場合のエラーレスポンス。
     */
    404: OrganizationMemberProblemDetails;
    /**
     * 競合が発生した場合のエラーレスポンス。
     * - 組織内の最後の Owner のロールを変更しようとした場合
     */
    409: OrganizationMemberProblemDetails;
    /**
     * バリデーションエラーが発生した場合のエラーレスポンス。
     */
    422: ProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type UpdateOrganizationMemberRoleError = UpdateOrganizationMemberRoleErrors[keyof UpdateOrganizationMemberRoleErrors];
export type UpdateOrganizationMemberRoleResponses = {
    /**
     * メンバーロールの変更に成功した場合のレスポンス。
     */
    200: OrganizationMember;
};
export type UpdateOrganizationMemberRoleResponse = UpdateOrganizationMemberRoleResponses[keyof UpdateOrganizationMemberRoleResponses];
export type ListOrganizationInvitationsData = {
    body?: never;
    path: {
        /**
         * 組織識別子（UUID形式）。
         */
        organization_id: string;
    };
    query?: {
        /**
         * 取得するページ番号（1始まり）。
         */
        page?: number;
        /**
         * 1ページあたりの取得件数。
         */
        per_page?: number;
    };
    url: '/admin/organizations/{organization_id}/invitations';
};
export type ListOrganizationInvitationsErrors = {
    /**
     * バリデーションエラーが発生した場合のエラーレスポンス。
     * - パスパラメータ `organization_id` が UUID 形式でない
     * - `page` が整数でない、または 1 未満
     * - `per_page` が整数でない、1 未満、または 100 超
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 権限が不足している場合のエラーレスポンス。
     */
    403: ProblemDetails;
    /**
     * 指定された組織が存在しない場合のエラーレスポンス。
     */
    404: ProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type ListOrganizationInvitationsError = ListOrganizationInvitationsErrors[keyof ListOrganizationInvitationsErrors];
export type ListOrganizationInvitationsResponses = {
    /**
     * 招待一覧の取得に成功した場合のレスポンス。
     */
    200: AdminOrganizationInvitationListResponse;
};
export type ListOrganizationInvitationsResponse = ListOrganizationInvitationsResponses[keyof ListOrganizationInvitationsResponses];
export type CreateOrganizationInvitationData = {
    body: AdminOrganizationInvitationCreateRequest;
    path: {
        /**
         * 組織識別子（UUID形式）。
         */
        organization_id: string;
    };
    query?: never;
    url: '/admin/organizations/{organization_id}/invitations';
};
export type CreateOrganizationInvitationErrors = {
    /**
     * リクエストが不正な場合のエラーレスポンス。
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 権限が不足している場合のエラーレスポンス。
     */
    403: ProblemDetails;
    /**
     * 指定された組織が存在しない場合のエラーレスポンス。
     */
    404: OrganizationProblemDetails;
    /**
     * 競合が発生した場合のエラーレスポンス。
     * - 既に同じメールアドレスへの有効な招待が存在する場合
     * - 既に組織のメンバーである場合
     */
    409: InvitationConflictProblemDetails;
    /**
     * バリデーションエラーが発生した場合のエラーレスポンス。
     */
    422: ProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type CreateOrganizationInvitationError = CreateOrganizationInvitationErrors[keyof CreateOrganizationInvitationErrors];
export type CreateOrganizationInvitationResponses = {
    /**
     * 招待の作成に成功した場合のレスポンス。
     */
    201: AdminOrganizationInvitationCreatedResponse;
};
export type CreateOrganizationInvitationResponse = CreateOrganizationInvitationResponses[keyof CreateOrganizationInvitationResponses];
export type RevokeOrganizationInvitationData = {
    body?: never;
    path: {
        /**
         * 組織識別子（UUID形式）。
         */
        organization_id: string;
        /**
         * 招待識別子（UUID形式）。
         */
        invitation_id: string;
    };
    query?: never;
    url: '/admin/organizations/{organization_id}/invitations/{invitation_id}';
};
export type RevokeOrganizationInvitationErrors = {
    /**
     * パスパラメータのバリデーションエラーが発生した場合のエラーレスポンス。
     * - `organization_id` または `invitation_id` が UUID 形式でない
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 権限が不足している場合のエラーレスポンス。
     */
    403: ProblemDetails;
    /**
     * 指定された組織または招待が存在しない場合のエラーレスポンス。
     */
    404: InvitationNotFoundProblemDetails;
    /**
     * 招待を取り消せない状態の場合のエラーレスポンス。
     * - 既に承諾済みの招待
     * - 既に期限切れの招待
     * - 既に取消済みの招待
     */
    409: InvitationNotRevocableProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type RevokeOrganizationInvitationError = RevokeOrganizationInvitationErrors[keyof RevokeOrganizationInvitationErrors];
export type RevokeOrganizationInvitationResponses = {
    /**
     * 招待の取消に成功した場合のレスポンス（ボディなし）。
     * 外部プロバイダ（WorkOS）上で既に取り消されていた保留中の招待も、取り消し済みにしてこのレスポンスを返します。
     */
    204: void;
};
export type RevokeOrganizationInvitationResponse = RevokeOrganizationInvitationResponses[keyof RevokeOrganizationInvitationResponses];
export type CreateAdminPortalSessionData = {
    body: AdminPortalSessionCreateRequest;
    path: {
        /**
         * 組織識別子（UUID形式）。
         */
        organization_id: string;
    };
    query?: never;
    url: '/admin/organizations/{organization_id}/admin-portal-sessions';
};
export type CreateAdminPortalSessionErrors = {
    /**
     * リクエストが不正な場合のエラーレスポンス。
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 権限が不足している場合のエラーレスポンス。
     * - `intent` が `audit_log` で、組織が監査ログの転送を有効にしていない（`https://auth.studio.design/problems/admin/audit-forwarding-not-enabled`）
     */
    403: AdminPortalSessionForbiddenProblemDetails;
    /**
     * 指定された組織が存在しない場合のエラーレスポンス。
     */
    404: OrganizationProblemDetails;
    /**
     * バリデーションエラーが発生した場合のエラーレスポンス。
     */
    422: ProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type CreateAdminPortalSessionError = CreateAdminPortalSessionErrors[keyof CreateAdminPortalSessionErrors];
export type CreateAdminPortalSessionResponses = {
    /**
     * Admin Portal セッションの作成に成功した場合のレスポンス。
     */
    201: AdminPortalSessionCreatedResponse;
};
export type CreateAdminPortalSessionResponse = CreateAdminPortalSessionResponses[keyof CreateAdminPortalSessionResponses];
export type GetOrganizationAuthenticationPolicyData = {
    body?: never;
    path: {
        /**
         * 組織識別子（UUID形式）。
         */
        organization_id: string;
    };
    query?: never;
    url: '/admin/organizations/{organization_id}/authentication-policy';
};
export type GetOrganizationAuthenticationPolicyErrors = {
    /**
     * リクエストが不正な場合のエラーレスポンス。
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 権限が不足している場合のエラーレスポンス。
     */
    403: ProblemDetails;
    /**
     * 指定された組織が存在しない場合のエラーレスポンス。
     */
    404: OrganizationProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type GetOrganizationAuthenticationPolicyError = GetOrganizationAuthenticationPolicyErrors[keyof GetOrganizationAuthenticationPolicyErrors];
export type GetOrganizationAuthenticationPolicyResponses = {
    /**
     * 認証ポリシーの取得に成功した場合のレスポンス。
     */
    200: OrganizationAuthenticationPolicy;
};
export type GetOrganizationAuthenticationPolicyResponse = GetOrganizationAuthenticationPolicyResponses[keyof GetOrganizationAuthenticationPolicyResponses];
export type UpdateOrganizationAuthenticationPolicyData = {
    body: AdminOrganizationAuthenticationPolicyUpdateRequest;
    path: {
        /**
         * 組織識別子（UUID形式）。
         */
        organization_id: string;
    };
    query?: never;
    url: '/admin/organizations/{organization_id}/authentication-policy';
};
export type UpdateOrganizationAuthenticationPolicyErrors = {
    /**
     * リクエストが不正な場合のエラーレスポンス。
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 権限が不足している場合のエラーレスポンス。
     */
    403: ProblemDetails;
    /**
     * 指定された組織が存在しない場合のエラーレスポンス。
     */
    404: OrganizationProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type UpdateOrganizationAuthenticationPolicyError = UpdateOrganizationAuthenticationPolicyErrors[keyof UpdateOrganizationAuthenticationPolicyErrors];
export type UpdateOrganizationAuthenticationPolicyResponses = {
    /**
     * 認証ポリシーの更新に成功した場合のレスポンス。
     */
    200: OrganizationAuthenticationPolicy;
};
export type UpdateOrganizationAuthenticationPolicyResponse = UpdateOrganizationAuthenticationPolicyResponses[keyof UpdateOrganizationAuthenticationPolicyResponses];
export type ResetUserMfaData = {
    body: AdminUserMfaResetRequest;
    path?: never;
    query?: never;
    url: '/admin/users/mfa-resets';
};
export type ResetUserMfaErrors = {
    /**
     * リクエストが不正な場合のエラーレスポンス。
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 権限が不足している場合のエラーレスポンス。
     */
    403: ProblemDetails;
    /**
     * メールアドレスに一致する有効なユーザーが存在しない場合のエラーレスポンス。
     * `type` は `https://auth.studio.design/problems/admin/user-not-found`。
     */
    404: ProblemDetails;
    /**
     * バリデーションエラーが発生した場合のエラーレスポンス。
     */
    422: ProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * 第 2 要素の一覧または削除に失敗した場合のエラーレスポンス。
     * 一部の要素だけが削除されている場合があります。`retryable` が `true` なら同じリクエストを再送してください。
     */
    500: InternalErrorProblemDetails;
};
export type ResetUserMfaError = ResetUserMfaErrors[keyof ResetUserMfaErrors];
export type ResetUserMfaResponses = {
    /**
     * 第 2 要素の削除に成功した場合のレスポンス（削除した要素が 0 件の場合も含む）。
     */
    200: AdminUserMfaResetResponse;
};
export type ResetUserMfaResponse = ResetUserMfaResponses[keyof ResetUserMfaResponses];
export type ResetUserMfaByIdData = {
    body: AdminUserMfaResetByIdRequest;
    path: {
        /**
         * ユーザー識別子（UUID形式）。トークンの `sub` と同じ値です。
         */
        user_id: string;
    };
    query?: never;
    url: '/admin/users/{user_id}/mfa-resets';
};
export type ResetUserMfaByIdErrors = {
    /**
     * リクエストが不正な場合のエラーレスポンス（`user_id` が UUID でない、`reference` が不正）。
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 権限が不足している場合のエラーレスポンス。
     */
    403: ProblemDetails;
    /**
     * 指定した ID の有効なユーザーが存在しない場合のエラーレスポンス（無効化されたユーザーを含む）。
     * `type` は `https://auth.studio.design/problems/admin/user-not-found`。
     */
    404: ProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type ResetUserMfaByIdError = ResetUserMfaByIdErrors[keyof ResetUserMfaByIdErrors];
export type ResetUserMfaByIdResponses = {
    /**
     * 第 2 要素の削除に成功した場合のレスポンス（削除した要素が 0 件の場合も含む）。
     */
    200: AdminUserMfaResetResponse;
};
export type ResetUserMfaByIdResponse = ResetUserMfaByIdResponses[keyof ResetUserMfaByIdResponses];
export type GetUserSecondFactorsData = {
    body?: never;
    path: {
        /**
         * ユーザー識別子（UUID形式）。トークンの `sub` と同じ値です。
         */
        user_id: string;
    };
    query?: never;
    url: '/admin/users/{user_id}/second-factors';
};
export type GetUserSecondFactorsErrors = {
    /**
     * リクエストが不正な場合のエラーレスポンス。
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 権限が不足している場合のエラーレスポンス。
     */
    403: ProblemDetails;
    /**
     * 指定した ID の有効なユーザーが存在しない場合のエラーレスポンス（無効化されたユーザーを含む）。
     * `type` は `https://auth.studio.design/problems/admin/user-not-found`。
     */
    404: ProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type GetUserSecondFactorsError = GetUserSecondFactorsErrors[keyof GetUserSecondFactorsErrors];
export type GetUserSecondFactorsResponses = {
    /**
     * 件数の取得に成功した場合のレスポンス（0 件の場合も含む）。
     */
    200: AdminUserSecondFactorsResponse;
};
export type GetUserSecondFactorsResponse = GetUserSecondFactorsResponses[keyof GetUserSecondFactorsResponses];
export type GetMyOrganizationData = {
    body?: never;
    path: {
        /**
         * 組織識別子（UUID形式）。
         */
        organization_id: string;
    };
    query?: never;
    url: '/organizations/{organization_id}';
};
export type GetMyOrganizationErrors = {
    /**
     * パスパラメータ `organization_id` が UUID 形式でない場合のエラーレスポンス。
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * リクエストユーザーが対象組織のメンバーでない場合のエラーレスポンス。
     * 情報漏洩防止のため、組織そのものが存在しないケースもこのステータスで返却します。
     * アクセストークンの `org_id` がパスの `organization_id` と一致しない（`org_id` が無い場合を含む）ときも、このステータスで返却します。
     */
    403: OrganizationProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type GetMyOrganizationError = GetMyOrganizationErrors[keyof GetMyOrganizationErrors];
export type GetMyOrganizationResponses = {
    /**
     * 組織情報の取得に成功した場合のレスポンス。
     */
    200: MyOrganization;
};
export type GetMyOrganizationResponse = GetMyOrganizationResponses[keyof GetMyOrganizationResponses];
export type UpdateMyOrganizationData = {
    body: OrganizationUpdateRequest;
    path: {
        /**
         * 組織識別子（UUID形式）。
         */
        organization_id: string;
    };
    query?: never;
    url: '/organizations/{organization_id}';
};
export type UpdateMyOrganizationErrors = {
    /**
     * リクエストが不正な場合のエラーレスポンス。
     * - パスパラメータ `organization_id` が UUID 形式でない
     * - `display_name` が空文字・空白のみ・255 文字超過・文字列以外の型
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 認可に失敗した場合のエラーレスポンス。
     * - リクエストユーザーが対象組織のメンバーでない（情報漏洩防止のため組織不存在も同ステータス）
     * - アクセストークンの `org_id` がパスの `organization_id` と一致しない、または `org_id` が無い（`membership-required`）
     * - リクエストユーザーのロールが Owner / Admin / Security Admin のいずれでもない（Member）
     */
    403: OrganizationProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type UpdateMyOrganizationError = UpdateMyOrganizationErrors[keyof UpdateMyOrganizationErrors];
export type UpdateMyOrganizationResponses = {
    /**
     * 組織情報の更新に成功した場合のレスポンス。
     */
    200: Organization;
};
export type UpdateMyOrganizationResponse = UpdateMyOrganizationResponses[keyof UpdateMyOrganizationResponses];
export type ListInvitationsData = {
    body?: never;
    path: {
        /**
         * 組織識別子（UUID形式）。
         */
        organization_id: string;
    };
    query?: {
        /**
         * 取得するページ番号（1始まり）。
         */
        page?: number;
        /**
         * 1ページあたりの取得件数。
         */
        per_page?: number;
    };
    url: '/organizations/{organization_id}/invitations';
};
export type ListInvitationsErrors = {
    /**
     * バリデーションエラーが発生した場合のエラーレスポンス。
     * - パスパラメータ `organization_id` が UUID 形式でない
     * - `page` が整数でない、または 1 未満
     * - `per_page` が整数でない、1 未満、または 100 超
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 認可に失敗した場合のエラーレスポンス。
     * - リクエストユーザーが対象組織のメンバーでない（`membership-required`）
     * - アクセストークンの `org_id` がパスの `organization_id` と一致しない、または `org_id` が無い（`membership-required`）
     * - リクエストユーザーのロールが Owner / Admin のいずれでもない（`member-management-required`）
     */
    403: OrganizationProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type ListInvitationsError = ListInvitationsErrors[keyof ListInvitationsErrors];
export type ListInvitationsResponses = {
    /**
     * 保留中の招待一覧の取得に成功した場合のレスポンス。
     */
    200: OrganizationInvitationListResponse;
};
export type ListInvitationsResponse = ListInvitationsResponses[keyof ListInvitationsResponses];
export type SendInvitationData = {
    body: OrganizationInvitationCreateRequest;
    path: {
        /**
         * 組織識別子（UUID形式）。
         */
        organization_id: string;
    };
    query?: never;
    url: '/organizations/{organization_id}/invitations';
};
export type SendInvitationErrors = {
    /**
     * リクエストが不正な場合のエラーレスポンス。
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 認可に失敗した場合のエラーレスポンス。
     * - リクエストユーザーが対象組織のメンバーでない（`membership-required`）
     * - アクセストークンの `org_id` がパスの `organization_id` と一致しない、または `org_id` が無い（`membership-required`）
     * - リクエストユーザーのロールが Owner / Admin のいずれでもない（`member-management-required`）
     */
    403: OrganizationProblemDetails;
    /**
     * 指定された組織が外部プロバイダ（WorkOS）に存在しない場合のエラーレスポンス。
     * `type` は `https://auth.studio.design/problems/organization/external-organization-not-found`
     * (admin-scope の `.../problems/admin/external-organization-not-found` とは別 URI)。
     */
    404: OrganizationProblemDetails;
    /**
     * 競合が発生した場合のエラーレスポンス。
     * - 既に同じメールアドレスへの有効な招待が存在する場合
     * - 既に組織のメンバーである場合
     */
    409: InvitationConflictProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type SendInvitationError = SendInvitationErrors[keyof SendInvitationErrors];
export type SendInvitationResponses = {
    /**
     * 招待の作成に成功した場合のレスポンス。
     */
    201: OrganizationInvitationCreatedResponse;
};
export type SendInvitationResponse = SendInvitationResponses[keyof SendInvitationResponses];
export type RevokeInvitationData = {
    body?: never;
    path: {
        /**
         * 組織識別子（UUID形式）。
         */
        organization_id: string;
        /**
         * 招待識別子（UUID形式）。
         */
        invitation_id: string;
    };
    query?: never;
    url: '/organizations/{organization_id}/invitations/{invitation_id}';
};
export type RevokeInvitationErrors = {
    /**
     * パスパラメータのバリデーションエラーが発生した場合のエラーレスポンス。
     * - `organization_id` または `invitation_id` が UUID 形式でない
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 認可に失敗した場合のエラーレスポンス。
     * - リクエストユーザーが対象組織のメンバーでない、またはロール変更・削除の処理中である（`membership-required`）
     * - アクセストークンの `org_id` がパスの `organization_id` と一致しない、または `org_id` が無い（`membership-required`）
     * - リクエストユーザーのロールが Owner / Admin のいずれでもない（`member-management-required`）
     * - リクエストユーザーのロールでは、その招待のロールを招待できない（`invitation-revocation-not-permitted`。`current_role` を返します）
     */
    403: OrganizationProblemDetails;
    /**
     * 指定された招待が組織内に存在しない場合のエラーレスポンス。
     * `type` は `https://auth.studio.design/problems/organization/invitation-not-found`。
     */
    404: InvitationNotFoundProblemDetails;
    /**
     * 招待を取り消せない状態の場合のエラーレスポンス。
     * `type` は `https://auth.studio.design/problems/organization/invitation-not-revocable`。
     * - 既に承諾済みの招待
     * - 既に期限切れの招待
     * - 既に取消済み、または取消処理中の招待
     * - 外部プロバイダ（WorkOS）上で既に承諾済み・期限切れの招待（`actual_state` はその状態）
     */
    409: InvitationNotRevocableProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type RevokeInvitationError = RevokeInvitationErrors[keyof RevokeInvitationErrors];
export type RevokeInvitationResponses = {
    /**
     * 招待の取消に成功した場合のレスポンス（ボディなし）。
     * 外部プロバイダ（WorkOS）上で既に取り消されていた保留中の招待も、取り消し済みにしてこのレスポンスを返します。
     */
    204: void;
};
export type RevokeInvitationResponse = RevokeInvitationResponses[keyof RevokeInvitationResponses];
export type ListMembersData = {
    body?: never;
    path: {
        /**
         * 組織識別子（UUID形式）。
         */
        organization_id: string;
    };
    query?: {
        /**
         * 取得するページ番号（1始まり）。
         */
        page?: number;
        /**
         * 1ページあたりの取得件数。
         */
        per_page?: number;
        /**
         * ソート基準フィールド。省略時は組織への参加日時 (`joined_at`)。
         */
        sort_by?: OrganizationMemberSortBy;
        /**
         * ソート順。省略時は降順 (`desc`)。
         */
        sort_order?: SortOrder;
        /**
         * ロールでメンバーを絞り込みます。カンマ区切りで複数値を指定可能（例: `?role=owner,admin`）。
         * 未指定時は全ロールを返却します。
         */
        role?: Array<OrganizationRole>;
        /**
         * メンバーのメールドメインが組織の verified ドメインと一致するか (`corporate`)、しないか (`personal`) で絞り込みます。
         * カンマ区切りで複数値を指定可能（例: `?domain_type=corporate,personal`）。未指定時は全件返却します。
         */
        domain_type?: Array<OrganizationMemberDomainType>;
        /**
         * メンバーの表示名またはメールアドレスに対する部分一致検索文字列。
         * 1〜255 文字。空文字列はバリデーションエラー（400）となります。
         */
        search?: string;
        /**
         * `true` の場合、レスポンスのトップレベルに `role_counts` と `domain_counts`（フィルタ適用前の総件数集計）を含めて返却します。
         * 集計コストを避けるためデフォルトは `false`。
         */
        include_counts?: boolean;
    };
    url: '/organizations/{organization_id}/members';
};
export type ListMembersErrors = {
    /**
     * クエリパラメータが不正な場合のエラーレスポンス。
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * リクエストユーザーが対象組織のメンバーでない場合のエラーレスポンス。
     * 情報漏洩防止のため、組織そのものが存在しないケースもこのステータスで返却します。
     * アクセストークンの `org_id` がパスの `organization_id` と一致しない（`org_id` が無い場合を含む）ときも、このステータスで返却します。
     */
    403: OrganizationProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type ListMembersError = ListMembersErrors[keyof ListMembersErrors];
export type ListMembersResponses = {
    /**
     * 組織メンバー一覧の取得に成功した場合のレスポンス。
     */
    200: OrganizationMemberListResponse;
};
export type ListMembersResponse = ListMembersResponses[keyof ListMembersResponses];
export type GetMemberMeData = {
    body?: never;
    path: {
        /**
         * 組織識別子（UUID形式）。
         */
        organization_id: string;
    };
    query?: never;
    url: '/organizations/{organization_id}/members/me';
};
export type GetMemberMeErrors = {
    /**
     * パスパラメータ `organization_id` が UUID 形式でない場合のエラーレスポンス。
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * リクエストユーザーが対象組織のメンバーでない場合のエラーレスポンス。
     * 情報漏洩防止のため、組織そのものが存在しないケースもこのステータスで返却します。
     * アクセストークンの `org_id` がパスの `organization_id` と一致しない（`org_id` が無い場合を含む）ときも、このステータスで返却します。
     */
    403: OrganizationProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type GetMemberMeError = GetMemberMeErrors[keyof GetMemberMeErrors];
export type GetMemberMeResponses = {
    /**
     * 認証済みユーザーの組織メンバー情報の取得に成功した場合のレスポンス。
     */
    200: OrganizationMemberMe;
};
export type GetMemberMeResponse = GetMemberMeResponses[keyof GetMemberMeResponses];
export type RemoveMemberData = {
    body?: never;
    path: {
        /**
         * 組織識別子（UUID形式）。
         */
        organization_id: string;
        /**
         * メンバー識別子（UUID形式）。
         */
        member_id: string;
    };
    query?: never;
    url: '/organizations/{organization_id}/members/{member_id}';
};
export type RemoveMemberErrors = {
    /**
     * バリデーションエラーが発生した場合のエラーレスポンス。
     * - パスパラメータ `organization_id` または `member_id` が UUID 形式でない
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 認可に失敗した場合のエラーレスポンス。
     * - リクエストユーザーが対象組織のメンバーでない（情報漏洩防止のため組織不存在も同ステータス）
     * - アクセストークンの `org_id` がパスの `organization_id` と一致しない、または `org_id` が無い（`membership-required`）
     * - リクエストユーザーのロールが Owner / Admin のいずれでもない
     */
    403: OrganizationProblemDetails;
    /**
     * 指定されたメンバーが組織内に存在しない場合のエラーレスポンス。
     */
    404: OrganizationMemberProblemDetails;
    /**
     * 競合が発生した場合のエラーレスポンス。
     * - リクエストユーザーが自分自身を削除しようとした場合（`cannot-delete-self`）
     * - 組織内の最後の Owner を削除しようとした場合（`last-owner-cannot-be-removed`）
     */
    409: OrganizationMemberProblemDetails;
    /**
     * 削除対象のメンバーが IdP のディレクトリ同期で管理されている場合のエラーレスポンス（`member-directory-managed`）。
     * IdP のディレクトリからユーザーを外すと、同期によって組織からも外れます。
     */
    422: ProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type RemoveMemberError = RemoveMemberErrors[keyof RemoveMemberErrors];
export type RemoveMemberResponses = {
    /**
     * メンバーの削除に成功した場合のレスポンス（ボディなし）。
     */
    204: void;
};
export type RemoveMemberResponse = RemoveMemberResponses[keyof RemoveMemberResponses];
export type GetMemberData = {
    body?: never;
    path: {
        /**
         * 組織識別子（UUID形式）。
         */
        organization_id: string;
        /**
         * メンバー識別子（UUID形式）。
         */
        member_id: string;
    };
    query?: never;
    url: '/organizations/{organization_id}/members/{member_id}';
};
export type GetMemberErrors = {
    /**
     * バリデーションエラーが発生した場合のエラーレスポンス。
     * - パスパラメータ `organization_id` または `member_id` が UUID 形式でない
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 認可に失敗した場合のエラーレスポンス。
     * - リクエストユーザーが対象組織のメンバーでない（情報漏洩防止のため組織不存在も同ステータス、`membership-required`）
     * - アクセストークンの `org_id` がパスの `organization_id` と一致しない、または `org_id` が無い（`membership-required`）
     * - リクエストユーザーのロールが Owner / Admin のいずれでもない（`member-management-required`）
     */
    403: OrganizationProblemDetails;
    /**
     * 指定されたメンバーが組織内に存在しない場合のエラーレスポンス（`member-not-found`）。
     */
    404: OrganizationMemberProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type GetMemberError = GetMemberErrors[keyof GetMemberErrors];
export type GetMemberResponses = {
    /**
     * メンバーの取得に成功した場合のレスポンス。
     */
    200: OrganizationMemberDetail;
};
export type GetMemberResponse = GetMemberResponses[keyof GetMemberResponses];
export type UpdateMemberRoleData = {
    body: OrganizationMemberUpdateRequest;
    path: {
        /**
         * 組織識別子（UUID形式）。
         */
        organization_id: string;
        /**
         * メンバー識別子（UUID形式）。
         */
        member_id: string;
    };
    query?: never;
    url: '/organizations/{organization_id}/members/{member_id}';
};
export type UpdateMemberRoleErrors = {
    /**
     * バリデーションエラーが発生した場合のエラーレスポンス。
     * - パスパラメータ `organization_id` または `member_id` が UUID 形式でない
     * - `role` が列挙値のいずれでもない
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 認可に失敗した場合のエラーレスポンス。
     * - リクエストユーザーが対象組織のメンバーでない（情報漏洩防止のため組織不存在も同ステータス、`membership-required`）
     * - アクセストークンの `org_id` がパスの `organization_id` と一致しない、または `org_id` が無い（`membership-required`）
     * - リクエストユーザーが Owner でない状態で他メンバーのロールを変更しようとした（`owner-required`）
     */
    403: OrganizationProblemDetails;
    /**
     * 指定されたメンバーが組織内に存在しない場合のエラーレスポンス。
     */
    404: OrganizationMemberProblemDetails;
    /**
     * 競合が発生した場合のエラーレスポンス。
     * - 組織内の最後の Owner のロールを変更しようとした場合（`last-owner-role-cannot-be-changed`）
     */
    409: OrganizationMemberProblemDetails;
    /**
     * 自分自身のロール変更が降格でない場合のエラーレスポンス（`self-role-change-must-be-downgrade`）。
     * - 昇格（例: Member → Admin、Admin → Owner）
     * - 横移動（Admin ↔ Security Admin）
     *
     * レスポンス本体に `current_role` と `requested_role` が含まれます。
     */
    422: SelfRoleChangeProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type UpdateMemberRoleError = UpdateMemberRoleErrors[keyof UpdateMemberRoleErrors];
export type UpdateMemberRoleResponses = {
    /**
     * メンバーロールの変更に成功した場合のレスポンス。
     */
    200: OrganizationMember;
};
export type UpdateMemberRoleResponse = UpdateMemberRoleResponses[keyof UpdateMemberRoleResponses];
export type CreateMyAdminPortalSessionData = {
    body: AdminPortalSessionCreateRequest;
    path: {
        /**
         * 組織識別子（UUID形式）。
         */
        organization_id: string;
    };
    query?: never;
    url: '/organizations/{organization_id}/admin-portal-sessions';
};
export type CreateMyAdminPortalSessionErrors = {
    /**
     * リクエストが不正な場合のエラーレスポンス。
     * - パスパラメータ `organization_id` が UUID 形式でない
     * - `intent` が欠落、空、不正値、非文字列型
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 認可に失敗した場合のエラーレスポンス。
     * - リクエストユーザーが対象組織のメンバーでない（情報漏洩防止のため組織不存在も同ステータス）
     * - アクセストークンの `org_id` がパスの `organization_id` と一致しない、または `org_id` が無い（`membership-required`）
     * - リクエストユーザーのロールが Owner / Security Admin のいずれでもない（Admin / Member）
     * - `intent` が `audit_log` で、組織が監査ログの転送を有効にしていない（`https://auth.studio.design/problems/organization/audit-forwarding-not-enabled`）
     */
    403: OrganizationProblemDetails;
    /**
     * 外部プロバイダ（WorkOS）に対応する組織が存在しない場合のエラーレスポンス。
     * DB 上はメンバー登録済みだが、プロバイダ側で組織レコードが削除されている等の
     * データ不整合で発生する。
     * `type` は `https://auth.studio.design/problems/organization/external-organization-not-found`
     * (admin-scope の `.../problems/admin/external-organization-not-found` とは別 URI)。
     */
    404: OrganizationProblemDetails;
    /**
     * バリデーションエラーが発生した場合のエラーレスポンス。
     */
    422: ProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type CreateMyAdminPortalSessionError = CreateMyAdminPortalSessionErrors[keyof CreateMyAdminPortalSessionErrors];
export type CreateMyAdminPortalSessionResponses = {
    /**
     * Admin Portal セッションの作成に成功した場合のレスポンス。
     */
    201: AdminPortalSessionCreatedResponse;
};
export type CreateMyAdminPortalSessionResponse = CreateMyAdminPortalSessionResponses[keyof CreateMyAdminPortalSessionResponses];
export type GetMyOrganizationAuthenticationPolicyData = {
    body?: never;
    path: {
        /**
         * 組織識別子（UUID形式）。
         */
        organization_id: string;
    };
    query?: never;
    url: '/organizations/{organization_id}/authentication-policy';
};
export type GetMyOrganizationAuthenticationPolicyErrors = {
    /**
     * リクエストが不正な場合のエラーレスポンス。
     * - パスパラメータ `organization_id` が UUID 形式でない
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 認可に失敗した場合のエラーレスポンス。
     * - リクエストユーザーが対象組織のメンバーでない（情報漏洩防止のため組織不存在も同ステータス）
     * - アクセストークンの `org_id` がパスの `organization_id` と一致しない、または `org_id` が無い（`membership-required`）
     * - リクエストユーザーのロールが Owner / Security Admin のいずれでもない（Admin / Member。`https://auth.studio.design/problems/organization/authentication-policy-management-required`）
     */
    403: OrganizationProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type GetMyOrganizationAuthenticationPolicyError = GetMyOrganizationAuthenticationPolicyErrors[keyof GetMyOrganizationAuthenticationPolicyErrors];
export type GetMyOrganizationAuthenticationPolicyResponses = {
    /**
     * 認証ポリシーの取得に成功した場合のレスポンス。
     */
    200: OrganizationAuthenticationPolicy;
};
export type GetMyOrganizationAuthenticationPolicyResponse = GetMyOrganizationAuthenticationPolicyResponses[keyof GetMyOrganizationAuthenticationPolicyResponses];
export type UpdateMyOrganizationAuthenticationPolicyData = {
    body: OrganizationAuthenticationPolicyUpdateRequest;
    path: {
        /**
         * 組織識別子（UUID形式）。
         */
        organization_id: string;
    };
    query?: never;
    url: '/organizations/{organization_id}/authentication-policy';
};
export type UpdateMyOrganizationAuthenticationPolicyErrors = {
    /**
     * リクエストが不正な場合のエラーレスポンス。
     * - パスパラメータ `organization_id` が UUID 形式でない
     * - `mfa_required` が欠落、または真偽値でない
     */
    400: ValidationProblemDetails;
    /**
     * 認証に失敗した場合のエラーレスポンス。
     */
    401: ProblemDetails;
    /**
     * 認可に失敗した場合のエラーレスポンス。
     * - リクエストユーザーが対象組織のメンバーでない（情報漏洩防止のため組織不存在も同ステータス）
     * - アクセストークンの `org_id` がパスの `organization_id` と一致しない、または `org_id` が無い（`membership-required`）
     * - リクエストユーザーのロールが Owner / Security Admin のいずれでもない（Admin / Member。`https://auth.studio.design/problems/organization/authentication-policy-management-required`）
     */
    403: OrganizationProblemDetails;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type UpdateMyOrganizationAuthenticationPolicyError = UpdateMyOrganizationAuthenticationPolicyErrors[keyof UpdateMyOrganizationAuthenticationPolicyErrors];
export type UpdateMyOrganizationAuthenticationPolicyResponses = {
    /**
     * 認証ポリシーの更新に成功した場合のレスポンス。
     */
    200: OrganizationAuthenticationPolicy;
};
export type UpdateMyOrganizationAuthenticationPolicyResponse = UpdateMyOrganizationAuthenticationPolicyResponses[keyof UpdateMyOrganizationAuthenticationPolicyResponses];
export type CheckSsoEnforcementData = {
    body?: never;
    path?: never;
    query?: {
        /**
         * 判定対象のメールアドレス
         */
        email?: string;
        /**
         * 判定対象のユーザーID（UUID）
         */
        sub?: string;
    };
    url: '/api/sso-enforcement/check';
};
export type CheckSsoEnforcementErrors = {
    /**
     * リクエストパラメータが不正
     */
    400: ValidationProblemDetails;
    /**
     * クライアント認証失敗
     */
    401: SsoEnforcementErrorResponse;
    /**
     * レート制限超過。次のリクエストまで待機してください。
     */
    429: RateLimitProblemDetails;
    /**
     * サーバー内部エラー。
     */
    500: InternalErrorProblemDetails;
};
export type CheckSsoEnforcementError = CheckSsoEnforcementErrors[keyof CheckSsoEnforcementErrors];
export type CheckSsoEnforcementResponses = {
    /**
     * SSO 強制判定結果
     */
    200: CheckSsoEnforcementResponse;
};
export type CheckSsoEnforcementResponse2 = CheckSsoEnforcementResponses[keyof CheckSsoEnforcementResponses];
//# sourceMappingURL=types.gen.d.ts.map