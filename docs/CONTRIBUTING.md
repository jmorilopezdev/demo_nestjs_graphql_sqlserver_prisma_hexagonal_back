# Contributing Guide

Thank you for your interest in contributing to this project! This guide will help you understand how to contribute effectively.

## Project Overview

This is a **NestJS GraphQL API** with **Prisma ORM** and **SQL Server** persistence, built with **Hexagonal Architecture** principles.

- **Repository**: Domain models and repository interfaces
- **Application**: Business logic and use cases
- **Infrastructure**: Prisma-based repository implementations
- **Presentation**: GraphQL resolvers and API types

## Setting Up Your Development Environment

1. Follow the [SETUP.md](./SETUP.md) guide to install dependencies and configure your database.

2. Install recommended VS Code extensions:
   - **ESLint** (dbaeumer.vscode-eslint)
   - **Prettier** (esbenp.prettier-vscode)
   - **TypeScript** (built-in)
   - **GraphQL** (GraphQL.vscode-graphql)

3. Configure VS Code to format on save:
   ```json
   {
     "editor.formatOnSave": true,
     "editor.defaultFormatter": "esbenp.prettier-vscode",
     "[typescript]": {
       "editor.formatOnSave": true
     }
   }
   ```

## Development Workflow

### 1. Create a Feature Branch

```bash
git checkout -b feature/your-feature-name
```

Follow naming conventions:
- `feature/` for new features
- `fix/` for bug fixes
- `docs/` for documentation
- `refactor/` for code refactoring

### 2. Make Changes

Write code following these principles:

#### **Domain Layer** (`src/domain/`)
- Focus on pure business logic
- No external dependencies (no Prisma, HTTP, etc.)
- Model entities as plain classes

#### **Application Layer** (`src/application/`)
- Implement use cases and business workflows
- Depend on domain entities and repository interfaces
- Orchestrate between domain and infrastructure

#### **Infrastructure Layer** (`src/infra/`)
- Implement repository interfaces
- Use Prisma or other data access tools here only
- Keep Prisma-specific code isolated

#### **Presentation Layer** (`src/modules/`)
- Define GraphQL types, inputs, and resolvers
- Validate incoming requests
- Convert between API and domain models

### 3. Code Style

Ensure code follows project standards:

```bash
# Run linter and auto-fix issues
npm run lint

# Format code with Prettier
npm run format

# Build (compile TypeScript)
npm run build
```

All code must pass lint and format checks before committing.

### 4. Testing (When Applicable)

Write tests for new features:

```bash
# Run unit tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:cov
```

Example test structure:

```typescript
describe('FacturaService', () => {
  let service: FacturaService;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [FacturaService, MockFacturaRepository],
    }).compile();

    service = module.get<FacturaService>(FacturaService);
  });

  it('should create a factura', async () => {
    const result = await service.createFactura({
      numero: 'FAC-001',
      fecha: new Date(),
      total: 100,
    }, []);

    expect(result.id).toBeDefined();
  });
});
```

### 5. Commit Changes

Write clear, descriptive commit messages:

```bash
git add .
git commit -m "feat: add pagination to facturas query"
```

Follow conventional commits:
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation
- `refactor:` Code refactoring
- `test:` Test additions/changes
- `chore:` Build, dependencies, tooling

### 6. Create a Pull Request

Push your branch and open a PR:

```bash
git push origin feature/your-feature-name
```

In the PR description:
- Explain what the change does
- Reference any related issues
- Include before/after examples if applicable
- Note any breaking changes

## Adding a New Feature

### Example: Add a `Cliente` (Customer) Entity

#### Step 1: Create Domain Entity

`src/domain/entities/cliente.entity.ts`:
```typescript
export class Cliente {
  id?: number;
  nombre: string;
  email: string;
  telefono?: string;
}
```

#### Step 2: Create Repository Interface

`src/domain/repositories/cliente.repository.ts`:
```typescript
import { Cliente } from '../entities/cliente.entity';

export interface IClienteRepository {
  create(cliente: Partial<Cliente>): Promise<Cliente>;
  findAll(): Promise<Cliente[]>;
  findById(id: number): Promise<Cliente | null>;
}
```

#### Step 3: Update Prisma Schema

