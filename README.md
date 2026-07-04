# Lab2Life

Lab2Life is a health and lifestyle medicine project with two app packages:

- `apps/web` - the main website, built with React Router 7, Vite, React, and Tailwind.
- `apps/mobile` - an Expo/React Native app shell.

This README focuses on getting the website running locally.

## Prerequisites

Install these before running the app:

- Node.js 20 or newer
- Bun 1.2 or newer

Check your versions:

```bash
node --version
bun --version
```

## Run the Website

From the repo root:

```bash
cd apps/web
bun install
bun run dev
```

The dev server runs on:

```text
http://127.0.0.1:4000/
```

If you want to force the host explicitly:

```bash
bun run dev --host 127.0.0.1
```

## Verify It Is Working

Open the local URL in a browser:

```text
http://127.0.0.1:4000/
```

You should see the Lab2Life homepage with the title:

```text
Lab2Life - Transform Your Health Through Lab Analysis
```

You can also check the server from the terminal:

```bash
curl -I http://127.0.0.1:4000/
```

A healthy response should include:

```text
HTTP/1.1 200 OK
content-type: text/html
```

## Available Web Commands

Run these from `apps/web`:

```bash
bun run dev
```

Starts the local development server.

```bash
bun run typecheck
```

Generates React Router types and runs TypeScript without emitting files.

## Project Structure

```text
lab2life/
  apps/
    web/
      src/app/              React Router app routes
      src/components/       Shared website components
      src/data/             Local content/data modules
      src/hooks/            Shared React hooks
      src/utils/            Shared utilities
      vite.config.ts        Vite and dev server configuration
      package.json          Web dependencies and scripts
      bun.lock              Web lockfile
    mobile/
      src/                  Expo app source
      assets/               Mobile assets
      package.json          Mobile dependencies
      package-lock.json     Mobile lockfile
```

## Notes From Local Smoke Test

The website currently starts and renders locally on port `4000`.

Known console issues seen during a browser smoke test:

- React DOM nesting warning: an `<html>` element is being rendered inside `<body>`.
- Auth session fetch warning: the client expects JSON but receives HTML from the session endpoint.
- Some external Uploadcare image URLs return `400` or `404`.

These do not stop the homepage from rendering, but they should be cleaned up before production deployment.

## Mobile App

The mobile package is Expo/React Native based. It currently has dependencies and native/web entrypoints, but no explicit `start` script in `apps/mobile/package.json`.

To inspect or run it, start from:

```bash
cd apps/mobile
npm install
```

If you add Expo scripts later, typical commands would be:

```json
{
  "scripts": {
    "start": "expo start",
    "ios": "expo run:ios",
    "android": "expo run:android",
    "web": "expo start --web"
  }
}
```

## Troubleshooting

If port `4000` is already in use, stop the existing process or run Vite on another port:

```bash
bun run dev --port 4001
```

If dependencies look stale or broken:

```bash
cd apps/web
rm -rf node_modules
bun install
```

If browser compatibility data is stale, the dev server may print a Browserslist warning. It is not usually fatal. To refresh it:

```bash
cd apps/web
npx update-browserslist-db@latest
```
