export const HealthStatusStatus = {
    ok: 'ok',
};
export const PromptValue = {
    none: 'none',
    login: 'login',
    consent: 'consent',
};
export const OrganizationRole = {
    owner: 'owner',
    admin: 'admin',
    security_admin: 'security_admin',
    member: 'member',
};
export const TokenEndpointAuthMethod = {
    client_secret_basic: 'client_secret_basic',
    client_secret_post: 'client_secret_post',
    private_key_jwt: 'private_key_jwt',
    none: 'none',
};
export const OauthScopeViolation = {
    missing_openid: 'missing_openid',
    unsupported: 'unsupported',
    offline_not_allowed: 'offline_not_allowed',
};
export const GrantType = {
    AUTHORIZATION_CODE: 'authorization_code',
    REFRESH_TOKEN: 'refresh_token',
    TOKEN_EXCHANGE: 'urn:ietf:params:oauth:grant-type:token-exchange',
};
export const TokenType = {
    Bearer: 'Bearer',
};
export const TokenErrorCode = {
    invalid_request: 'invalid_request',
    invalid_client: 'invalid_client',
    invalid_grant: 'invalid_grant',
    unauthorized_client: 'unauthorized_client',
    unsupported_grant_type: 'unsupported_grant_type',
    invalid_scope: 'invalid_scope',
    invalid_target: 'invalid_target',
};
export const SubjectType = {
    public: 'public',
};
export const JwkKeyType = {
    RSA: 'RSA',
    EC: 'EC',
};
export const JwkKeyUse = {
    sig: 'sig',
};
export const JwkSigningAlg = {
    RS256: 'RS256',
    PS256: 'PS256',
    ES256: 'ES256',
};
export const TokenTypeHint = {
    access_token: 'access_token',
    refresh_token: 'refresh_token',
};
export const RevokeErrorCode = {
    invalid_request: 'invalid_request',
    invalid_client: 'invalid_client',
    unsupported_token_type: 'unsupported_token_type',
};
export const IntrospectErrorCode = {
    invalid_request: 'invalid_request',
    invalid_client: 'invalid_client',
};
export const ClientType = {
    confidential: 'confidential',
    public: 'public',
};
export const ScopeValue = {
    openid: 'openid',
    profile: 'profile',
    email: 'email',
    offline_access: 'offline_access',
    studiodesignread: 'studio.design.read',
    studiodesignwrite: 'studio.design.write',
};
export const ClientAssertionSigningAlg = {
    RS256: 'RS256',
    ES256: 'ES256',
};
export const DomainVerificationStatus = {
    verified: 'verified',
    pending: 'pending',
    none: 'none',
};
export const SsoConnectionStatus = {
    active: 'active',
    validating: 'validating',
    inactive: 'inactive',
    none: 'none',
};
export const OrganizationMemberDomainType = {
    corporate: 'corporate',
    personal: 'personal',
};
export const ClientPublicJwkCrv = {
    'P-256': 'P-256',
};
export const OrganizationInvitationStatus = {
    pending: 'pending',
    accepted: 'accepted',
    expired: 'expired',
    revoked: 'revoked',
};
export const AdminOrganizationInvitationCreatedResponseStatus = {
    pending: 'pending',
};
export const AdminPortalIntent = {
    sso: 'sso',
    domain_verification: 'domain_verification',
    audit_log: 'audit_log',
};
export const OrganizationInvitationCreatedResponseStatus = {
    pending: 'pending',
};
export const ResponseType = {
    code: 'code',
};
export const OidcAuthorizeErrorCode = {
    login_required: 'login_required',
    interaction_required: 'interaction_required',
    consent_required: 'consent_required',
    unauthorized_client: 'unauthorized_client',
    invalid_request: 'invalid_request',
    request_not_supported: 'request_not_supported',
    request_uri_not_supported: 'request_uri_not_supported',
};
export const OauthAuthorizeErrorCode = {
    invalid_request: 'invalid_request',
    unsupported_response_type: 'unsupported_response_type',
    unauthorized_client: 'unauthorized_client',
    invalid_target: 'invalid_target',
};
export const IdpAuthorizeErrorCode = {
    access_denied: 'access_denied',
    server_error: 'server_error',
    temporarily_unavailable: 'temporarily_unavailable',
    invalid_request: 'invalid_request',
    unauthorized_client: 'unauthorized_client',
    unsupported_response_type: 'unsupported_response_type',
    invalid_scope: 'invalid_scope',
};
export const RsaJsonWebKeyKty = {
    RSA: 'RSA',
};
export const EcJsonWebKeyKty = {
    EC: 'EC',
};
export const CodeChallengeMethod = {
    S256: 'S256',
};
export const ScreenHint = {
    'sign-up': 'sign-up',
    'sign-in': 'sign-in',
};
export const OrganizationMemberSortBy = {
    name: 'name',
    email: 'email',
    role: 'role',
    joined_at: 'joined_at',
    last_access: 'last_access',
};
export const SortOrder = {
    asc: 'asc',
    desc: 'desc',
};
//# sourceMappingURL=sdk.schemas.js.map