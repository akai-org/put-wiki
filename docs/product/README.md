# Product Documentation

This is the entry point to PutWiki's product documentation. Each document below builds on the one before.

| Document | What it answers |
|---|---|
| [Product vision](./vision.md) | Why PutWiki exists, for whom, which principles guide it and what it does not do. |
| [Glossary](./GLOSSARY.md) | What each domain term means, its Polish equivalent and which words to avoid. |
| [Business cases](./business-cases.md) | How people achieve their goals with PutWiki. |
| [Functional requirements](./requirements/functional.md) | What PutWiki does, as use cases + post-MVP plans. |
| [Business rules](./requirements/business-rules.md) | The constraints every use case respects. |
| [Non-functional requirements](./requirements/non-functional.md) | How well PutWiki must work: performance, reliability, security, privacy and more. |

## Identifiers

Business cases, use cases, business rules and non-functional requirements have stable identifiers (`BC1`, `UC-01`, `BR-01`, `NFR-01`). An identifier never changes and is never reused, so code and issues can refer to it safely.

## Planning

Work is planned in [GitHub Projects](https://github.com/orgs/akai-org/projects/23):

- each **business case** is tracked as one Business Case issue,
- each **use case** is tracked as one Use Case issue, a child of its Business Case issue,
- each Use Case issue has **Task** type issues as its children, usually one for the backend and one for the frontend.

Issues refer to the identifiers above instead of repeating the requirements.
