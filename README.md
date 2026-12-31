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
- Route methods, paths, controller return types and response DTOs were inspected from the backend source in [LNCT-Unix/Upskilling-Platform-v2.0](https://github.com/LNCT-Unix/Upskilling-Platform-v2.0).
- The API Explorer displays the documented HTTP status, response schema/type and a JSON body example for each route. Example values are placeholders; field names and nested DTO structures are taken from source where available.
- Endpoints returning `204 No Content` correctly show no response body. `POST /api/code-verification/verify` is documented as `501 Not Implemented`, matching its current backend stub.
- Where a controller returns a raw JSON string, dynamic map, or service-generated document whose complete shape is not declared by a DTO, the catalogue labels that limitation rather than claiming an invented schema.
- Frontend mapping identifies the product area and source location associated with each route. Internal service routes are labelled by their corresponding frontend feature; this does not imply that the browser calls the internal service directly.
- This is a static catalogue. It does not call backend APIs or send live requests.

Update endpoint records in `src/apis.js`.
