# Contributing to AgentForge

## Project Origin

AgentForge was originally created by Valentin Reymond.

Contributions are welcome.

## Development setup

Use Node.js 22.13 or later.

```sh
npm install
npm run dev
```

`npm run check` runs every check that continuous integration runs: linting, formatting, type checking, tests and build.

## Branches

- `master` holds stable versions.
- `develop` integrates the features of the next version. Create branches from it and target it with pull requests.

## Making a change

1. Create a branch from `develop` dedicated to a single change, such as `feat/agent-import`.
2. Keep the change focused and follow the conventions already used in the code. `.editorconfig` defines the formatting basics.
3. Add or update tests when behavior changes.
4. Record notable changes under `[Unreleased]` in [CHANGELOG.md](CHANGELOG.md).
5. Run `npm run check`.
6. Open a pull request to `develop` that explains what changes and why.

## Conventions

- Commits follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/).
- Documentation and code comments are written in English.
- Versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).
- Never commit secrets, credentials, or personal configuration.

Report security issues as described in [SECURITY.md](SECURITY.md), not in a public issue.
