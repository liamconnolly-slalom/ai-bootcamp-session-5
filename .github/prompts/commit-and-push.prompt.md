---
description: "Analyze changes, generate commit message, and push to feature branch"
tools: ['read', 'execute', 'todo']
---

# Commit and Push Changes

Analyze current changes, generate a conventional commit message, and push to a feature branch.

## Input

Branch Name: ${input:branchName:Enter branch name (e.g., feature/add-delete-endpoint)}

## Instructions

### 1. Verify Branch Name Provided

**If branch name is empty or not provided:**
- Stop and ask the user to provide a branch name
- Explain branch naming conventions:
  - `feature/<descriptive-name>` - For new features
  - `fix/<descriptive-name>` - For bug fixes
  - Example: `feature/add-delete-endpoint`

### 2. Analyze Changes

**Check what has changed:**
```bash
git status
```

**View detailed changes:**
```bash
git diff
```

**Analyze:**
- Which files were modified?
- What functionality was added/changed/removed?
- Are changes focused on a single concern?

### 3. Generate Conventional Commit Message

**Use conventional commit format from `.github/copilot-instructions.md`:**

**Format:** `<type>: <description>`

**Types:**
- `feat:` - New feature
- `fix:` - Bug fix
- `test:` - Test additions or modifications
- `chore:` - Maintenance tasks
- `docs:` - Documentation changes
- `refactor:` - Code refactoring without behavior change
- `style:` - Code formatting (not CSS)

**Guidelines:**
- Use imperative mood ("add" not "added")
- Keep description concise but descriptive
- Focus on WHAT changed, not HOW
- Example: `feat: add DELETE endpoint for todos`
- Example: `test: add validation tests for POST endpoint`
- Example: `fix: resolve toggle bug setting completed to true`

**Generate message based on the changes analyzed.**

### 4. Create or Switch to Branch

**Check if branch exists:**
```bash
git branch --list <branch-name>
```

**If branch doesn't exist:**
```bash
git checkout -b <branch-name>
```

**If branch exists:**
```bash
git checkout <branch-name>
```

### 5. Stage All Changes

```bash
git add .
```

**Verify staged changes:**
```bash
git status
```

### 6. Commit with Generated Message

```bash
git commit -m "<generated-message>"
```

**Example:**
```bash
git commit -m "feat: add DELETE endpoint for todos"
```

### 7. Push to Remote Branch

**CRITICAL:** Only push to the user-provided branch name, never to `main`.

```bash
git push origin <branch-name>
```

**If first push of new branch:**
```bash
git push -u origin <branch-name>
```

### 8. Verify Push Success

**Check output for:**
- ✅ Success message from git
- ✅ Remote branch created/updated
- ✅ Commit SHA displayed

**Report to user:**
- Branch name
- Commit message used
- Push status (success/failure)
- Next steps (e.g., "Ready for PR" or "Continue with next step")

## Safety Checks

**Before committing, verify:**
- [ ] Tests are passing (recommend running `npm test`)
- [ ] Linting is clean (recommend running `npm run lint`)
- [ ] Changes are staged correctly
- [ ] Commit message follows conventions
- [ ] Pushing to correct branch (NOT main)

**If safety checks fail:**
- Warn user about issues
- Recommend fixing tests/lint before committing
- Ask if they want to proceed anyway or fix first

## Error Handling

**If git operations fail:**
- Show the error message
- Explain likely cause
- Suggest resolution
- Common issues:
  - Merge conflicts: Need to resolve manually
  - Branch protection: May require PR instead
  - Authentication: May need to configure git credentials

## Example Execution

```
User: /commit-and-push feature/delete-endpoint

1. Analyzing changes...
   → Modified: packages/backend/src/app.js
   → Added DELETE /api/todos/:id endpoint
   
2. Generated commit message: "feat: add DELETE endpoint with 404 handling"

3. Creating branch feature/delete-endpoint...
   → Branch created successfully
   
4. Staging changes...
   → 1 file staged
   
5. Committing...
   → Commit created: abc123f
   
6. Pushing to origin/feature/delete-endpoint...
   → Push successful
   
✅ Complete! Your changes are now on the feature/delete-endpoint branch.
   Next: Create a PR or continue with the next development step.
```

## Remember

> "Clean commits tell a story. Each commit should represent one logical change with a clear, conventional message."

Always ensure code quality (tests passing, lint clean) before committing. This maintains project integrity and makes reviews easier.
