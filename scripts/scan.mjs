// Pre-publish scan: fail if anything secret-shaped or production-shaped
// is present. Run before every publish:  node scripts/scan.mjs
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const skipDirs = new Set([".git", "node_modules", ".wrangler"]);

const patterns = [
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, "private key"],
  [/\bAKIA[0-9A-Z]{16}\b/, "AWS access key id"],
  [/\bghp_[A-Za-z0-9]{20,}\b/, "GitHub token"],
  [/\bgithub_pat_[A-Za-z0-9_]{20,}\b/, "GitHub fine-grained token"],
  [/\bsk-[A-Za-z0-9]{20,}\b/, "API secret key"],
  [/0x4AAAA[A-Za-z0-9_-]+/, "captcha site key shape"],
  [/\b6L[ef][A-Za-z0-9_-]{30,}\b/, "reCAPTCHA key shape"],
  // Long hex strings are usually account/namespace identifiers.
  [/\b[0-9a-f]{32}\b/, "32-hex identifier"],
  [/\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/, "UUID"],
  [/(?:password|secret|token)\s*[:=]\s*["'][^"']{8,}["']/i, "hardcoded credential"],
];

let failures = 0;
function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (skipDirs.has(name)) continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else {
      // The scanner itself contains the shapes it searches for.
      if (relative(root, path) === "scripts/scan.mjs") continue;
      // Lines explicitly marked test-only are fixtures, not credentials.
      const text = readFileSync(path, "utf8")
        .split("\n")
        .filter((line) => !line.includes("test-only"))
        .join("\n");
      for (const [re, label] of patterns) {
        if (re.test(text)) {
          console.error(`FAIL ${relative(root, path)}: ${label}`);
          failures++;
        }
      }
    }
  }
}
walk(root);
if (failures) {
  console.error(`scan: ${failures} finding(s) — do not publish`);
  process.exit(1);
}
console.log("scan: clean");
