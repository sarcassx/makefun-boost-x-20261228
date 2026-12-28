// Boost X entry program.
//
// The scored artefact is POSTS.json in the repository root: up to four public
// X posts, each quoting a different make.fun pool post. This program's only
// job at grading time is to validate that list and place a normalised copy in
// the output directory, byte-identical on every run.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

interface PostsFile {
  posts: string[];
}

function fail(message: string): never {
  console.error(`boost-x: ${message}`);
  process.exit(1);
}

function readPostsFile(path: string): PostsFile {
  let raw: string;
  try {
    raw = readFileSync(path, 'utf8');
  } catch {
    fail(`cannot read ${path}`);
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw!);
  } catch {
    fail('POSTS.json is not valid JSON');
  }
  if (typeof parsed !== 'object' || parsed === null || !('posts' in parsed)) {
    fail('POSTS.json must be an object with a "posts" list');
  }
  const posts = (parsed as { posts: unknown }).posts;
  if (!Array.isArray(posts) || posts.some((p) => typeof p !== 'string')) {
    fail('"posts" must be a list of strings');
  }
  return { posts: posts as string[] };
}

const STATUS_URL = /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)(?:[/?#].*)?$/;

function normalisePost(url: string): string {
  const match = STATUS_URL.exec(url.trim());
  if (!match) fail(`not an X status URL: ${url}`);
  const [, handle, id] = match!;
  return `https://x.com/${handle}/status/${id}`;
}

function main(): void {
  const { posts } = readPostsFile(join(botDir, 'POSTS.json'));
  if (posts.length === 0) fail('POSTS.json names no posts');
  if (posts.length > 4) fail(`POSTS.json names ${posts.length} posts, at most 4 allowed`);

  const normalised = posts.map(normalisePost);
  const handles = new Set(normalised.map((u) => u.split('/')[3]!.toLowerCase()));
  if (handles.size !== 1) fail('all posts must come from one X account');

  // The same post named twice (in any URL form) is one post. Keep the first
  // occurrence so the output order always matches the repository list.
  const seenIds = new Set<string>();
  const unique = normalised.filter((url) => {
    const id = url.split('/')[5]!;
    if (seenIds.has(id)) return false;
    seenIds.add(id);
    return true;
  });

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, 'POSTS.json'), `${JSON.stringify({ posts: unique })}\n`);
}

main();
