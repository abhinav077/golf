# AGENTS.md

## Project Context

This project uses a lightweight context system.

Always understand the project through the files in the `context/` directory, then load the relevant implementation guide before writing code.

---

# Always Read

Read these files before starting any task:

1. `context/project-overview.md`
2. `context/architecture.md`
3. `context/progress-tracker.md`

---

# Read When Required

### UI / Frontend

- `context/ui-context.md`
- `context/design.md`

### Backend / APIs

- `context/security-checklist.md`

### Coding Standards

- `context/code-standards.md`

### Feature Implementation

- Relevant file inside `implementation/`

Example:

```text
implementation/01-authentication.md

implementation/05-charity-module.md

implementation/08-admin-dashboard.md
```

---

# Development Workflow

For every feature:

1. Read the relevant implementation file.
2. Understand the feature requirements.
3. Implement the feature end-to-end.
4. Verify functionality.
5. Update `context/progress-tracker.md`.
6. Continue to the next implementation file.

---

# Rules

- Build one feature at a time.
- Do not implement future features early.
- Keep modules independent.
- Reuse existing components.
- Follow existing architecture.
- Follow code standards.
- Follow security requirements.
- Keep the application production-ready.

---

# If Requirements Are Missing

Never invent product behavior.

If requirements are missing:

1. Check the relevant implementation file.
2. Check the context files.
3. If still unclear, add the question to `context/progress-tracker.md` before continuing.

---

# Documentation

Update context files only when project-wide decisions change.

Update implementation files only when feature requirements change.

Update `context/progress-tracker.md` after every completed implementation step.

---

# Context Philosophy

- `context/` contains permanent project knowledge.
- `implementation/` contains feature-specific implementation details.
- The codebase is the source of truth after implementation.

Keep context concise, implementation detailed, and code clean.
