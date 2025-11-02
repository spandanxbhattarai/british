# British Test Monorepo

This repository is a minimal Node.js monorepo with two packages:

- packages/backend - an Express API that returns a message
- packages/frontend - a Vite + React single-page app that calls the backend

Run with Yarn (works with npm too but workspace scripts assume Yarn):

1. Install dependencies from the repo root:

   yarn install

2. Start backend:

   node packages/backend/index.js

3. Start frontend dev server (instructions in frontend README):

   node packages/frontend/start.js
