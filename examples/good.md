# OpenAPI Security Scheme Standard

## Scope
This standard covers public API, admin API, internal endpoints, global security defaults, per-operation security overrides, anonymous endpoints, and generated SDK documentation.

## Auth Types
Use OAuth2 Bearer JWT for user and server integrations. Use API key auth only for legacy server-to-server clients. Use mutualTLS/mTLS for regulated tenants. Basic auth is deprecated. Cookie auth is internal web-only.

## OpenAPI Example

```yaml
openapi: 3.1.0
components:
  securitySchemes:
    OAuth2:
      type: oauth2
      flows:
        authorizationCode:
          authorizationUrl: https://auth.example/oauth/authorize
          tokenUrl: https://auth.example/oauth/token
          refreshUrl: https://auth.example/oauth/token
          scopes:
            orders:read: Read orders
            orders:write: Write orders
        clientCredentials:
          tokenUrl: https://auth.example/oauth/token
          scopes:
            admin:read: Read admin data
    BearerJWT:
      type: http
      scheme: bearer
      bearerFormat: JWT
    ApiKey:
      type: apiKey
      in: header
      name: X-API-Key
    MutualTLS:
      type: mutualTLS
security:
  - OAuth2: [orders:read]
paths:
  /v1/orders:
    get:
      security:
        - OAuth2: [orders:read]
        - BearerJWT: []
      responses:
        '401': { description: unauthorized invalid_token }
        '403': { description: forbidden insufficient_scope }
```

## Operation Security
Top-level `security:` applies globally. Per-operation security can narrow scopes, require admin permission, or explicitly set `security: []` for anonymous health endpoints. Least privilege and scope minimization require read-only scopes unless writes are needed.

## Token Validation and Errors
Bearer JWT validation requires issuer, audience, JWKS, `kid`, signature, `exp`, and token lifetime checks. API key location is header `X-API-Key`, not query string. Errors include 401, 403, `WWW-Authenticate`, `invalid_token`, and `insufficient_scope`.

## Rotation, Transport, Docs, and Tests
Credentials support rotation, revocation, expiration, key rollover, and token lifetime policy. HTTPS/TLS is required; mTLS certificates are documented where used. Swagger UI, Redoc, generated SDKs, client generation, and developer portal documentation must match the OpenAPI source.

Spectral lint, OpenAPI validate, CI automation, and contract tests block missing `securitySchemes` or unsafe anonymous operations. Owner: Security Platform with quarterly review and approval.
