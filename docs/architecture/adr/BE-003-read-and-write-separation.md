# BE-003 Read and write separation

## Status
Accepted

## Context
Writes go through rich aggregates loaded by repositories with change tracking ([BE-002](./BE-002_lightweight-domain-driven-design-and-repo-pattern.md)). Most web traffic, however, are reads that only display data, often combined from several tables. Loading and tracking whole aggregates for that is wasteful and would push UI-specific shapes into the Domain layer.

## Decision
We separate the write and read paths with a simplified **Command Query Responsibility Segregation** on a single database.

- **Commands (writes):** a `<Name>CommandHandler` loads aggregates through repositories, uses other ports when needed, calls domain behavior and commits once through `IUnitOfWork`.
- **Queries (reads):** a `<Name>QueryHandler` bypasses the domain and repositories. It calls a query service interface declared in Application (e.g. `IAcademicTeacherQueryService`), implemented in Infrastructure and does projection straight into a response DTO (`<Name>Response`) defined in Application. Query handlers hold the read-side application logic; query services only access data.
- **Explicit handlers, no mediator:** handlers are concrete classes with a single contract method `ExecuteAsync(command or query, ct)`, registered in `AddApplication` and injected directly into controllers. There are no generic handler interfaces.
- **Command/query objects:** each handler accepts one immutable record that is either command or query (e.g. `UpdateNicknameCommand(string Nickname)`, `GetAcademicTeacherQuery(Guid Id)`) instead of a list of primitive parameters. Note that to maintain contract these objects can also be empty.
- **Location:** `Application/Features/<Feature>/Commands/<UseCase>/` and `Application/Features/<Feature>/Queries/`. Authentication use cases live in `Application/Auth/Commands/<UseCase>/`.

## Consequences
### (+):
- No EF Core change tracking, only the needed columns are selected.
- table joins and UI-specific shapes never leak into aggregates.
- Query service interfaces keep data access in Infrastructure ([BE-001](./BE-001_dependency-inversion-and-domain-isolation.md)).
- flow: controller -> handler -> port can be followed easily with "go to definition" in IDE.

### (-):
- One concept exists as an aggregate and as one or more response DTOs.
- Each read needs a query, a handler, a response DTO, a query service interface and its implementation.
- Developers must decide whether a feature modifies state (command) or only reads it (query).

## Alternatives
Considered options and why we rejected them:

1. **MediatR / in-memory message bus:** Rejected. It hides the execution path behind dynamic dispatch. Explicit handlers are easier to trace and debug.

2. **`DbContext` used directly in Application query handlers:** Rejected. Application would depend on EF Core, breaking [BE-001](./BE-001_dependency-inversion-and-domain-isolation.md).

3. **Query handlers implemented in Infrastructure behind a generic `IQueryHandler<TQuery, TResult>`:** Rejected for now. It removes per-query interfaces, but read-side logic would move out of Application, and for consistency we would need generic interfaces for command handlers as well.

4. **Full CQRS with event sourcing and a separate read database:** Rejected. Over-engineering that adds eventual consistency and infrastructure we do not need.

## Links to external or internal resources
- [CQRS Pattern by Microsoft](https://learn.microsoft.com/en-us/azure/architecture/patterns/cqrs) - explains the separation of read and write data stores or models. Also includes section about event sourcing (we won't use it in our project).