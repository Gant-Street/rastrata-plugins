import { readFileSync } from "node:fs";

const SLUG = /^[a-z][a-z0-9-]{1,30}[a-z0-9]$/;
const SEMVER = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;
const HOST = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/;
const AUTH_KINDS = new Set(["api_key", "oauth2", "file", "none"]);
const ROLE_KINDS = new Set(["asset", "liability", "equity", "income", "expense"]);

const doc = JSON.parse(readFileSync("registry.json", "utf8")) as {
  version: number;
  plugins: {
    id: string;
    version: string;
    name: string;
    description: string;
    tier: string;
    manifest: {
      id: string;
      version: string;
      name: string;
      description: string;
      domains: string[];
      authKind: string;
      roles?: { key: string; label: string; kind: string; required: boolean }[];
      clearing?: { role: string; windowDays?: number };
    };
  }[];
};

if (doc.version !== 1 || !Array.isArray(doc.plugins)) {
  throw new Error("registry.json must have version: 1 and a plugins array");
}

const seen = new Set<string>();
for (const entry of doc.plugins) {
  if (!SLUG.test(entry.id)) throw new Error(`Invalid id: ${entry.id}`);
  if (seen.has(entry.id)) throw new Error(`Duplicate id: ${entry.id}`);
  seen.add(entry.id);
  if (!SEMVER.test(entry.version)) throw new Error(`Invalid version for ${entry.id}`);
  if (entry.tier !== "official" && entry.tier !== "community") {
    throw new Error(`Invalid tier for ${entry.id}: ${entry.tier}`);
  }
  const m = entry.manifest;
  if (!m || m.id !== entry.id || m.version !== entry.version) {
    throw new Error(`Manifest id/version mismatch for ${entry.id}`);
  }
  if (!AUTH_KINDS.has(m.authKind)) throw new Error(`Invalid authKind for ${entry.id}`);
  if (!Array.isArray(m.domains)) throw new Error(`domains must be an array for ${entry.id}`);
  for (const host of m.domains) {
    if (!HOST.test(host)) throw new Error(`Invalid outbound host ${host} in ${entry.id}`);
  }
  const roleKeys = new Set<string>();
  for (const r of m.roles ?? []) {
    if (!r.key || !r.label || !ROLE_KINDS.has(r.kind)) {
      throw new Error(`Invalid role ${r.key} in ${entry.id}`);
    }
    roleKeys.add(r.key);
  }
  if (m.clearing && !roleKeys.has(m.clearing.role)) {
    throw new Error(`Clearing role ${m.clearing.role} not declared in ${entry.id}`);
  }
}

console.log(`Verified ${doc.plugins.length} plugin(s) in registry.json`);
