# Website Builder

This project currently contains the Hono API and MongoDB, running in Docker.

Run these commands from the project root:

```sh
pnpm start
```

The API synchronises its dependencies from the lockfile on startup.

Check the API health:

```sh
curl http://localhost:4000/api/health
```

Expected response:

```json
{ "status": "ok" }
```

The OpenAPI specification is available at http://localhost:4000/openapi.json.

Install an API dependency while the containers are running:

```sh
pnpm api:add package-name
```

Run the API tests and type checks:

```sh
docker compose exec api pnpm test
docker compose exec api pnpm typecheck
```

Stop the containers:

```sh
pnpm stop
```

MongoDB data and API dependencies persist in named Docker volumes.
