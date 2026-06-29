# api-openapi-security-scheme-doctor

A zero-dependency CLI that audits OpenAPI security-scheme documentation before generated docs and SDKs teach customers the wrong auth model.

It checks `components.securitySchemes`, global/per-operation `security`, auth types, OAuth2 flows/scopes, Bearer/JWT validation, API key locations, OpenAPI examples, 401/403 errors, least privilege, rotation/revocation, TLS/mTLS, docs consistency, linting/tests, and ownership.

## Quick start

```bash
npx api-openapi-security-scheme-doctor docs/openapi-auth.md
```

## Checks

- public/admin/internal/global/per-operation auth scope
- `components.securitySchemes` OpenAPI entries
- top-level and operation-level `security`
- Bearer/JWT, OAuth2, API key, mTLS, Basic, cookie guidance
- OAuth authorizationCode/clientCredentials/PKCE/refreshUrl/scopes
- bearerFormat JWT issuer/audience/JWKS/signature/exp validation
- API key name and location: header/query/cookie
- OpenAPI YAML/JSON examples
- 401/403, WWW-Authenticate, invalid_token, insufficient_scope
- least privilege and scope minimization
- credential rotation, revocation, expiration, rollover
- HTTPS/TLS/mTLS requirements
- Swagger UI, Redoc, generated SDK, developer portal consistency
- Spectral/OpenAPI CI linting and contract tests
- security/platform ownership

## CI

```bash
api-openapi-security-scheme-doctor docs/openapi-auth.md --min-score 85
```

## License

MIT
