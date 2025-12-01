# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-12-01

### Added

- **Initial Release** of NestJS GraphQL API with Prisma and SQL Server
  
#### Core Features
- GraphQL API for managing invoices (`Factura`) and invoice details (`DetalleFactura`)
- Clean Hexagonal Architecture with Domain, Application, Infrastructure, and Presentation layers
- Prisma ORM integration with SQL Server database
- Automated schema generation from GraphQL code-first approach
- SQL Server database migrations using Prisma Migrate

#### GraphQL Queries
- `facturas`: Retrieve all invoices
- `factura(id: Int!)`: Retrieve a single invoice by ID

#### GraphQL Mutations
- `createFactura(input: CreateFacturaInput!)`: Create a new invoice with multiple detail lines

#### Domain Models
- `Factura` (Invoice) entity with id, numero, fecha, total, and related details
- `DetalleFactura` (Invoice Detail) entity with id, descripcion, cantidad, and precio
- 1-to-many relationship between Factura and DetalleFactura

#### Architecture & Design
- Repository pattern with interfaces in domain layer
- Service layer for business logic orchestration
- Prisma-based repository implementations in infrastructure layer
- GraphQL resolvers and DTOs in presentation layer
- Clean dependency flow: Presentation → Application → Domain ← Infrastructure

#### Database
- SQL Server datasource configuration
- Prisma schema for Factura and DetalleFactura models
- Database migrations and seed capabilities
- Prisma Studio for visual database management

#### Development Tools
- NestJS v11 framework
- GraphQL with Apollo Server
- Prisma v5 ORM
- TypeScript for type safety
- ESLint and Prettier for code quality
- Jest for unit testing

#### Documentation
- Comprehensive setup guide (SETUP.md)
- Architecture overview (ARCHITECTURE.md)
- GraphQL API documentation (API.md)
- Contributing guidelines (CONTRIBUTING.md)
- This changelog

#### Configuration
- Environment-based configuration via .env file
- Example environment file (.env.example)
- Watch mode for development
- Production build support

#### Npm Scripts
- `npm run start:dev`: Development mode with hot reload
- `npm run build`: Compile TypeScript
- `npm run start:prod`: Production mode
- `npm run lint`: Run ESLint with auto-fix
- `npm run format`: Format code with Prettier
- `npm run prisma:generate`: Generate Prisma Client
- `npm run prisma:studio`: Open Prisma Studio
- `npm run test`: Run unit tests
- `npm run test:watch`: Run tests in watch mode
- `npm run test:cov`: Run tests with coverage report
- `npm run test:e2e`: Run end-to-end tests

### Technical Details

- **Node.js**: v18+
- **npm**: v8+
- **SQL Server**: Any recent version (2016+)
- **Framework**: NestJS 11.0.1
- **GraphQL**: v16.7.1 with Apollo Server v3.11+
- **ORM**: Prisma 5.18.0
- **Language**: TypeScript 5.7.3

### Known Limitations

- Input validation not yet implemented (TODO: add class-validator decorators)
- No authentication/authorization system
- No pagination on list queries
- No filtering or sorting capabilities
- Test suite is minimal (TODO: expand unit and E2E tests)
- No subscription support yet

### Future Enhancements

- [ ] Add input validation with `class-validator`
- [ ] Implement JWT authentication
- [ ] Add pagination, filtering, and sorting to queries
- [ ] Create comprehensive test suite
- [ ] Add GraphQL subscriptions
- [ ] Implement error handling and custom exceptions
- [ ] Add logging and monitoring
- [ ] Create API rate limiting
- [ ] Add soft delete functionality
- [ ] Implement audit trails
- [ ] Create admin dashboard
- [ ] Add PDF invoice generation

---

## Notes for Developers

### Upgrade to Prisma v7 (Future)

We're currently on Prisma v5. When upgrading to v7:
- Move `DATABASE_URL` from `schema.prisma` to `prisma.config.ts`
- Update `PrismaClient` instantiation to use adapter configuration
- Review breaking changes in the Prisma migration guide

### Adding New Entities

To add a new domain entity (e.g., `Cliente`, `Producto`):
1. Create domain entity class in `src/domain/entities/`
2. Add repository interface in `src/domain/repositories/`
3. Update Prisma schema and run migration
4. Implement repository in `src/infra/prisma/`
5. Create service in `src/application/`
6. Define GraphQL types and resolver in `src/modules/`
7. Wire module in `AppModule`

See [CONTRIBUTING.md](./docs/CONTRIBUTING.md) for detailed example.

### Database Management

- Use `npm run prisma:studio` to visually browse and edit data
- Use `npx prisma migrate dev` to create new migrations
- Use `npx prisma migrate reset` to reset development database
- Keep migration files in version control (`prisma/migrations/`)

---

## Contributors

- Project initializer (2025-12-01)

---

## License

This project is proprietary and not licensed for external distribution.

---

## Getting Help

- **Setup Issues**: See [SETUP.md](./docs/SETUP.md)
- **Architecture Questions**: See [ARCHITECTURE.md](./docs/ARCHITECTURE.md)
- **API Usage**: See [API.md](./docs/API.md)
- **Contributing**: See [CONTRIBUTING.md](./docs/CONTRIBUTING.md)
