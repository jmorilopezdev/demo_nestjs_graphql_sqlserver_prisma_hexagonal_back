# Architecture

This project follows a **Hexagonal Architecture** (also known as Ports & Adapters) to ensure clean separation of concerns and testability.

## Directory Structure

```
src/
├── domain/                    # Business logic & entities (core)
│   ├── entities/
│   │   └── factura.entity.ts  # Domain entities (Factura, DetalleFactura)
│   └── repositories/
│       └── factura.repository.ts  # Repository interfaces (contracts)
├── application/               # Use cases & orchestration
│   └── factura.service.ts     # Business logic & service layer
├── infra/                     # Infrastructure & adapters
│   └── prisma/
│       └── factura.repository.ts  # Prisma repository implementations
├── modules/                   # Presentation / API layer
│   └── factura/
│       ├── factura.resolver.ts    # GraphQL resolvers
│       ├── factura.module.ts      # Module wiring
│       └── dto/
│           ├── create-factura.input.ts
│           ├── create-detalle.input.ts
│           ├── factura.model.ts
│           └── detalle.model.ts
├── prisma/                    # Prisma ORM setup
│   ├── prisma.module.ts       # Nest module for PrismaService
│   └── prisma.service.ts      # PrismaClient wrapper
├── app.module.ts              # Root module
├── app.service.ts
├── app.controller.ts
└── main.ts                    # Entry point
```

## Layer Responsibilities

### 1. **Domain Layer** (`src/domain/`)

Purest business logic — no external dependencies (no HTTP, no DB, no framework).

- **Entities** (`entities/`): Plain classes representing core domain concepts.
  - `Factura`: Invoice entity with id, numero, fecha, total, and related details.
  - `DetalleFactura`: Invoice detail entity.
  
- **Repositories** (`repositories/`): Interfaces defining data access contracts.
  - `IFacturaRepository`: Interface for factura persistence operations.
  - `IDetalleFacturaRepository`: Interface for detalle persistence operations.

**Key Principle**: No knowledge of Prisma, HTTP, GraphQL, or any framework.

### 2. **Application Layer** (`src/application/`)

Orchestrates business logic by using domain entities and repository interfaces.

- **Services** (`factura.service.ts`): Implements use cases.
  - `FacturaService.createFactura()`: Creates a factura with detalles.
  - `FacturaService.getAll()`: Retrieves all facturas.
  - `FacturaService.getById()`: Retrieves a single factura by ID.

**Key Principle**: Depends on domain entities and repository interfaces, not implementations.

### 3. **Infrastructure Layer** (`src/infra/`)

Concrete implementations of the repository interfaces using specific technologies (Prisma).

- **Repositories** (`prisma/factura.repository.ts`):
  - `FacturaPrismaRepository`: Implements `IFacturaRepository` using Prisma.
  - `DetalleFacturaPrismaRepository`: Implements `IDetalleFacturaRepository` using Prisma.

**Key Principle**: Adapts external tools (Prisma) to domain interfaces. Can be swapped with another ORM without changing domain or application layers.

### 4. **Presentation Layer** (`src/modules/`)

Exposes the API (GraphQL) and handles data format conversions.

- **Resolvers** (`factura.resolver.ts`): GraphQL query and mutation handlers.
- **DTOs** (`dto/`): GraphQL input types (`CreateFacturaInput`, etc.) and object types (`FacturaModel`, etc.).
- **Modules** (`factura.module.ts`): Wires resolvers, services, and repositories.

**Key Principle**: Depends on application services. Translates HTTP/GraphQL requests to domain operations and vice versa.

## Data Flow Example: Creating a Factura

```
GraphQL Mutation (Presentation)
    ↓
FacturaResolver.createFactura()
    ↓
Validates input (CreateFacturaInput)
    ↓
FacturaService.createFactura()  (Application)
    ↓
Creates Factura entity (Domain)
    ↓
Calls FacturaPrismaRepository.create()  (Infrastructure)
    ↓
Prisma translates to SQL Server
    ↓
Database persists data
    ↓
Returns Factura + DetalleFactura entities
    ↓
FacturaModel (DTO) transforms entities to GraphQL response
    ↓
GraphQL response sent to client
```

## Dependency Flow

```
Presentation (GraphQL Resolvers)
    ↓ depends on
Application (Services)
    ↓ depends on
Domain (Entities & Repository Interfaces)

Infrastructure (Repository Implementations)
    ↓ implements interfaces from
Domain (Repository Interfaces)
```

**Key Rule**: Dependencies point inward toward the Domain. The Domain has no external dependencies.

## Benefits of Hexagonal Architecture

1. **Testability**: Each layer can be tested independently by mocking dependencies.
2. **Maintainability**: Clear separation of concerns makes code easier to understand and modify.
3. **Flexibility**: Swap implementations (e.g., Prisma → TypeORM) without changing domain logic.
4. **Scalability**: Easy to add new features or API formats (REST, gRPC, etc.) without modifying domain logic.
5. **Business Focus**: Domain layer reads like business requirements, not framework code.

## Extending the Architecture

### Adding a New Entity (e.g., `Cliente`)

1. Create domain entity: `src/domain/entities/cliente.entity.ts`
2. Create repository interface: `src/domain/repositories/cliente.repository.ts`
3. Add Prisma model: `prisma/schema.prisma`
4. Implement repository: `src/infra/prisma/cliente.repository.ts`
5. Create service: `src/application/cliente.service.ts`
6. Create GraphQL types & resolver: `src/modules/cliente/`
7. Register in `ClienteModule` and import in `AppModule`

### Swapping Prisma for Another ORM

1. Create new `TypeORMClienteRepository` implementing `IClienteRepository`
2. Update `ClienteModule` to inject the new implementation
3. Domain and Application layers remain unchanged

## References

- [Hexagonal Architecture](https://en.wikipedia.org/wiki/Hexagonal_architecture_(software))
- [Domain-Driven Design](https://martinfowler.com/bliki/DomainDrivenDesign.html)
- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
