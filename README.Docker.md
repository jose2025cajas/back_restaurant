# Docker deployment

This repository runs the API Gateway, Auth, Product, and Order services together with PostgreSQL.

## 1. Configure secrets

Copy `.env.example` to `.env` and replace every secret:

```bash
cp .env.example .env
```

Generate strong secrets, for example:

```bash
openssl rand -hex 32
```

Set the CORS origins to the public domain(s) or IP(s) used by the web/mobile clients.

`ADMIN_ROLE_ID` and `CASHIER_ROLE_ID` must match UUID role IDs created by auth-service seed. Seed runs automatically on startup. After the first successful auth startup, obtain the IDs with:

```bash
docker compose exec postgres psql -U restaurant -d restaurant -c 'select id,name from auth.roles;'
```

Update `.env`, then recreate containers:

```bash
docker compose up -d --build
```

## 2. Build and start

```bash
docker compose up -d --build
```

The public API is exposed on port `3000` only. PostgreSQL is not published to the host.

Health checks:

- `http://SERVER_IP:3000/health`
- `http://SERVER_IP:3000/auth/health` is not exposed by the gateway path map

View logs:

```bash
docker compose logs -f
```

## 3. Hostinger VPS

1. Install Docker Engine and the Docker Compose plugin.
2. Clone the repository.
3. Create `.env` from `.env.example`.
4. Open inbound TCP ports `80` and `443` and, while testing, `3000`.
5. Start with `docker compose up -d --build`.
6. Configure DNS for `api.tudominio.com` and put Nginx/Caddy/Traefik in front for HTTPS.

Example Nginx upstream:

```nginx
server {
    listen 80;
    server_name api.tudominio.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}
```

For a Socket.IO order endpoint, the gateway and order-service proxy configuration must preserve WebSocket upgrade headers. The sample gateway already forwards upgrade-enabled HTTP traffic.

## 4. Operations

Stop:

```bash
docker compose down
```

Stop and permanently erase database data:

```bash
docker compose down -v
```

Back up PostgreSQL:

```bash
docker compose exec -T postgres pg_dump -U restaurant -d restaurant > restaurant.sql
```

Restore:

```bash
docker compose exec -T postgres psql -U restaurant -d restaurant < restaurant.sql
```
