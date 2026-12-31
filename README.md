# API Atlas

Standalone frontend-only API documentation dashboard for the Upskilling Platform.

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

## Catalogue scope and accuracy

- The catalogue contains **90 application API routes**: 80 Spring Boot controller mappings and 10 Express routes across the AI, code-execution and GitHub-verification services.
- Route methods and paths were inspected from the backend source in [LNCT-Unix/Upskilling-Platform-v2.0](https://github.com/LNCT-Unix/Upskilling-Platform-v2.0).
- Frontend mapping identifies the product area and source location associated with each route. Internal service routes are labelled by their corresponding frontend feature; this does not imply that the browser calls the internal service directly.
- Request and response examples are illustrative where exact DTO fields and validation have not been fully verified.
- This is a static catalogue. It does not call backend APIs or send live requests.

Update endpoint records in `src/apis.js`.
