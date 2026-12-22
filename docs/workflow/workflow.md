# Workflow

How we plan and deliver work on PutWiki.

## Work cycle

### Meetings & decision making

- We meet weekly to review progress, blockers and priorities. Notes from every meeting are on [AKAI's Google Drive](https://drive.google.com/drive/u/1/folders/1cH3tak3CIDcT1kPCZ9xzqBoHhE2RHrGA) (access restricted to club members).
- We discuss tasks in progress on the [kanban board](https://github.com/orgs/akai-org/projects/23) (GitHub Projects) and assign new ones.
- When needed we use a Figma board for design, brainstorming and visual references.

### Issues

Every issue is created from a template, which also sets its `type:` label. Add `area:`, `prio:` and other labels by hand.

| Issue | What it is | Closed when |
|---|---|---|
| **Business Case** | A business case from the [product documentation](../product/README.md). Parent of Use Case issues. | All its Use Cases are closed and it works end to end in production. |
| **Use Case** | A use case from the functional requirements. Parent of Task issues, usually one for the backend and one for the frontend. | All its Tasks are closed and its acceptance criteria are met. |
| **Task** | A piece of work in one part of the codebase. It can also stand alone, e.g. infrastructure work. | Its PR is merged. |
| **Bug** | Something that doesn't work as expected. | Its PR is merged. |

Issues refer to the identifiers from the product documentation (`UC-01`, `BR-01`, `NFR-01`) instead of repeating requirements.

### Working on issues

1. Pick an unassigned **Task** or **Bug** from **Backlog**. Skip issues prefixed with `WIP`: they are not ready yet.
2. Assign it to yourself and move it to **In Progress**.
3. Read the requirements it refers to.
4. Create a branch following the [branching strategy](./git.md#branching-strategy).
5. Complete the work following the [code style](./code-style.md).

### Review & delivery

1. Open a PR following the [PR lifecycle](./git.md#pull-request-pr-lifecycle) and link it to the issue.
2. Move the issue to **In Review** and notify the team.
3. After you merge the PR, the linked issue automatically moves to **Done**.
4. [Deploy your change](../architecture/deployment.md#how-to-deploy-released-changes-to-production) and check that it works on production.
5. If it was the last open Task of a Use Case, check the acceptance criteria of the Use Case and close it.
