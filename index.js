export function dot(a, b) { check(a, b); let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s; }
export function norm(a) { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * a[i]; return Math.sqrt(s); }
function check(a, b) { if (a.length !== b.length) throw new Error(`cosine-lite: length mismatch (${a.length} vs ${b.length})`); }
export function cosine(a, b) { const d = norm(a) * norm(b); return d === 0 ? 0 : dot(a, b) / d; }
export function normalize(a) { const n = norm(a); return n === 0 ? Array.from(a) : Array.from(a, (x) => x / n); }
export function distance(a, b) { return 1 - cosine(a, b); }
export function euclidean(a, b) { check(a, b); let s = 0; for (let i = 0; i < a.length; i++) { const d = a[i] - b[i]; s += d * d; } return Math.sqrt(s); }
// Rank items by similarity to a query vector. items: vectors, or objects with a vector (key via `get`).
export function topK(query, items, k = 5, { get = (x) => x.vector ?? x.embedding ?? x, minScore = -Infinity } = {}) {
  const out = [];
  items.forEach((item, index) => { const score = cosine(query, get(item)); if (score >= minScore) out.push({ item, index, score }); });
  return out.sort((x, y) => y.score - x.score).slice(0, k);
}
export function mean(vectors) { if (!vectors.length) return []; const r = new Array(vectors[0].length).fill(0); for (const v of vectors) for (let i = 0; i < r.length; i++) r[i] += v[i]; return r.map((x) => x / vectors.length); }
export default cosine;
