# Sebian Studio 2.0

Sebian Studio is a static Sebian-only application. The IDE is implemented in `index.seb` and modularized under `ide/`.

```sh
npm run dev
npm run build
npm run preview
npm test
```

The browser entrypoint is `index.html`. It loads `public/sebian-runtime.js` and fetches `index.seb`. There are no React or TypeScript application dependencies.
