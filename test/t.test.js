import test from 'node:test'; import assert from 'node:assert/strict'; import cosine, { dot, normalize, topK, euclidean, mean, distance } from '../index.js';
test('basic', () => { assert.equal(cosine([1, 0], [1, 0]), 1); assert.equal(cosine([1, 0], [0, 1]), 0); assert.ok(Math.abs(cosine([1, 1], [-1, -1]) + 1) < 1e-12); });
test('zero vector', () => assert.equal(cosine([0, 0], [1, 1]), 0));
test('mismatch', () => assert.throws(() => cosine([1], [1, 2]), /length mismatch/));
test('dot/normalize', () => { assert.equal(dot([1, 2], [3, 4]), 11); assert.deepEqual(normalize([3, 4]), [0.6, 0.8]); });
test('topK objects', () => { const docs = [{ id: 'a', vector: [1, 0] }, { id: 'b', vector: [0.9, 0.1] }, { id: 'c', vector: [0, 1] }]; const r = topK([1, 0], docs, 2); assert.deepEqual(r.map((x) => x.item.id), ['a', 'b']); });
test('topK minScore', () => assert.equal(topK([1, 0], [[0, 1], [1, 0]], 5, { minScore: 0.5 }).length, 1));
test('euclid/mean/distance', () => { assert.equal(euclidean([0, 0], [3, 4]), 5); assert.deepEqual(mean([[1, 2], [3, 4]]), [2, 3]); assert.equal(distance([1, 0], [1, 0]), 0); });
