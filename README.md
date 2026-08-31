# IPO Library

An editorial site cataloging IPO write-ups: a searchable, filterable index of
companies going public, and a long-form reading page for each one.

Implements the "IPO library site — final screens" wireframes:

- **Index** (`/`) — card grid with search, sector filter (chips + dropdown),
  sort, and pagination via "Load more".
- **Detail** (`/ipo/:slug`) — headline, standfirst, cover art, a
  scroll-driven reading progress bar, a sticky table of contents that
  highlights the section in view, a pull quote, an email capture block, and
  "Read next" recommendations.

## Stack

Vite + React + TypeScript, React Router for the two routes, plain CSS (no
framework) matching the wireframes' warm off-white / serif / coral-accent
palette.

## Development

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check and build for production
```

Sample data for nine fictional IPOs lives in `src/data/ipos.ts` — swap in
real content there.
