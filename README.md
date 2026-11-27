# Website Builder API

This project currently contains only the API and MongoDB.

Start everything with:

```sh
docker compose up --build
```

Check the API health:

```sh
curl http://localhost:3000/api/health
```

Expected response:

```json
{ "status": "ok" }
```
