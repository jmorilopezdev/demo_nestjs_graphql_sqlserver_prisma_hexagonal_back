# Setup Guide

Complete step-by-step guide to set up and run the project locally.

## Prerequisites

- **Node.js** v18+ (check: `node --version`)
- **npm** v8+ (check: `npm --version`)
- **SQL Server** (local or remote instance with valid credentials)
- **Git** (optional, for version control)

## Installation Steps

### 1. Clone or Navigate to Project

```bash
cd d:\DESA_CURSOS\NESTJS\mongo_graphql_prisma\demo_nestjs_graphql_sqlserver_prisma_hexagonal_back
```

Or clone the repository (if applicable):
```bash
git clone <repository-url>
cd demo_nestjs_graphql_sqlserver_prisma_hexagonal_back
```

### 2. Environment Setup

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` and set your SQL Server connection string. Replace placeholders with your actual credentials:

```env
DATABASE_URL="sqlserver://user:password@host:port;initial catalog=database_name;encrypt=true;trustServerCertificate=true;"
```

**Examples**:

- **Local SQL Server (Windows Authentication)**:
  ```env
  DATABASE_URL="sqlserver://(local)\\SQLEXPRESS;initial catalog=bd_facturas_graphql;integrated security=true;encrypt=true;trustServerCertificate=true;"
  ```

- **Local SQL Server (SA Account)**:
  ```env
  DATABASE_URL="sqlserver://sa:YourPassword@localhost:1433;initial catalog=bd_facturas_graphql;encrypt=true;trustServerCertificate=true;"
  ```

- **Remote SQL Server (Azure SQL Database)**:
  ```env
  DATABASE_URL="sqlserver://server.database.windows.net:1433;database=db_name;user=user@server;password=password;encrypt=true;trustServerCertificate=false;"
  ```

### 3. Install Dependencies

```bash
npm install --legacy-peer-deps
```

The `--legacy-peer-deps` flag is used to resolve peer dependency conflicts between GraphQL and Apollo versions.

### 4. Generate Prisma Client

```bash
npm run prisma:generate
```

This reads `prisma/schema.prisma`, connects to your database via `DATABASE_URL`, and generates TypeScript types.

### 5. Apply Database Migrations

```bash
npx prisma migrate dev --name init
```

This command will:
- Create the `Factura` and `DetalleFactura` tables in your SQL Server database.
- Run all pending migrations.
- Generate Prisma Client types.

**Output**:
```
Datasource "db": SQL Server database
Prisma schema loaded from prisma\schema.prisma
✔ Generated Prisma Client (v5.22.0) to .\node_modules\@prisma\client
```

If tables already exist, Prisma will confirm they're in sync.

### 6. (Optional) View Database with Prisma Studio

```bash
npm run prisma:studio
```

This opens an interactive database explorer at `http://localhost:5555`. You can view, edit, and delete records visually.

---

## Running the Application

### Development Mode (Recommended)

```bash
npm run start:dev
```

This starts the NestJS server in **watch mode** — any changes to `.ts` files will trigger a recompile and hot-reload.

**Expected Output**:
```
[Nest] 12345  - 01/12/2025, 10:00:00 AM     LOG [NestFactory] Starting Nest application...
[Nest] 12345  - 01/12/2025, 10:00:01 AM     LOG [InstanceLoader] PrismaModule dependencies initialized
[Nest] 12345  - 01/12/2025, 10:00:02 AM     LOG [NestApplication] Nest application successfully started
```

The server will listen on `http://localhost:3000` by default.

### Production Mode

```bash
# Compile TypeScript
npm run build

# Start compiled application
npm run start:prod
```

### Debugging Mode

```bash
npm run start:debug
```

This starts the server with Node inspector on `--inspect-brk`, allowing you to debug in VS Code or Chrome DevTools.

---

## Accessing GraphQL

Once the server is running:

1. Open `http://localhost:3000/graphql` in your browser
2. The **GraphQL Playground** will appear
3. Start typing queries and mutations

**Example Query**:
```graphql
query {
  facturas {
    id
    numero
    total
  }
}
```

See [API.md](./API.md) for full query and mutation documentation.

---

## Build and Compilation

### Compile TypeScript to JavaScript

```bash
npm run build
```

Output goes to the `dist/` folder.

### Run Linter

```bash
npm run lint
```

Auto-fixes common ESLint issues.

### Format Code with Prettier

```bash
npm run format
```

Formats all TypeScript files according to project standards.

---

## Running Tests

```bash
# Unit tests
npm run test

# Unit tests in watch mode
npm run test:watch

# Unit tests with coverage
npm run test:cov

# End-to-end tests
npm run test:e2e
```

(Note: Test suite is currently minimal; see [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines on adding tests.)

---

## Troubleshooting

### Error: `DATABASE_URL is not defined`

**Solution**: Ensure `.env` exists in the project root and contains a valid `DATABASE_URL`.

```bash
cat .env
```

### Error: `connect ECONNREFUSED 127.0.0.1:1433`

**Solution**: Your SQL Server is not running or the connection string is incorrect.

- Check SQL Server is running: `sqlcmd -S localhost -U sa -P YourPassword -Q "SELECT @@VERSION"`
- Verify `DATABASE_URL` in `.env`
- Check firewall allows connection on port 1433

### Error: `Failed to parse syntax of config file`

**Solution**: This occurs with incompatible Prisma versions. We use Prisma v5 which expects a simple schema.

- Ensure `prisma/schema.prisma` has `url = env("DATABASE_URL")`
- Run `npm install --legacy-peer-deps`

### Port 3000 Already in Use

**Solution**: Change the port by setting an environment variable:

```bash
# PowerShell
$env:PORT = 3001; npm run start:dev

# Bash
PORT=3001 npm run start:dev
```

Then access the app at `http://localhost:3001/graphql`.

---

## Next Steps

1. **Explore the API**: Open GraphQL Playground and try the example queries in [API.md](./API.md).
2. **Understand Architecture**: Read [ARCHITECTURE.md](./ARCHITECTURE.md) to understand the layered design.
3. **Contribute**: See [CONTRIBUTING.md](./CONTRIBUTING.md) for development guidelines.
4. **Database Management**: Use `npm run prisma:studio` to manage your data visually.

---

## Common Commands Reference

| Command | Purpose |
|---------|---------|
| `npm install --legacy-peer-deps` | Install dependencies |
| `npm run prisma:generate` | Generate Prisma Client |
| `npm run start:dev` | Start server in dev mode (watch) |
| `npm run build` | Compile TypeScript |
| `npm run start:prod` | Start compiled app |
| `npm run lint` | Run ESLint and auto-fix |
| `npm run format` | Format code with Prettier |
| `npm run prisma:studio` | Open Prisma Studio (visual DB browser) |
| `npx prisma migrate dev --name <name>` | Create and apply a new migration |
| `npx prisma migrate reset` | Reset database (drop all tables and re-seed) |

---

## Getting Help

- **GraphQL Docs**: See [API.md](./API.md)
- **Architecture**: See [ARCHITECTURE.md](./ARCHITECTURE.md)
- **Contributing**: See [CONTRIBUTING.md](./CONTRIBUTING.md)
- **Issues**: Check the project repository or contact the team
