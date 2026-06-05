# Playground Hub Microfrontends

This workspace contains five separate Vite + React + TypeScript apps wired together with `@originjs/vite-plugin-federation`.

## Remote Applications
- [phub-admin](https://github.com/playground-hub-microfrontend/phub-admin)
- [phub-subscription](https://github.com/playground-hub-microfrontend/phub-subscription)
- [phub-macro](https://github.com/playground-hub-microfrontend/phub-macro)
- [phub-secret-garden](https://github.com/playground-hub-microfrontend/phub-secret-garden)

## Projects

- `phub-container` - host shell on port `5000`
- `phub-admin` - admin remote on port `5001`
- `phub-subscription` - subscription remote on port `5002`
- `phub-macro` - macro remote on port `5003`
- `phub-secret-garden` - gated premium remote on port `5004`

## Install

Run once per project:

```bash
npm install --prefix phub-container
npm install --prefix phub-admin
npm install --prefix phub-subscription
npm install --prefix phub-macro
npm install --prefix phub-secret-garden
```

## Integrated Local Run

Build the remotes first so each `assets/remoteEntry.js` is available:

```bash
npm run build --prefix phub-admin
npm run build --prefix phub-subscription
npm run build --prefix phub-macro
npm run build --prefix phub-secret-garden
```

Serve the remotes:

```bash
npm run preview --prefix phub-admin
npm run preview --prefix phub-subscription
npm run preview --prefix phub-macro
npm run preview --prefix phub-secret-garden
```

Start the host:

```bash
npm run dev --prefix phub-container
```

Open the host at [http://localhost:5000](http://localhost:5000).

## Standalone Development

Each app can also run by itself:

```bash
npm run dev --prefix phub-container
npm run dev --prefix phub-admin
npm run dev --prefix phub-subscription
npm run dev --prefix phub-macro
npm run dev --prefix phub-secret-garden
```

The host uses these remote URLs:

- `phub_admin`: `http://localhost:5001/assets/remoteEntry.js`
- `phub_subscription`: `http://localhost:5002/assets/remoteEntry.js`
- `phub_macro`: `http://localhost:5003/assets/remoteEntry.js`
- `phub_secret_garden`: `http://localhost:5004/assets/remoteEntry.js`

## Mock Access Demo

The host uses `phub-container/src/api/mockAccessApi.ts` to simulate an API response for user-specific remote visibility:

- `Mel Cadano` sees `Subscription`, `Macro Ultimate`, and the user-menu-only `Admin Dashboard`.
- `Customer Uno` is a paying customer and sees only `Macro Ultimate`.
- `Customer Dos` is a paying customer and sees `Macro Ultimate` plus `Secret Garden`.
