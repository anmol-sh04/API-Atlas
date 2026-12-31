# API Atlas

Standalone frontend-only API documentation dashboard.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

Deploy to Vercel or Netlify with build command `npm run build` and output directory `dist`.

## Scope and accuracy

- This is a static catalogue. It does not call the backend or send live API requests.
- HTTP methods, route paths and controller names are based on Spring mapping annotations in [LNCT-Unix/Upskilling-Platform-v2.0](https://github.com/LNCT-Unix/Upskilling-Platform-v2.0).
- Request/response JSON is illustrative where DTO fields and validation have not been exhaustively verified.
- Frontend page/component/API-client mappings are deliberately marked **Not verified** until traced from React source; no mappings are guessed.

Update endpoint records in `src/apis.js`.


## Catalogue scope

The current catalogue documents 80 HTTP handler mappings across the backend controllers inspected in `LNCT-Unix/Upskilling-Platform-v2.0`. Frontend mapping groups endpoints by the corresponding product area and source location. Some endpoints may not currently have a direct frontend call site; confirm integration in the frontend before relying on a mapping as proof of usage.
