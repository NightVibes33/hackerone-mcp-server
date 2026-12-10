import fs from "node:fs/promises";

const SPEC_URL = "https://hackerone.com/api-docs/v1/customers/swagger.json";
// HackerOne may add operations without a version bump. Keep the currently
// reviewed surface as a removal guard, while allowing additive API growth.
const REVIEWED_OPERATION_BASELINE = 152;
const OUT = new URL("../src/customer-openapi.generated.ts", import.meta.url);
const CATALOG_OUT = new URL("../public/tool-catalog.md", import.meta.url);

const res = await fetch(SPEC_URL, { headers: { accept: "application/json", "user-agent": "hackerone-mcp-server-openapi-sync/3.0" } });
if (!res.ok) throw new Error(`Failed to fetch HackerOne Customer OpenAPI: ${res.status} ${res.statusText}`);
const spec = await res.json();
if (!String(spec.openapi || "").startsWith("3.")) throw new Error(`Expected OpenAPI 3.x, got ${spec.openapi}`);

function resolveRef(value) {
  if (!value?.$ref) return value;
  const parts = value.$ref.replace(/^#\//, "").split("/");
  let cur = spec;
  for (const part of parts) cur = cur?.[part];
  if (cur === undefined) throw new Error(`Unresolvable OpenAPI reference: ${value.$ref}`);
  return cur;
}

function assertOperationContract(method, path, operation) {
  const parameters = [...(spec.paths?.[path]?.parameters || []), ...(operation.parameters || [])]
    .map(resolveRef);
  for (const parameter of parameters) {
    if (!parameter?.name) throw new Error(`Unnamed parameter on ${method.toUpperCase()} ${path}`);
    if (!["path", "query"].includes(parameter.in)) {
      throw new Error(`Unsupported parameter location "${parameter.in}" on ${method.toUpperCase()} ${path}`);
    }
    if (parameter.content && Object.keys(parameter.content).length !== 1) {
      throw new Error(`Ambiguous parameter media types for ${parameter.name} on ${method.toUpperCase()} ${path}`);
    }
  }

  if (operation.requestBody) {
    const requestBody = resolveRef(operation.requestBody);
    const supported = ["application/json", "multipart/form-data"].filter((type) => requestBody?.content?.[type]);
    if (supported.length !== 1) {
      throw new Error(`Expected exactly one supported request media type on ${method.toUpperCase()} ${path}, found ${supported.length}`);
    }
  }

  const successResponses = Object.entries(operation.responses || {})
    .filter(([status]) => /^2\d\d$/.test(status))
    .map(([, response]) => resolveRef(response));
  if (successResponses.length === 0) {
    throw new Error(`Missing documented successful response on ${method.toUpperCase()} ${path}`);
  }
  for (const response of successResponses) {
    for (const media of Object.values(response?.content || {})) {
      if (media?.schema) resolveRef(media.schema);
    }
  }
}

const methods = new Set(["get","post","put","patch","delete"]);
let operations = 0;
for (const [path, item] of Object.entries(spec.paths || {})) {
  for (const key of Object.keys(item || {})) {
    if (!methods.has(key)) continue;
    operations++;
    assertOperationContract(key, path, item[key]);
  }
}
if (operations < REVIEWED_OPERATION_BASELINE) {
  throw new Error(`HackerOne Customer OpenAPI operation removal detected: reviewed baseline is ${REVIEWED_OPERATION_BASELINE}, received ${operations}. Review the live docs before deployment.`);
}

const requiredCanonicalOperations = [
  ["post", "/reports/{id}/severities"],
  ["post", "/reports/{id}/state_changes"],
  ["post", "/reports/{id}/issue_tracker_reference_id"],
  ["put", "/programs/{program_id}/swag/{id}"],
];
for (const [method, path] of requiredCanonicalOperations) {
  if (!spec.paths?.[path]?.[method]) {
    throw new Error(`HackerOne Customer API canonical operation missing from published OpenAPI: ${method.toUpperCase()} ${path}`);
  }
}

const source = `// GENERATED from HackerOne's published Customer OpenAPI 3.x document.
// Source: ${SPEC_URL}
// Do not hand-edit. npm build refreshes and validates this live operation set.
export const CUSTOMER_OPENAPI_SPEC: any = ${JSON.stringify(spec, null, 2)};
export const CUSTOMER_OPENAPI_OPERATION_COUNT = ${operations};
`;
await fs.writeFile(OUT, source);
console.log(`Generated ${operations} HackerOne Customer API operations -> ${OUT.pathname}`);

// Keep the published tool inventory in sync with both documented API surfaces.
const hackerExactSource = await fs.readFile(new URL("../src/hacker-exact-tools.ts", import.meta.url), "utf8");
const hackerTools = [...hackerExactSource.matchAll(/register\("(hacker_[^"]+)"\s*,\s*"([^"]+)"/g)]
  .map(([, name, operation]) => ({ name, operation }));
if (hackerTools.length !== 21) {
  throw new Error(`Expected 21 documented Hacker API operations, found ${hackerTools.length}; review the live Hacker Resources before deployment.`);
}
const customerTools = [];
for (const [path, item] of Object.entries(spec.paths || {})) {
  for (const method of methods) {
    const operation = item?.[method];
    if (!operation) continue;
    const slug = path.replace(/[{}]/g, "").replace(/[^a-zA-Z0-9]+/g, "_").replace(/^_|_$/g, "").toLowerCase();
    const name = `customer_${method}_${slug}`.slice(0, 120);
    customerTools.push({ name, operation: `${method.toUpperCase()} ${path}`, summary: operation.summary || "" });
  }
}
const helperTools = [
  ["search_reports", "Search and filter Hacker API reports"],
  ["get_report", "Get enriched Hacker API report details"],
  ["get_report_with_conversation", "Get a report and its conversation"],
  ["get_report_activities", "Get report activity timeline"],
  ["list_programs", "List accessible programs"],
  ["get_program_details", "Get program policy and response details"],
  ["get_program_scope", "Get program scope"],
  ["get_program_scope_exclusions", "Get scope exclusions"],
  ["get_program_weaknesses", "Get accepted weaknesses"],
  ["get_earnings", "Get earnings history"],
  ["get_payouts", "Get payout history"],
  ["get_hacker_profile", "Get available hacker identity and reputation metrics"],
  ["get_balance", "Get unpaid bounty balance"],
  ["analyze_report_patterns", "Analyze report outcomes and trends"],
  ["search_disclosed_reports", "Search public disclosed reports"],
  ["list_report_intents", "List Report Assistant drafts"],
  ["get_report_intent", "Get a Report Assistant draft"],
  ["list_report_intent_attachments", "List draft attachments"],
  ["submit_report", "Submit a report through the Hacker API"],
  ["create_report_intent", "Create a Report Assistant draft"],
  ["update_report_intent", "Update a Report Assistant draft"],
  ["submit_report_intent", "Submit a ready Report Assistant draft"],
  ["delete_report_intent", "Delete a Report Assistant draft"],
  ["upload_report_intent_attachments", "Upload draft attachments"],
  ["delete_report_intent_attachment", "Delete a draft attachment"],
];
const inventory = [
  "# Complete MCP tool catalog",
  "",
  `Generated from HackerOne's published API documentation during build. Counts: ${hackerTools.length} Hacker API operations, ${customerTools.length} Customer API operations, and ${helperTools.length} convenience tools.`,
  "",
  "Customer API operations use the configured HackerOne API credentials and only work when that account/token has the required Customer API permissions. The MCP does not grant program or organization access.",
  "",
  "## Hacker API operations",
  "",
  "| MCP tool | API operation |",
  "|---|---|",
  ...hackerTools.map((tool) => `| \`${tool.name}\` | \`${tool.operation}\` |`),
  "",
  "## Customer API operations",
  "",
  "| MCP tool | API operation | Description |",
  "|---|---|---|",
  ...customerTools.map((tool) => `| \`${tool.name}\` | \`${tool.operation}\` | ${String(tool.summary).replaceAll("|", "\\|").replaceAll("\n", " ")} |`),
  "",
  "## Convenience tools",
  "",
  "| MCP tool | Description |",
  "|---|---|",
  ...helperTools.map(([name, description]) => `| \`${name}\` | ${description} |`),
  "",
].join("\n");
await fs.mkdir(new URL("../public/", import.meta.url), { recursive: true });
await fs.writeFile(CATALOG_OUT, inventory);
console.log(`Generated complete ${hackerTools.length + customerTools.length + helperTools.length}-tool catalog -> ${CATALOG_OUT.pathname}`);
