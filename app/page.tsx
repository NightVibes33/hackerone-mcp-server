export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "2rem",
        fontFamily:
          'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace',
        background: "#0a0a0a",
        color: "#f5f5f5",
      }}
    >
      <section style={{ maxWidth: 760, width: "100%" }}>
        <p style={{ color: "#22c55e", fontWeight: 700 }}>● ONLINE</p>
        <h1 style={{ fontSize: "clamp(2rem, 8vw, 4.5rem)", margin: "0 0 1rem" }}>
          HackerOne MCP Server
        </h1>
        <p style={{ lineHeight: 1.7, color: "#bdbdbd" }}>
          ChatGPT-compatible Streamable HTTP MCP transport:
        </p>
        <pre
          style={{
            overflowX: "auto",
            padding: "1rem",
            border: "1px solid #2b2b2b",
            borderRadius: 12,
            background: "#111",
          }}
        >
          /api/mcp
        </pre>
        <p style={{ lineHeight: 1.7, color: "#bdbdbd" }}>
          Authentication: OAuth 2.1 authorization-code flow with PKCE. During
          account linking, HackerOne credentials are verified directly with
          HackerOne, kept server-side in Runtime Cache, and are never committed to this repository.
        </p>
        <h2 style={{ fontSize: "1.1rem", margin: "2rem 0 0.5rem" }}>
          Current API coverage
        </h2>
        <p style={{ lineHeight: 1.7, color: "#bdbdbd" }}>
          Customer API tools are generated from HackerOne&apos;s published OpenAPI document.
          Hacker API report output preserves documented attributes and relationships,
          including linked assets and newly returned activity relationships.
        </p>
        <h2 style={{ fontSize: "1.1rem", margin: "2rem 0 0.5rem" }}>
          Submission eligibility
        </h2>
        <p style={{ lineHeight: 1.7, color: "#bdbdbd" }}>
          HackerOne&apos;s documented API does not expose the shared trial-report balance
          or each program&apos;s Signal requirement. The MCP marks eligibility as unknown
          when these values are unavailable; confirm the live program page before relying on it.
        </p>
        <p style={{ lineHeight: 1.7, color: "#777" }}>
          OAuth metadata:{" "}
          <a href="/.well-known/oauth-protected-resource" style={{ color: "#60a5fa" }}>
            protected resource
          </a>
          {" · "}
          <a href="/.well-known/oauth-authorization-server" style={{ color: "#60a5fa" }}>
            authorization server
          </a>
          {" · "}
          <a href="/api/health" style={{ color: "#60a5fa" }}>
            health
          </a>
        </p>
      </section>
    </main>
  );
}
