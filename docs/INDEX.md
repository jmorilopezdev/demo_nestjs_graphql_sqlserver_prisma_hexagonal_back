# Project Documentation Index

This directory contains comprehensive documentation for the project.

## Documentation Files

### 1. [SETUP.md](./SETUP.md) - Getting Started

For getting started and running the project locally

- Prerequisites and system requirements
- Step-by-step installation guide
- Environment configuration
- Running the application (dev, production, debug modes)
- Troubleshooting common issues
- Command reference

**Who should read**: Developers setting up for the first time, DevOps engineers

---

### 2. [API.md](./API.md) - GraphQL API

GraphQL API documentation

- Endpoint overview (`http://localhost:3000/graphql`)
- Full schema documentation (types, inputs)
- Query examples and responses:
  - `facturas` - list all invoices
  - `factura(id)` - get single invoice
- Mutation examples:
  - `createFactura` - create invoice with details
- GraphQL Playground tips
- Error handling guide

**Who should read**: Frontend developers, API consumers, testers

---

### 3. [ARCHITECTURE.md](./ARCHITECTURE.md) - System Design

System design and code organization

- Hexagonal architecture overview
- Directory structure and layer descriptions
- Domain Layer (entities, repositories)
- Application Layer (services, use cases)
- Infrastructure Layer (Prisma implementations)
- Presentation Layer (GraphQL)
- Data flow diagrams
- Dependency patterns
- Benefits of clean architecture
- Guidelines for extending the system

**Who should read**: Backend developers, architects, code reviewers

---

### 4. [CONTRIBUTING.md](./CONTRIBUTING.md) - Contributing

Development guidelines and workflow

- Setting up development environment
- Development workflow (branch creation, commits, PRs)
- Code style and standards
- Writing tests
- Adding new features (detailed example: Cliente entity)
- Code review checklist
- Bug reporting process

**Who should read**: Contributors, team members

---

## Quick Start

**New to the project?**

1. Start with [SETUP.md](./SETUP.md) to get the project running
2. Explore [API.md](./API.md) to understand available endpoints
3. Read [ARCHITECTURE.md](./ARCHITECTURE.md) to understand code organization
4. See [CONTRIBUTING.md](./CONTRIBUTING.md) if you want to contribute

---

## Project Overview

- **Framework**: NestJS 11 with GraphQL
- **ORM**: Prisma 5 with SQL Server
- **Architecture**: Hexagonal (Domain → Application → Infrastructure → Presentation)
- **API**: RESTful GraphQL at `/graphql`

---

## Key Files

- `README.md` - Project overview and quick commands
- `CHANGELOG.md` - Release notes and version history
- `package.json` - Dependencies and npm scripts
- `prisma/schema.prisma` - Database schema definition
- `src/main.ts` - Application entry point
- `src/app.module.ts` - Root NestJS module

---

## Common Tasks

### Quick Links

**Set up the project locally**
→ [SETUP.md](./SETUP.md)

**Use the GraphQL API**
→ [API.md](./API.md)

**Understand the code structure**
→ [ARCHITECTURE.md](./ARCHITECTURE.md)

**Add a new feature**
→ [CONTRIBUTING.md](./CONTRIBUTING.md) → "Adding a New Feature"

**Fix a bug**
→ [CONTRIBUTING.md](./CONTRIBUTING.md) → "Development Workflow"

**View database records**
→ [SETUP.md](./SETUP.md) → "View Database with Prisma Studio"

**Deploy to production**
→ [SETUP.md](./SETUP.md) → "Production Mode"

**Run tests**
→ [SETUP.md](./SETUP.md) → "Running Tests"

---

## Technical Stack

| Component | Technology | Version |
|-----------|-----------|---------|
| Framework | NestJS | 11.0.1 |
| API | GraphQL + Apollo | 16.7.1 |
| ORM | Prisma | 5.18.0 |
| Database | SQL Server | 2016+ |
| Language | TypeScript | 5.7.3 |
| Runtime | Node.js | 18+ |

---

## Support & Help

- **Framework Docs**: [NestJS Documentation](https://docs.nestjs.com)
- **GraphQL Guide**: [GraphQL.org](https://graphql.org)
- **Prisma Docs**: [Prisma Documentation](https://www.prisma.io/docs)
- **SQL Server**: [Microsoft SQL Server Docs](https://docs.microsoft.com/sql)
- **TypeScript**: [TypeScript Handbook](https://www.typescriptlang.org/docs)

---

## License

This project is proprietary. For licensing questions, contact the project maintainer.

---

**Last Updated**: 2025-12-01
**Version**: 1.0.0
