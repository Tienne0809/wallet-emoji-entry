// One Emoji for Your Wallet Today — entry program.
//
// Writes exactly one emoji, and nothing else, to /output/entry.txt.
// The emoji is U+1FAE0 MELTING FACE: the wallet is melting away —
// the funniest, most painfully accurate wallet mood there is, and
// one every trader reads instantly.
//
// Deterministic by construction: a constant string, no clock, no
// randomness, no network, no environment input. Every run writes
// exactly the same 4 bytes — no trailing newline, no extra text,
// so the entry is one emoji and nothing else, as the brief demands.
import { mkdirSync, writeFileSync } from "node:fs";

const EMOJI = "🫠"; // U+1FAE0 MELTING FACE — the wallet melts away.

// The gate allows 1–280 UTF-8 characters; a lone emoji is 1 character,
// 4 bytes, the smallest an entry can be — which also wins the
// size tie-break against any longer text.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");
