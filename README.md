# dn_s_ai

Thai slides for the LLM API course, 85 Parts, one per lesson of
[dn_l_ai](https://github.com/ArrayaWongsaita/dn_l_ai) (branch `solutions`).

Live: https://arrayawongsaita.github.io/dn_s_ai/

## Run locally

```bash
pnpm install
pnpm run dev      # http://localhost:5173
pnpm run build    # static site in dist/
```

Slides live in `src/parts/part-NN.tsx` (with `part-NN.data.ts` for code listings and outputs) and drawings in `src/visuals/part-NN.tsx`.

## Deploy

The `gh-pages` branch holds the built `dist/`. To publish a new build:

```bash
pnpm run build
npx gh-pages -d dist --dotfiles   # or copy dist/ to the gh-pages branch by hand
```
