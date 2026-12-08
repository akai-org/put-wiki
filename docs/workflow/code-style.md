# Code style guidelines

## General Rules

1. Follow standard naming conventions related to the technology used (platform, language, frameworks/libraries). Use English only.
2. When possible, adhere to principles/guidelines such as KISS, DRY, SOLID, etc.

## Frontend

We use a configured `ESLint` [config](https://github.com/akai-org/put-wiki/blob/main/client/eslint.config.js) and `Prettier` [config](https://github.com/akai-org/put-wiki/blob/main/client/.prettierrc).

## Backend

Formatting is enforced via the `.editorconfig` settings [config](https://github.com/akai-org/put-wiki/blob/main/server/.editorconfig)

**Before committing:**  
A shell script managed by `husky` (pre-commit git hook) checks for changes in both
the frontend and backend and runs formatters for them automatically.

If you push while skipping hooks, the CI will still reject the changes.
