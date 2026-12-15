# Contributing Guide

## Who can join?

The project is developed within the AKAI student research group at Poznan University of Technology.  
👉 [AKAI Discord project channel - access restricted to club members](https://discordapp.com/channels/768494845634412624/1449463337837527093)

- **Want to help?** If you're not part of the team but have an idea or found a bug - post on the Discord channel or open an issue (we use issue templates).
- **Want to join the team?** Message us on the `put-wiki` channel on the AKAI server.

---

## Getting started

The simplest way to run the whole PutWiki on your computer is to use Docker:
```bash
docker compose up
```

However this is only to preview app in development environment*. <br>
If you want to develop you need to complete steps below.

*because compose file doesn't include any bind mounts or watching to detect code changes.

> [!NOTE]
> Besides running `docker compose up` you also need to fill in all `.env.example` files to be able to run entire stack.

### 1. Requirements

Make sure you have installed:

- **Frontend**: Bun
- **Backend**: .NET Platform
- **General**: Docker

Please check which versions are used in [client](client/README.md) and [server](server/README.md) READMEs.

### 2. Setup

- Clone the repository.
- Follow the instructions in [client/README.md](client/README.md) and [server/README.md](server/README.md) to run the development environment.

### 3. Git hooks (optional)

If you want to have autoformatting before each commit you should run `bun install` in the project root directory. This step is not required, but highly recommended as our CI pipeline will frequently fail at formatting check step without this setup.

---

## Workflow

We manage and plan the project using a (more or less 😉) agile approach.

A detailed description of our workflow (task planning, issues, branching strategy, etc.) can be found here: [git](docs/workflow/git.md), [workflow](docs/workflow/workflow.md)

---

### TL;DR

1. Pick a task from the repo **Projects** tab (if you don’t see it, contact us on Discord).
2. Create a branch from `main`, e.g. `ID-task-name`, where `ID` is the issue number.
3. Work locally and commit frequently.
4. Open a Pull Request (PR) to `main` branch.
5. Once all status checks (CI) pass and you receive at least one approval, merge it. CD pipeline will create release if you changed anything related to `client/` or `server/` directories.
6. Manually deploy your released changes. See [deployment docs](docs/architecture/deployment.md#how-to-deploy-released-changes-to-production) for more details.
7. Check that your feature works as expected on production.

Done!

---

## Code standards

We follow standard coding conventions. Formatting and linting are automated.

- **Frontend**: Prettier + ESLint
- **Backend**: `dotnet format`, .editorconfig and SonarAnalyzer

Configuration details and best practices:   [Code style guidelines](docs/workflow/code-style.md)

---

Product documentation can be found in the [`docs/product/`](docs/product/) folder.
