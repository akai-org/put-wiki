# Architecture Documentation

This is the entry point to PutWiki's architecture documentation. PutWiki is a React web app backed by a monolithic ASP.NET Core API and a PostgreSQL database. It relies on USOS to verify students and to import academic data.

| Document | What it answers |
|---|---|
| [Backend architecture](../../server/README.md#architecture-overview) | How the server is split into layers and features. |
| [Frontend architecture](../../client/README.md#architecture--development-conventions) | Which conventions the client follows. |
| [Deployment](./deployment.md) | How PutWiki is built, hosted and released. |
| [Architecture Decision Records](./adr/) | Why we made specific technical decisions. |

## Diagrams

The diagrams follow the [C4 model](https://c4model.com/introduction).

### Context

Who uses PutWiki and which external systems it depends on.

```mermaid
flowchart TD
    Visitor([Visitor]) -->|signs in| PutWiki[PutWiki]
    Student([Student]) -->|reads and shares opinions| PutWiki
    Admin([Administrator]) -->|moderates content| PutWiki
    PutWiki -->|verifies students, imports data| USOS[USOS]

    classDef person fill:#1e3a8a,stroke:#172554,color:#fff
    classDef internal fill:#0369a1,stroke:#0c4a6e,color:#fff
    classDef external fill:#57606a,stroke:#32383f,color:#fff
    class Visitor,Student,Admin person
    class PutWiki internal
    class USOS external
```

### Containers

Which applications and data stores PutWiki consists of and how they communicate.

```mermaid
flowchart TD
    Visitor([Visitor]) --> Client
    Student([Student]) --> Client
    Admin([Administrator]) --> Server

    subgraph PutWiki
        Client["Web app<br/>(React)"] -->|JSON/HTTPS| Server["API<br/>(ASP.NET Core)"]
        Server -->|reads and writes| DB[("Database<br/>(PostgreSQL)")]
    end

    Server -->|JSON/HTTPS| USOS[USOS API]

    classDef person fill:#1e3a8a,stroke:#172554,color:#fff
    classDef internal fill:#0369a1,stroke:#0c4a6e,color:#fff
    classDef external fill:#57606a,stroke:#32383f,color:#fff
    class Visitor,Student,Admin person
    class Client,Server,DB internal
    class USOS external
```

In the MVP, Administrators work only through the API, without a user interface.
