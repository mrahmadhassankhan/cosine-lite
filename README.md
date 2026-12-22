# cosine-lite

Cosine similarity, dot product, normalize and top-K search for embedding vectors. Zero dependencies.

Zero dependencies. ESM, with TypeScript types. Node 18+.

```sh
npm install cosine-lite
```

## Usage

```js
import cosine, { topK, normalize } from "cosine-lite";

cosine([1, 0], [0.9, 0.1]);                       // 0.99
topK(queryVector, docs, 3);                       // [{ item, index, score }, ...] best first
// docs can be vectors or objects with .vector / .embedding (or pass { get: d => d.myField })
```

## License

MIT, by Ahmad Hassan Khan (Hassan AI Labs).
