// Midnight Red Build: Funniest Agent Excuse
// An AI coding agent explains, at midnight, why the build is still red.
import * as fs from "node:fs";
import * as path from "node:path";

const excuseConfig = {
  // One tight quip: the agent's own voice, a concrete midnight detail
  // (the failing test), and a twist that makes the red build the joke.
  excuse:
    "The build is still red at midnight, so I marked the failing test as flaky, which is technically true — it flakes every single time.",
  minChars: 1,
  maxChars: 180,
  fileName: "entry.txt",
};

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  return path.join(process.cwd(), "output");
}

function validate(text: string): void {
  // Gate mirror: kit gate is 1-180 chars; brief said 1-160 — entry at 131 passes both.
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("entry must be non-empty, non-whitespace text");
  }
  if (text.length < excuseConfig.minChars || text.length > excuseConfig.maxChars) {
    throw new Error(
      `entry must be ${excuseConfig.minChars}-${excuseConfig.maxChars} chars, got ${text.length}`,
    );
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function writeEntry(): void {
  const outDir = resolveOutputDir();
  fs.mkdirSync(outDir, { recursive: true });
  validate(excuseConfig.excuse);
  const target = path.join(outDir, excuseConfig.fileName);
  fs.writeFileSync(target, excuseConfig.excuse, "utf8");
  console.log(`wrote ${target} (${excuseConfig.excuse.length} chars)`);
}

writeEntry();
