# TopBrains microfrontends

The project uses Vite, React, TypeScript, and Module Federation. `apps/shell` is the host, and `apps/home` is an independently built remote that exposes the homepage.

## Run locally

```sh
npm install
npm run dev
```

Open the shell at `http://localhost:5000`. The homepage remote is built and served at port `5001`; the dev script watches the remote bundle for changes.

## Build

```sh
npm run build
```

The remote entry is emitted at `apps/home/dist/assets/remoteEntry.js`. When deploying the shell and remote separately, set `VITE_HOME_REMOTE_URL` to the remote entry URL at shell build time.
