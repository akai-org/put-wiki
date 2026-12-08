# BE-005 Monolithic architecture with logical boundaries

## Status
Accepted

## Context
We have four primary business areas identified so far: Users, Academic Teachers (lecturers), Opinions and Courses. Our architecture ([BE-001](./BE-001_dependency-inversion-and-domain-isolation.md)) already separates business logic from infrastructure.

We need to decide the deployment unit and the structural boundaries of the system. Our team is small, requirements are evolving and the boundaries between business areas are not fully understood yet, so we need maximum development speed and simplicity, while keeping a path to stricter modularization.

## Decision
We build the backend as a standard monolith with logical boundaries.

- The whole backend is built, tested and deployed as a single ASP.NET Core application.
- We keep One EF Core `AppDbContext` and one PostgreSQL database. `AppDbContext` and `Migrations/` live in the root of the `Infrastructure` project.
- Every layer groups code by business capability, with the same feature name in each layer (vertical slices architecture):
  - `Domain/<Feature>/`
  - `Application/Features/<Feature>/`
  - `Infrastructure/Features/<Feature>/`
  - `Presentation/Features/<Feature>/`
- Shared code stays outside the feature folders, e.g. `Auth/` (in Application, Infrastructure and Presentation), `Usos/` (USOS integration in Infrastructure), `Common/` (shared HTTP code in Presentation), `Abstractions/` (ports shared by features in Application) and `Extensions/` (DI registration of each layer).
- Despite the shared codebase and database, we keep business concepts separated and avoid unnecessary coupling between features.
- When a feature becomes large, needs independent deployment or has clear ownership, we will evaluate a modular monolith.

## Consequences
### (+):
- Features spanning several business areas (e.g. a course with its opinions and lecturers) need no inter-module communication or event buses.
- A single deployable unit is easy to host, scale horizontally and monitor. CI/CD stays simple.
- Renaming, moving or merging concepts is cheap while boundaries are not hidden behind module interfaces.
- Feature folders and our defined architecture make a later move to a modular monolith easier.

### (-):
- A shared codebase and database make it easy to blur business boundaries without disciplined code reviews.
- Build times, deployment times and system complexity grow with the application.
- Even a small change requires redeploying the whole application.
- A crash or memory leak in one feature takes down the entire API.

## Alternatives
Considered options and why we rejected them:

2. **Modular monolith:** Rejected for now. Our business areas are highly interconnected, so strict module isolation from the beginning would slow development. We will revisit it when specific features become large and well understood.

## Links to external or internal resources
- [MonolithFirst by Martin Fowler](https://martinfowler.com/bliki/MonolithFirst.html)
- [Modular Monolith: A Gentle Introduction by Daniel Mackay](https://www.dandoescode.com/blog/modular-monolith/a-gentle-introduction)
- [Majestic Monolith by David Heinemeier Hansson](https://m.signalvnoise.com/the-majestic-monolith/)
- [Modular Monoliths • Simon Brown • GOTO 2018](https://www.youtube.com/watch?v=5OjqD-ow8GE)