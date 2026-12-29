# CSE343 Web Development — Lab 10
## Course Management API — Docker, MongoDB Compose, Railway & GitHub Actions CI/CD

This project takes the Lab 9 Course Management API and makes it deployment-ready:

- Express 5 + Mongoose 9 backend split into `app.js` (application) and `server.js` (database + start-up).
- `PORT` and `MONGO_URI` are read from environment variables (never hard-coded).
- Listens on `0.0.0.0` so it works inside Docker and on Railway.
- Health endpoint: `GET /api/health` → `{ "status": "ok" }`.
- Jest + Supertest test for `/api/health` (imports `app.js` without starting the server).
- `Dockerfile` and `compose.yaml` (API container + MongoDB container + persistent volume).
- GitHub Actions workflow at the repository root: `.github/workflows/ci.yml`.

## Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Health check → `{ "status": "ok" }` |
| POST | `/courses` | Create a course |
| GET | `/courses` | List all courses |
| GET | `/courses/:id` | Get one course |
| PUT | `/courses/:id` | Update a course |
| DELETE | `/courses/:id` | Delete a course |

## Environment variables

Create a local `.env` file (never committed):

```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/Lab10
```

## Run locally (without Docker)

```bash
npm install
npm run dev        # node --env-file=.env server.js
npm test           # Jest + Supertest
```

## 1) Build and run with Docker (uses MongoDB Atlas from .env)

```bash
docker build -t first-time .
docker run -d --name course-api --env-file .env -p 5000:5000 first-time
docker logs -f course-api
```

Open http://localhost:5000/api/health.

## 2) Run with Docker Compose (API + local MongoDB)

```bash
docker compose up --build -d
docker compose ps
docker compose logs api
```

Open http://localhost:5000/api/health. MongoDB data is stored in the `mongo-data` volume.

Stop with `docker compose down` (add `-v` to also delete the database volume).

## Railway deployment

1. Push the repository to GitHub (the `Dockerfile` is in `Lab 10/`).
2. In Railway: **New Project → Deploy from GitHub repo**, select this repository and set the service **Root Directory** to `Lab 10`.
3. Add **MongoDB** from Railway (`+ New → Database → MongoDB`).
4. On the API service → **Variables**, add:
   - `MONGO_URI=${{MongoDB.MONGO_URL}}` (or an Atlas connection string)
5. **Settings → Networking → Generate Domain** to get the public HTTPS URL.
6. **Settings → Wait for CI** (on) so Railway only deploys when GitHub Actions passes.

## CI

`.github/workflows/ci.yml` runs on every push / pull request to `main`:

1. `actions/checkout`
2. `actions/setup-node` (Node 22, npm cache)
3. `npm ci`
4. `npm test`
5. `docker build -t first-time .`
