# Contributing to MyHealthPal

Thank you for your interest in contributing to MyHealthPal! This document outlines the guidelines for contributing to this project.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/MyHealthPal.git`
3. Create a new branch: `git checkout -b feature/your-feature-name`
4. Set up the project following [docs/setup.md](docs/setup.md)

## Branch Naming

Use the following prefixes for branch names:

- `feature/` — new features (e.g. `feature/dark-mode`)
- `fix/` — bug fixes (e.g. `fix/login-redirect`)
- `docs/` — documentation updates
- `refactor/` — code refactoring without behavior change
- `chore/` — dependency updates, config changes

## Commit Message Format

Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>: <short description>

<optional body>
```

Types: `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`

Examples:
```
feat: add radius filter to healthcare map
fix: resolve microphone permission error on Safari
docs: update setup instructions for Windows
```

## Code Style

### Frontend (TypeScript / React)
- Use functional components with hooks
- Prefer `const` over `let`
- Use Tailwind CSS classes — avoid inline styles
- No `console.log` in production code
- Fix all TypeScript type errors — no `any` unless absolutely necessary

### Backend (Java / Spring Boot)
- Follow standard Java naming conventions
- Use constructor injection for dependencies
- Keep controllers thin — business logic belongs in services
- Document public API endpoints

### Python (Flask / ML)
- Follow PEP 8
- Add docstrings to functions
- Keep model loading outside of request handlers

## Pull Request Guidelines

Before submitting a PR:

- [ ] Code compiles/builds without errors
- [ ] No `console.log` or debug code left in
- [ ] TypeScript errors resolved
- [ ] PR description explains what changed and why
- [ ] Screenshots included for UI changes

## Reporting Issues

Use the GitHub Issues tab. Include:
- Steps to reproduce
- Expected vs actual behavior
- Browser/OS version if relevant
- Screenshots or error logs

## Code of Conduct

Be respectful, constructive, and collaborative. This project exists to make healthcare more accessible — keep that mission in mind.
