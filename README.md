# Dog Adoption Platform API

## Quickstart

1. Copy `.env.example` to `.env` and set values:
```
MONGO_URI=...
JWT_SECRET=...
PORT=3000
```

2. Install deps:
```
npm install
```

3. Run dev:
```
npm run dev
```

## Endpoints

- `POST /api/auth/register` `{ username, password }`
- `POST /api/auth/login` `{ username, password }` → `{ token }`
- `POST /api/dogs` (auth) `{ name, description }`
- `POST /api/dogs/:id/adopt` (auth) `{ message }`
- `DELETE /api/dogs/:id` (auth, owner only, only if not adopted)
- `GET /api/dogs/mine` (auth) `?status=available|adopted&page=1&limit=10`
- `GET /api/dogs/adopted/mine` (auth) `?page=1&limit=10`

## Tech

- Node.js, Express
- MongoDB (Mongoose)
- JWT auth
- CORS, Helmet, Rate limit, Morgan
- Tests: Mocha + Chai + Supertest
