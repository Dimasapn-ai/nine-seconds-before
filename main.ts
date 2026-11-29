// nine-seconds-before — make.fun program/v1 entry
//
// The deliverable of this bounty lives on X: a short vertical video about
// the final seconds before a contest closes, posted natively with its
// address recorded in POST.json next to this file. The grader only needs
// one thing from this program: carry POST.json, byte for byte, from the
// repository directory into the output directory. The house then reads
// the post itself and writes its own counts beside it; nothing computed
// here could (or should) influence that reading.
//
// Design notes:
// - Standard library only, no network, no clock, no randomness: two runs
//   must produce identical bytes.
// - The copy is verbatim. We parse a *separate* in-memory copy purely to
//   fail loudly on a malformed file, so a broken entry surfaces here
//   instead of silently shipping garbage to the gate.
// - Paths come from the harness contract: MAKEFUN_BOT_DIR names the
//   repository checkout, MAKEFUN_OUTPUT_DIR names /output. Both fall
//   back to the working directory / ./out for local runs.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const MAX_POST_BYTES = 16384;

// An X post address: x.com or twitter.com (optionally www./mobile.),
// a handle of word characters, /status/, and a digits-only id. The
// house also reads the /i/web/status/<id> form, which carries no
// handle, so that shape is allowed too. A query or fragment after the
// id is tolerated by the house, so we allow it.
const POST_URL_PATTERN =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:[A-Za-z0-9_]+\/status\/\d+|i\/web\/status\/\d+)(?:[?#].*)?$/;

function resolveDirs(): { botDir: string; outDir: string } {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(botDir, "out");
  return { botDir, outDir };
}

function loadPostBytes(botDir: string): Buffer {
  const raw = readFileSync(join(botDir, "POST.json"));
  if (raw.length === 0 || raw.length > MAX_POST_BYTES) {
    throw new Error(`POST.json size ${raw.length} outside 1..${MAX_POST_BYTES}`);
  }
  return raw;
}

function assertPostShape(raw: Buffer): void {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw.toString("utf8"));
  } catch {
    throw new Error("POST.json is not valid JSON");
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new Error("POST.json must be a JSON object");
  }
  const url = (parsed as { url?: unknown }).url;
  if (typeof url !== "string" || !POST_URL_PATTERN.test(url)) {
    throw new Error("POST.json url is not an X post address");
  }
}

function main(): void {
  const { botDir, outDir } = resolveDirs();
  const raw = loadPostBytes(botDir);
  assertPostShape(raw);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "POST.json"), raw);
}

main();
