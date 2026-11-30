# Collaborative Tooling — Node.js + MongoDB Multi-Env App

A clean Node.js + Express + MongoDB CRUD application with dynamic multi-environment configuration (`staging`, `preprod`, `prod`), Husky + Commitlint enforcement, Git Flow branching, and a GitHub Actions CI/CD pipeline.

## Project Structure

```text
├── .github/workflows/ci-cd.yml    # CI/CD pipeline (quality, test, build, deploy)
├── .husky/                        # Git hooks (pre-commit, commit-msg)
├── docs/pipeline-design.md        # Pipeline architecture, rationale & scenarios
├── src/
│   ├── config/
│   │   ├── environments/          # staging.js, preprod.js, prod.js
│   │   ├── env.js                 # Dynamic environment loader
│   │   └── database.js            # MongoDB connection helper
│   ├── controllers/               # HTTP request handlers
│   ├── models/                    # Mongoose Booking model
│   ├── routes/                    # Express CRUD routes
│   ├── services/                  # Booking CRUD service layer
│   ├── app.js                     # Express app factory
│   └── server.js                  # Application entrypoint
└── tests/                         # Jest unit tests
```

## Dynamic Environment Configuration

Set `NODE_ENV` to `staging`, `preprod`, or `prod` (defaults to `staging`).  
`src/config/env.js` dynamically loads `.env.<env>` (if present) and `src/config/environments/<env>.js`:

```bash
npm run start:staging
npm run start:preprod
npm run start:prod
```

Copy `.env.<env>.example` to `.env.<env>` to override `PORT`, `MONGO_URI`, or `LOG_LEVEL`.

## API Endpoints (`/api/bookings`)

- `GET /health` — Health check & active environment
- `POST /api/bookings` — Create a booking
- `GET /api/bookings` — List all bookings
- `GET /api/bookings/:id` — Get booking by ID
- `PUT /api/bookings/:id` — Update booking by ID
- `DELETE /api/bookings/:id` — Delete booking by ID

## Quality & Testing

```bash
npm run lint
npm run format:check
npm test
```
