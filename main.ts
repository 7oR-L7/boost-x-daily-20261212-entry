import { readFileSync } from "node:fs";

const data = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"));
const posts = data.posts;
if (!Array.isArray(posts) || posts.length !== 4) throw new Error("need exactly 4 posts");
const ids = new Set();
for (const p of posts) {
  if (!/^https:\/\/x\.com\/1509239629qqco1\/status\/\d+$/.test(p.url)) throw new Error("bad url " + p.url);
  const id = p.url.split("/").pop();
  if (ids.has(id)) throw new Error("duplicate post " + id);
  ids.add(id);
  if (!p.text.includes("makefun-geranium-pancake-hockey")) throw new Error("missing play code");
  if (!p.text.includes("@makefunai") && !p.text.includes("make.fun")) throw new Error("missing mention");
}
console.log("validated 4 boost posts for", data.slug);
// posts must be chronological by snowflake id, reject out-of-order lists
const sorted = [...ids].sort();
if ([...ids].join() !== sorted.join()) throw new Error("posts not in time order");