`prisma/schema.prisma`:
```prisma
model Cliente {
  id     Int     @id @default(autoincrement())
  nombre String
  email  String  @unique
  telefono String?
  facturas Factura[]
}

model Factura {
  // ... existing fields ...
  clienteId Int?
  cliente   Cliente? @relation(fields: [clienteId], references: [id])
}
```

#### Step 4: Create Migration

```bash
npx prisma migrate dev --name add_cliente
```

#### Step 5: Implement Repository

`src/infra/prisma/cliente.repository.ts`:
```typescript
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { IClienteRepository } from '../../domain/repositories/cliente.repository';
import { Cliente } from '../../domain/entities/cliente.entity';

@Injectable()
export class ClientePrismaRepository implements IClienteRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(cliente: Partial<Cliente>): Promise<Cliente> {
    return this.prisma.cliente.create({
      data: {
        nombre: cliente.nombre!,
        email: cliente.email!,
        telefono: cliente.telefono,
      },
    });
  }

  async findAll(): Promise<Cliente[]> {
    return this.prisma.cliente.findMany();
  }

  async findById(id: number): Promise<Cliente | null> {
    return this.prisma.cliente.findUnique({ where: { id } });
  }
}
```

#### Step 6: Create Application Service

`src/application/cliente.service.ts`:
```typescript
import { Injectable } from '@nestjs/common';
import { ClientePrismaRepository } from '../infra/prisma/cliente.repository';
import { Cliente } from '../domain/entities/cliente.entity';

@Injectable()
export class ClienteService {
  constructor(private readonly clienteRepo: ClientePrismaRepository) {}

  async createCliente(data: Partial<Cliente>) {
    return this.clienteRepo.create(data);
  }

  async getAll() {
    return this.clienteRepo.findAll();
  }

  async getById(id: number) {
    return this.clienteRepo.findById(id);
  }
}
```

#### Step 7: Create GraphQL Types & Resolver

`src/modules/cliente/cliente.resolver.ts`:
```typescript
import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { ClienteModel } from './dto/cliente.model';
import { CreateClienteInput } from './dto/create-cliente.input';
import { ClienteService } from '../../application/cliente.service';

@Resolver(() => ClienteModel)
export class ClienteResolver {
  constructor(private readonly clienteService: ClienteService) {}

  @Query(() => [ClienteModel])
  clientes() {
    return this.clienteService.getAll();
  }

  @Mutation(() => ClienteModel)
  createCliente(@Args('input') input: CreateClienteInput) {
    return this.clienteService.createCliente(input);
  }
}
```

`src/modules/cliente/cliente.module.ts`:
```typescript
import { Module } from '@nestjs/common';
import { ClienteResolver } from './cliente.resolver';
import { ClienteService } from '../../application/cliente.service';
import { ClientePrismaRepository } from '../../infra/prisma/cliente.repository';
import { PrismaModule } from '../../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [ClienteResolver, ClienteService, ClientePrismaRepository],
})
export class ClienteModule {}
```

#### Step 8: Register Module in AppModule

`src/app.module.ts`:
```typescript
import { ClienteModule } from './modules/cliente/cliente.module';

@Module({
  imports: [
    // ... existing modules ...
    ClienteModule,
  ],
})
export class AppModule {}
```

---

## Code Review Checklist

Before submitting a PR, ensure:

- [ ] Code passes linting: `npm run lint`
- [ ] Code is formatted: `npm run format`
- [ ] Project builds: `npm run build`
- [ ] Tests pass (if applicable): `npm run test`
- [ ] New files follow existing code style
- [ ] Changes don't break existing functionality
- [ ] Commit messages are clear and descriptive
- [ ] Documentation is updated if needed

---

## Reporting Issues

If you find a bug or have a suggestion:

1. Check if the issue already exists in the project repository
2. Provide a clear description and steps to reproduce
3. Include error messages, stack traces, or screenshots
4. Mention your Node.js, npm, and SQL Server versions

---

## Questions?

- Check [SETUP.md](./SETUP.md) for setup issues
- Review [ARCHITECTURE.md](./ARCHITECTURE.md) for design questions
- See [API.md](./API.md) for GraphQL API details
- Open an issue in the project repository

Happy coding! 🚀
