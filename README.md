# HackerOne MCP Server

> **Disclaimer:** This is an unofficial, community-built project. It is not affiliated with, endorsed by, or maintained by HackerOne. "HackerOne" is a trademark of HackerOne, Inc. This project integrates with the documented Hacker API and Customer API.

MCP server for HackerOne's documented Hacker and Customer APIs. It registers the 21 Hacker API operations and generates tools for every operation in the published Customer OpenAPI document, alongside convenience tools for report search and analysis. The full, build-generated operation-to-tool mapping is in [`public/tool-catalog.md`](public/tool-catalog.md) and is also served at [`/tool-catalog.md`](https://hackeronemcpserver.vercel.app/tool-catalog.md).

Customer API operations require an account and API token with the corresponding Customer API permissions. Having a HackerOne account or a Hacker API token alone does not grant Customer or organization access; HackerOne will reject unauthorized operations.

## Production endpoint

```text
https://hackeronemcpserver.vercel.app/api/mcp
```

Health check:

```text
https://hackeronemcpserver.vercel.app/api/health
```

## ChatGPT authentication

The hosted MCP implements OAuth 2.1 authorization-code flow with PKCE for ChatGPT.

Discovery endpoints:

```text
https://hackeronemcpserver.vercel.app/.well-known/oauth-protected-resource
https://hackeronemcpserver.vercel.app/.well-known/oauth-authorization-server
```

When ChatGPT connects, the server returns an OAuth Bearer challenge. ChatGPT opens the HackerOne authorization page, where you enter your HackerOne username and API token. The server verifies those credentials directly with HackerOne.

The HackerOne API token is not committed to GitHub and is not returned to ChatGPT. Authorization codes, access tokens, refresh tokens, and their HackerOne credential mappings are stored server-side in Vercel Runtime Cache. ChatGPT receives opaque random OAuth tokens.

The OAuth implementation supports:

- Authorization code flow
- PKCE with `S256`
- Client ID Metadata Documents (CIMD)
- Stable ChatGPT client ID `https://chatgpt.com/oauth/client.json`
- Stable ChatGPT redirect URI `https://chatgpt.com/connector_platform_oauth_redirect`
- RFC 8707 `resource` binding
- RFC 9207 authorization response issuer identification
- Access-token expiration and refresh-token rotation

HTTP Basic auth remains available for non-ChatGPT clients and backwards compatibility.

## Add to ChatGPT

Create a personal/custom plugin using this MCP URL:

```text
https://hackeronemcpserver.vercel.app/api/mcp
```

Let ChatGPT discover the OAuth configuration from the server. When the authorization window opens:

1. Enter your HackerOne username.
2. Enter your HackerOne API token.
3. Select **Verify & authorize ChatGPT**.
4. ChatGPT exchanges the authorization code using PKCE and then uses the resulting Bearer token for MCP requests.

No HackerOne API token needs to be pasted into ChatGPT's plugin configuration.

## Deploy your own copy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FNightVibes33%2Fhackerone-mcp-server&project-name=hackerone-mcp-server&repository-name=hackerone-mcp-server)

The project is configured for Next.js on Vercel and pins its Functions to `iad1` so the regional OAuth Runtime Cache is shared consistently by the authorization, token, and MCP handlers.

## Local stdio setup

### 1. Get a HackerOne API token

Create an API token in HackerOne account settings.

### 2. Install and build the CLI

```bash
git clone https://github.com/NightVibes33/hackerone-mcp-server.git
cd hackerone-mcp-server
npm install
npm run build:cli
```

### 3. Add to an stdio MCP client

Set:

```text
H1_USERNAME=your-hackerone-username
H1_API_TOKEN=your-hackerone-api-token
```

Then launch:

```bash
node dist/index.js
```

## Tools

The tables below list the hand-written convenience tools. The complete catalog of all generated Customer API operations and exact Hacker API operation names is [available here](public/tool-catalog.md).

### Read

