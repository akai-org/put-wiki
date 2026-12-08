# BE-001 Architecture style: dependency inversion & domain isolation

## Status
Accepted

## Context
We are building long-term software from scratch. In traditional layered architectures, business rules get coupled to the database and HTTP, which makes code hard to unit test, understand and change. We need to protect the core business logic from frameworks and infrastructure.

## Decision
We use an architecture based on **dependency inversion** and **domain isolation** (clean / hexagonal architecture), split into several projects.

**Dependency rule:** source code dependencies point inward only.

| Project | Contains | May reference |
|---|---|---|
| `Domain` | Aggregates, entities, value objects, repository interfaces | nothing except the `FluentResults` package, treated as a language primitive ([BE-004](./BE-004_error-handling-and-flow-control.md)) |
| `Application` | Use cases (command and query handlers), ports (interfaces) for everything outside the core, e.g. `IUnitOfWork`, `IUserContext`, `IUserSessionService`, `IAcademicTeacherQueryService` | `Domain` |
| `Infrastructure` | Adapters: EF Core (`AppDbContext`, migrations, repositories, query services), USOS API integration, JWT issuing and token validation parameters | `Application`, `Domain` |
| `Presentation` | ASP.NET Core Web API: controllers, request DTOs, cookies, HTTP authentication setup, `IUserContext` implementation | `Application`; `Infrastructure` only from `Program.cs` |

---

- Inner layers declare interfaces, outer layers implement them. Classes declare dependencies via constructor injection and framework [IoC container](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/dependency-injection?view=aspnetcore-11.0) manages them. Repository interfaces live in `Domain`, all other ports in `Application`.
- Each layer exposes one DI extension method that registers everything it owns (`AddApplication`, `AddInfrastructure`, `AddPresentation`). `Program.cs` (app entrypoint) composes them and is the only code in `Presentation` allowed to use `Infrastructure`.
- The rules for `Domain` and `Application` are enforced at compile time by project references. The `Presentation` -> `Infrastructure` rule is a convention checked in code review.

## Consequences
### (+):
- `Domain` and `Application` are covered by fast unit tests with mocks, without a database or web server.
- A controller cannot query the database and the domain knows nothing about EF Core or HTTP.
- Technologies sit behind interfaces, so they can be swapped or mocked.

### (-):
- A single feature spreads across several layers. It could need an aggregate, a handler, DTOs, interfaces and their implementations.
- Developers used to traditional controller-service-repository layering need time to adjust.
- Even simple operations travel through all layers.

## Alternatives
Considered options and why we rejected them:

1. **Traditional n-tier layered architecture (controller -> service -> repository):** Rejected as database becomes the foundation, business logic gets coupled to it, and the domain model tends to become anemic and testable only through slow integration tests.

2. **Model-View-Controller** Rejected, because MVC is a UI delivery pattern. Used alone for a backend API, it leads to bloated controllers that mix HTTP, persistence and business rules.

## Links to external or internal resources
- [The Clean Architecture by Robert C. Martin](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html) - the base article explaining the dependency rule.

- [Hexagonal Architecture (aka ports and adapters) by Alistair Cockburn](https://alistair.cockburn.us/hexagonal-architecture) - original article that explains the concept of isolating the core logic using interfaces.

- [Common web application architectures by Microsoft](https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures) - about monolithic applications, layers and clean architecture

- [Unpacking the Layers of Clean Architecture – Domain, Application, and Infrastructure Services by Daniel Mackay](https://www.dandoescode.com/blog/unpacking-the-layers-of-clean-architecture-domain-application-and-infrastructure-services) - clean architecture overview and what the term __service__ means depending on layer.

- [The Software Architecture Chronicles by Herberto Graça](https://herbertograca.com/2017/07/03/the-software-architecture-chronicles/) - in depth overview about different software architecture starting from the beginning of software engineering. The one that summarizes everything is [here](https://herbertograca.com/2017/11/16/explicit-architecture-01-ddd-hexagonal-onion-clean-cqrs-how-i-put-it-all-together/)

- [Hexagonal Architecture by Bartosz Dąbek](https://www.bdabek.pl/architektura-hexagonalna/) - in Polish