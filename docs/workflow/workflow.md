# Workflow strategy

Behold our grand plan of making a PutWiki.

## Work cycle

We meet weekly. We upload notes from every meeting on [AKAI's google drive](https://drive.google.com/drive/u/1/folders/1cH3tak3CIDcT1kPCZ9xzqBoHhE2RHrGA) (access restricted to club members).

### Meetings & decision making

- We hold brief planning meetings to review progress, blockers, and priorities.
- We discuss tasks in progress on [kanban board](https://github.com/orgs/akai-org/projects/23) (Github Projects) and assign new ones.
- When needed we use Figma board for design, brainstorming and visual references.

In **Backlog** column there are tasks ready to be picked for next iterations (unless marked with WIP prefix). Collaborators assign themselves to tasks and move them to **In progress** column. 

All issues use templates with at least summary and acceptance criteria. They also have assigned various prefix labels such as: `area:`, `type:`, `prio:` and other labels.

Issues form a hierarchy: a **Business Case** issue is the parent of its **Use Case** issues, and each Use Case issue is the parent of its **Task** issues, usually one for the backend and one for the frontend. Issues refer to the identifiers from the [product documentation](../product/README.md#planning) (`UC-01`, `BR-01`, `NFR-01`) instead of repeating requirements.

### Working on issues

1. Pick an unassigned issue not prefixed with WIP from **Backlog**.
2. Assign it to yourself and move it to **In Progress**.
3. Create a branch following [branching guidelines](/docs/workflow/git.md).
4. Complete the work and prepare a PR.

### Review & feedback

1. Open a PR following [PR lifecycle](/docs/workflow/git.md).
2. Move the issue to **In Review**.
3. Notify the team for review.
4. After you merge it, the issue automatically moves to **Done**.

> [!IMPORTANT] 
>As an author of feature you should also deploy your change and verify whether it works correctly also on production. Please follow steps listed in [deployment docs](../architecture/deployment.md#how-to-deploy-released-changes-to-production)
