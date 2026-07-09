# Deployment

## Environment

Create these variables in Vercel or your container host:

- `DATABASE_URI`
- `PAYLOAD_SECRET`
- `NEXT_PUBLIC_SITE_URL`

## Local Docker

```bash
docker compose up --build
```

## Local Development

```bash
npm install
npm run dev
npm run seed
```

The public site runs at `http://localhost:3000` and Payload admin at `http://localhost:3000/admin`.