# GitHub Copilot Instructions

## Project Context

This is a full-stack TODO application with the following characteristics:
- **Frontend**: React application with modern UI components
- **Backend**: Express.js REST API with in-memory data storage
- **Development Approach**: Iterative, feedback-driven development with emphasis on testing
- **Current Phase**: Backend stabilization and frontend feature completion

## Documentation References

The project includes comprehensive documentation to guide development:

- [docs/project-overview.md](../docs/project-overview.md) - Architecture, tech stack, and project structure
- [docs/testing-guidelines.md](../docs/testing-guidelines.md) - Test patterns and standards
- [docs/workflow-patterns.md](../docs/workflow-patterns.md) - Development workflow guidance

Reference these documents when working on features or troubleshooting issues.

## Development Principles

This project follows strict development principles:

- **Test-Driven Development**: Follow the Red-Green-Refactor cycle for all changes
- **Incremental Changes**: Make small, testable modifications rather than large refactors
- **Systematic Debugging**: Use test failures as guides to identify and fix issues
- **Validation Before Commit**: Ensure all tests pass and no lint errors exist before committing

## Testing Scope

This project uses **unit tests and integration tests ONLY**:

- **Backend**: Jest + Supertest for API endpoint testing
- **Frontend**: React Testing Library for component unit and integration tests
- **Manual Testing**: Browser-based verification for full UI flows

**Important Testing Constraints**:
- ❌ DO NOT suggest or implement end-to-end test frameworks (Playwright, Cypress, Selenium)
- ❌ DO NOT suggest browser automation tools
- ✅ Focus on unit and integration tests only
- **Reason**: This lab environment is designed to focus on unit/integration testing without the complexity of e2e frameworks

### Testing Approach by Context

- **Backend API Changes**: 
  - Write Jest tests FIRST (RED)
  - Run tests to see them fail
  - Implement code to pass tests (GREEN)
  - Refactor if needed (REFACTOR)

- **Frontend Component Features**:
  - Write React Testing Library tests FIRST for component behavior (RED)
  - Run tests to see them fail
  - Implement component code to pass tests (GREEN)
  - Refactor if needed (REFACTOR)
  - Follow with manual browser testing for full UI flows

**This is true TDD**: Test first, then write code to pass the test.

## Workflow Patterns

Follow these development workflows:

### 1. TDD Workflow (Red-Green-Refactor)
1. Write a failing test for the desired behavior (RED)
2. Run the test suite to confirm it fails
3. Implement minimal code to make the test pass (GREEN)
4. Run the test suite to confirm it passes
5. Refactor code while keeping tests green (REFACTOR)
6. Repeat for next feature or fix

### 2. Code Quality Workflow
1. Run linter to identify issues: `npm run lint`
2. Categorize issues by type and severity
3. Fix issues systematically (one category at a time)
4. Re-run linter to validate fixes
5. Commit clean code

### 3. Integration Workflow
1. Identify the issue through test failures or bug reports
2. Debug to understand root cause
3. Write or update tests to cover the issue
4. Implement the fix
5. Verify end-to-end functionality (tests + manual verification)

## Agent Usage

This project has specialized agents for specific workflows:

### `tdd-developer` Agent
Use for:
- Writing new tests (unit or integration)
- Implementing features using TDD (Red-Green-Refactor)
- Debugging test failures
- Refactoring with test coverage

### `code-reviewer` Agent
Use for:
- Addressing ESLint errors and warnings
- Code quality improvements
- Identifying potential bugs or anti-patterns
- Ensuring code follows best practices

## Memory System

The project uses a structured memory system to capture and reference development knowledge:

- **Persistent Memory**: This file (`.github/copilot-instructions.md`) contains foundational principles and workflows that rarely change
- **Working Memory**: `.github/memory/` directory contains discoveries, patterns, and session learnings that evolve over time

### Memory Structure

- **`.github/memory/session-notes.md`** (Committed): Historical summaries of completed development sessions
- **`.github/memory/patterns-discovered.md`** (Committed): Reusable code patterns and anti-patterns discovered during development
- **`.github/memory/scratch/working-notes.md`** (Not Committed): Real-time notes for active development session

### How to Use

- **During Active Development**: Take notes in `.github/memory/scratch/working-notes.md` to track current task, findings, decisions, and blockers
- **At End of Session**: Summarize key findings into `.github/memory/session-notes.md` and document any recurring patterns in `.github/memory/patterns-discovered.md`
- **When Seeking Context**: Reference session notes and patterns to understand past decisions and avoid repeating mistakes
- **When Using AI**: AI agents can read these files to provide context-aware suggestions based on your documented patterns

See [`.github/memory/README.md`](memory/README.md) for comprehensive documentation on the memory system.

## Workflow Utilities

GitHub CLI commands are available for workflow automation:

### Issue Management
```bash
# List all open issues
gh issue list --state open

# View specific issue details
gh issue view <issue-number>

# View issue with all comments
gh issue view <issue-number> --comments
```

### Exercise Workflow
- The main exercise issue will have "Exercise:" in the title
- Individual steps are posted as comments on the main issue
- Use these commands when `/execute-step` or `/validate-step` prompts are invoked
- Always check issue comments for the latest step instructions

## Git Workflow

Follow these Git conventions:

### Conventional Commits
Use conventional commit format for all commits:
- `feat:` - New feature
- `fix:` - Bug fix
- `chore:` - Maintenance tasks
- `docs:` - Documentation changes
- `test:` - Test additions or modifications
- `refactor:` - Code refactoring without behavior change
- `style:` - Code formatting (not CSS)

Examples:
```bash
git commit -m "feat: add delete button to todo items"
git commit -m "fix: resolve issue with completed todos filter"
git commit -m "test: add integration tests for todo API endpoints"
```

### Branch Strategy
- **Feature branches**: `feature/<descriptive-name>`
- **Bugfix branches**: `fix/<descriptive-name>`
- Always branch from `main` or the current working branch

### Commit and Push Workflow
```bash
# Stage all changes
git add .

# Commit with conventional format
git commit -m "feat: descriptive message"

# Push to correct branch
git push origin <branch-name>
```

Always ensure tests pass and linting is clean before pushing.
