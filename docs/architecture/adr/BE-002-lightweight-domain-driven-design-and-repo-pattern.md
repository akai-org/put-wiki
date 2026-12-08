# BE-002 Lightweight domain driven design and repository pattern

## Status
Accepted

## Context
In many web applications business rules end up scattered across controllers and many services, while data objects form an anemic domain model which includes only state with public setters. Any code can then put an object into an invalid state, and required validations can be easily omitted/forgotten.

We need the business rules be included inside the objects they govern, so that creating an invalid state through the domain model is significantly harder.

## Decision
We adopt lightweight **Domain-Driven Design** concepts combined with the **Repository pattern**.

- **Rich aggregates:** no public setters (properties are get-only, `private set` or `init`). State changes only through behavior methods (e.g. `user.UpdateNickname(...)`), new instances only through static factory methods (e.g. `User.Create(...)`). A private parameterless constructor exists only for EF Core.
- **Value objects:** small immutable `record` types that validate themselves when created (e.g. `Nickname`, `AcademicTeacherSlug`).
- **Aggregate boundaries:** an aggregate is the unit of consistency and is loaded and saved as a whole. Aggregates reference each other by ID only, without navigation properties. Each aggregate has exposed aggregate root which acts as an entrypoint to aggregate and protects business invariants.
- **Use cases spanning multiple aggregates:** When use case needs to get access to more than one aggregate load them via their repositories and save all modifications to aggregates with IUnitOfWork abstraction. In this case we will postpone using domain events to reduce complexity (but still keep use cases small)
- **Repositories:** one per aggregate root. Interfaces live in `Domain/<Feature>/`, implementations in `Infrastructure/Features/<Feature>/`. Repositories only load, add aggregates and perform various business related checks, but never save. A use case (in Application layer) commits its changes once through `IUnitOfWork.SaveChangesAsync` (So that all operations within use case occur in one transaction).
- **Domain rules live in code, while cross-aggregate constraints are checked before persisting changes and enforced by the database:** Business invariants are implemented in the domain model, whereas rules requiring external lookups (e.g. nickname uniqueness) are checked in the command handler via repository/service interfaces and backed by database constraints.
- **Persistence mapping** lives in Infrastructure: EF Core `IEntityTypeConfiguration` classes, backing fields and value converters for value objects. The `Domain` project has no EF Core attributes and doesnt reference it.

## Consequences
### (+):
- Business rules cannot be bypassed, so an invalid domain object cannot be created through the domain model.
- State and behavior live in the same file.
- The Domain layer uses the language of our domain ([Ubiquitous Language](https://martinfowler.com/bliki/UbiquitousLanguage.html)).

### (-):
- Encapsulated aggregates need explicit EF Core configuration (backing fields, value converters) which requires additional code.
- Changing a single property requires loading the whole aggregate. Reads avoid this cost, see [BE-003](./BE-003_read-and-write-separation.md).

## Alternatives
Considered options and why we rejected them:

1. **Anemic domain model with logic in services:** Rejected. ntities become "dumb", validation logic gets duplicated across services and is easily missed.

2. **[Active record pattern](https://archpatterns.io/patterns/active-record/):** Rejected. It couples domain logic to database schema.

3. **Full DDD, CQRS with event sourcing:** Rejected. Massive over-engineering for us; event stores and eventual consistency add operational and debugging complexity we do not need. Our architecture uses only small subset of these concepts.

## Links to external or internal resources

- [The repository design pattern by Arnaud Langlade](https://www.arnaudlanglade.com/repository-design-pattern/)

- [Anemic Domain Model by Martin Fowler](https://martinfowler.com/bliki/AnemicDomainModel.html)

- [Design a microservice domain model by Microsoft](https://learn.microsoft.com/en-us/dotnet/architecture/microservices/microservice-ddd-cqrs-patterns/microservice-domain-model)

- [DDD Modelling - Aggregates vs Entities: A Practical Guide by Daniel Mackay](https://www.dandoescode.com/blog/ddd-modelling-aggregates-vs-entities)

- [Domain Driven Design: Patterns for Aggregate Creation Mastery](https://www.dandoescode.com/blog/domain-driven-design-patterns-for-aggregate-creation-mastery)

- [Domain-Driven Design by Herberto Graça](https://herbertograca.com/2017/09/07/domain-driven-design/)

- [Domain Driven Design by Bartosz Dąbek](https://www.bdabek.pl/domain-driven-design/) - in Polish

- [Anemic Domain Model vs Rich Domain Model - What is it? by Bartosz Dąbek](https://www.bdabek.pl/anemic-domain-model-vs-rich-domain-model/) - in Polish

- [Aggregate Design in DDD - Rules, Boundaries, and Consistency](https://milanjovanovic.tech/blog/aggregate-design-ddd)

- [Aggregate Root in DDD: Rules and Implementation](https://milanjovanovic.tech/blog/aggregate-root-ddd)