| Tool | Description |
|------|-------------|
| `search_reports` | Search and filter your reports by keyword, program, severity, or state |
| `get_report` | Get full report details including CVSS vector, bounty amounts, and attachments |
| `get_report_with_conversation` | Get a report with its triage conversation thread |
| `get_report_activities` | Get activity timeline including comments, state changes, and bounties |
| `list_programs` | List bug bounty programs you have access to |
| `get_program_details` | Get policy, response metrics, bounty settings, and an explicit unknown status when Signal/trial-report eligibility is not exposed |
| `get_program_scope` | Get in-scope assets for a program |
| `get_program_scope_exclusions` | Get report categories explicitly excluded from rewards |
| `get_program_weaknesses` | Get accepted CWE/weakness types for a program |
| `get_earnings` | Get bounty earnings history |
| `get_payouts` | Get payout history and status |
| `get_hacker_profile` | Verify identity and return report-level reputation, Signal, and Impact when available, with clear data-source and eligibility limitations |
| `get_balance` | Get current unpaid bounty balance |
| `analyze_report_patterns` | Analyze severity, state, program, and weakness patterns |
| `search_disclosed_reports` | Search publicly disclosed HackerOne reports |
| `list_report_intents` | List Report Assistant draft intents |
| `get_report_intent` | Get a Report Assistant draft intent |
| `list_report_intent_attachments` | List draft-intent attachments |

### Write

| Tool | Description |
|------|-------------|
| `submit_report` | Submit a new vulnerability report |
| `create_report_intent` | Create a Report Assistant draft when the program enables Report Assistant |
| `update_report_intent` | Update a Report Assistant draft |
| `submit_report_intent` | Submit a ready Report Assistant draft |
| `delete_report_intent` | Delete a Report Assistant draft |
| `upload_report_intent_attachments` | Upload base64-encoded files to a draft intent |
| `delete_report_intent_attachment` | Delete a draft-intent attachment |

## API compatibility

This repository syncs HackerOne's published Customer OpenAPI document before development and production builds. All operations in that document are exposed as Customer API MCP tools; valid additions and the public tool catalog are picked up automatically. Builds stop for unsupported OpenAPI contracts or if the live spec falls below the 152-operation reviewed baseline, so removals get reviewed instead of silently disappearing. The 21 Hacker API operations are checked against the Hacker Resources surface.

- Customer API tools are generated from HackerOne's current published OpenAPI document, including the activity type filter, report relationships, and activity relationship fields.
- Hacker API report output preserves raw attributes and relationships alongside convenience fields, including linked assets and report-level user metrics when present.
- The exact Hacker API create-report tool supports `attachment_ids` for previously uploaded attachments.
- Customer API errors preserve HackerOne's status, response body, request ID, and rate-limit details. `403` responses are kept distinct from authentication failures when HackerOne supplies plan or permission details.
- The live operation catalog is generated at build time from the published Customer API OpenAPI specification and the checked-in Hacker API operation definitions. It is served publicly at `/tool-catalog.md` and lists tool names, HTTP methods, paths, and Customer API summaries.
- MCP tool-call arguments are limited to 10,000 combined array elements/object fields. The remote endpoint matches Vercel's 4.5 MB default request cap. It raises this to 20 MiB when `VERCEL_SUPPORT_LARGE_REQUEST_BODY=1` is enabled on a Vercel plan with Performance 4 GB memory. Base64-encoded file uploads have less room than the JSON body cap.
- `severity_rating` may be required by the destination program. The MCP returns HackerOne's response when program-specific submission requirements reject a request.
- The documented Hacker API does not expose a standalone current-profile endpoint, a user's remaining shared trial reports, or each program's Signal requirement. `get_hacker_profile` reports metrics only when a report's reporter relationship provides them; submission eligibility stays `unknown` unless the live program page confirms it.
- The Hacker API does not accept program-specific required custom-field values on `POST /hackers/reports`. The MCP detects that rejection and returns the required field names instead of a generic error.
- Report Intents only work for programs that have HackerOne Report Assistant enabled.
## Security model

- Remote ChatGPT access uses OAuth 2.1 + PKCE.
- OAuth bearer and refresh tokens are random opaque values.
- HackerOne credentials remain in server-side Runtime Cache while a grant is active.
- Authorization codes are short-lived and consumed after a successful PKCE exchange.
- Refresh tokens rotate when used.
- OAuth tokens are bound to the MCP resource and the ChatGPT client ID.
- Direct Basic auth is retained only for compatible non-ChatGPT clients.
- The local stdio mode reads HackerOne credentials from environment variables.

## License

MIT
