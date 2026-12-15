# Git Workflow

We work with Git following **[Trunk-based development](https://www.atlassian.com/continuous-delivery/continuous-integration/trunk-based-development)**.

## Branching Strategy

1. **`main`**: Code gets here only through a PR that passed CI and review. Merging releases a new version of each changed app (`client`, `server`), but doesn't deploy it. Deployment is a separate, [manual step](../architecture/deployment.md#how-to-deploy-released-changes-to-production).
2. **Feature branches**: Short-lived, created from `main`.
   - Naming convention: `ID-short-desc`, where ID is the issue ID.

## Commits

We name commit messages according to **[Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/)**, e.g. `feat: add welcome page`.

The PR title must follow the same convention, because after a squash merge it becomes the commit message on `main`.

## Pull Request (PR) Lifecycle

1. **Draft**: To trigger CI or show unfinished code, open a PR from the provided template and mark it as Draft, or at least prefix its title with `WIP:`.
2. **Ready**: When the code is ready, mark it as "Ready for review" and post it on Discord `Review PR` thread on [put-wiki channel](https://discord.com/channels/768494845634412624/1467612224079007855).
3. **Review**: Requires **at least 1 approval** from another team member.
4. **Merge**:
   - Merge only via **Squash and Merge** – other options are blocked for consistency.
   - Why? To keep `main` history linear and clean (one commit per task/feature) and avoid multiple commits like "fix typo", "wip".
   - **NOTE:** only PR creators should merge the changes, not reviewers or anybody else.
5. **Deploy**: As the author, deploy your change and check that it works on production. See the [deployment docs](../architecture/deployment.md#how-to-deploy-released-changes-to-production).

## Rules

- Do not commit directly to `main` (anyway it's blocked by branch protection rules).
- Before asking for PR review, update your branch to resolve conflicts and keep it up-to-date (you can use "update branch" button in PR on GitHub).
- Do not commit secrets. Keep them in `.env` files and commit only the matching `.env.example` files.
