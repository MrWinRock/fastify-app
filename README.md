# Fastify App

A Fastify + TypeScript + MongoDB starter implementing Users, Posts, and Comments with Zod validation.

## Features

- Fastify v5
- MongoDB connection via `@fastify/mongodb`
- Environment management via `@fastify/env`
- Zod schemas for validation
- Layered architecture (routes -> services -> repositories)
- Basic CRUD for users, posts, comments + like endpoint

## Requirements

- Node.js 18+
- MongoDB instance

## Environment Variables

Create a `.env` file with:

```bash
PORT=3000
MONGODB_URI=mongodb://localhost:27017
MONGODB_DB_NAME=fastify_app
```

## Scripts

```bash
npm run dev     # Start development server with ts-node-dev
npm run build   # Compile TypeScript to dist
npm start       # Run compiled server
```

## Endpoints (summary)

- GET /health
- POST /users
- GET /users
- GET /users/:id
- PATCH /users/:id
- DELETE /users/:id
- POST /posts
- GET /posts
- GET /posts/:id
- GET /users/:userId/posts
- PATCH /posts/:id
- POST /posts/:id/like
- DELETE /posts/:id
- POST /posts/:postId/comments
- GET /posts/:postId/comments
- GET /comments/:id
- PATCH /comments/:id
- DELETE /comments/:id

## Validation

Zod schemas are defined in `src/schemas/*`. ObjectId strings are validated with a 24-hex regex.

## Project Structure

```text
src/
  app.ts
  server.ts
  plugins/
  routes/
  services/
  repositories/
  schemas/
  types/
```

## Development

1. Install dependencies: `npm install`
2. Start MongoDB locally or provide remote URI
3. Run `npm run dev`

Enjoy!
