# Nest REST API

NestJS REST API with JWT authentication, refresh token rotation, Passport JWT guards, TypeORM, MySQL, Swagger, migrations, and seed support.

## Requirements

- Node.js 22+
- MySQL 8+
- npm

## Setup

```bash
npm install
cp .env.example .env
```

Update `.env` with your MySQL credentials and JWT secrets.

Create the database if it does not exist:

```bash
npm run db:create
```

Run migrations:

```bash
npm run migration:run
```

`migration:run` also creates the configured database first through the npm pre-hook.

Seed an admin user:

```bash
npm run seed
```

Default seed credentials:

- Email: `admin@example.com`
- Password: `password123`

You can override them with `SEED_USER_NAME`, `SEED_USER_EMAIL`, and `SEED_USER_PASSWORD`.

Start the API:

```bash
npm run start:dev
```

Swagger docs are available at:

```text
http://localhost:3000/api/docs
```

## Environment

```env
NODE_ENV=development
HOST=localhost
PORT=3000

DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=password
DB_DATABASE=nest_rest_api
DB_LOGGING=false

JWT_ACCESS_SECRET=replace_with_a_long_random_access_secret
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_SECRET=replace_with_a_long_random_refresh_secret
JWT_REFRESH_EXPIRES_IN=7d
BCRYPT_SALT_ROUNDS=10
```

## Database Commands

Create the configured database:

```bash
npm run db:create
```

Create an empty migration:

```bash
npm run migration:create -- src/database/migrations/MigrationName
```

Generate a migration from entity changes:

```bash
npm run migration:generate -- src/database/migrations/MigrationName
```

Run pending migrations:

```bash
npm run migration:run
```

Revert the latest migration:

```bash
npm run migration:revert
```

Run seed:

```bash
npm run seed
```

## API Response Format

Successful responses:

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Request successful",
  "data": {},
  "timestamp": "2026-06-12T10:00:00.000Z",
  "path": "/api/auth/login"
}
```

Error responses:

```json
{
  "success": false,
  "statusCode": 400,
  "error": "Bad Request",
  "message": ["email must be an email"],
  "timestamp": "2026-06-12T10:00:00.000Z",
  "path": "/api/auth/register"
}
```

## Auth Endpoints

Base URL:

```text
http://localhost:3000/api
```

Register:

```http
POST /auth/register
Content-Type: application/json
```

```json
{
  "name": "Demo User",
  "email": "demo@example.com",
  "password": "password123"
}
```

Login:

```http
POST /auth/login
Content-Type: application/json
```

```json
{
  "email": "demo@example.com",
  "password": "password123"
}
```

Refresh tokens:

```http
POST /auth/refresh
Content-Type: application/json
```

```json
{
  "refreshToken": "your_refresh_token"
}
```

Get profile:

```http
GET /auth/me
Authorization: Bearer your_access_token
```

Logout:

```http
POST /auth/logout
Authorization: Bearer your_access_token
```

Health check:

```http
GET /
```

## Project Structure

The app follows `controller -> service -> repository`:

- `src/modules/auth`: auth controller, service, DTOs, JWT guard, JWT strategy
- `src/modules/users`: user entity, service, repository wrapper
- `src/common`: response DTOs, global response interceptor, global error filter, base entity
- `src/database`: TypeORM runtime config, CLI datasource, migrations, seeds

Database columns use snake case through explicit TypeORM column names, for example `refresh_token`, `created_at`, and `updated_at`.

## Verify

```bash
npm run build
npm run test
```
