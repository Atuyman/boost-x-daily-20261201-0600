// Entry for make.fun's boost-x-daily-20261201-0600 bounty (Node 22, standard library only).
//
// The entry is the posts themselves: up to 4 posts of your own on X, all from one
// public account, each quoting (or replying directly to) a different one of
// make.fun's newest posts on x.com/makefunai, each carrying make.fun or @makefunai
// and your play code in its own words. This program only copies POSTS.json from
// the repository root to /output/POSTS.json and exits 0. The house reads POSTS.json
// from the repository and the posts' reposts, quotes and likes from X; nothing
// this program writes is scored.
//
// POSTS.json holds the addresses of the posts, {"posts": [...]}. Replace the
// placeholder with your own posts' addresses before submitting.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
