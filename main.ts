import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const posts = (JSON.parse(readFileSync("POSTS.json", "utf8")) as { posts: string[] }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must list 1 to 4 posts");
}
if (new Set(posts).size !== posts.length) throw new Error("duplicate post");
for (const p of posts) if (!p.startsWith("https://x.com/")) throw new Error("bad url");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/POSTS.json", JSON.stringify(posts) + "\n", "utf8");
