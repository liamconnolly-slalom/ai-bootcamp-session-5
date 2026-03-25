---
description: "Validate that all success criteria for the current step are met"
agent: "code-reviewer"
tools: ['codebase', 'search', 'read', 'execute', 'web', 'todo']
---

# Validate Step Success Criteria

Validate that all success criteria for the specified step have been met before proceeding.

## Input

Step Number: ${input:stepNumber:Enter step number (e.g., 5-0, 5-1, 5-2)}

## Instructions

### 1. Validate Step Number Format

**Check that step number is provided and valid:**
- Format should be: `X-Y` (e.g., `5-0`, `5-1`, `5-2`)
- If invalid or missing, ask user to provide correct format

### 2. Find the Exercise Issue

**Use gh CLI to locate the main exercise issue:**
```bash
gh issue list --state open
```

**Look for:**
- Issue with "Exercise:" in the title
- This is the main issue containing all step instructions

**Extract the issue number.**

### 3. Get Issue Content with All Comments

```bash
gh issue view <issue-number> --comments
```

This retrieves:
- Original issue description
- All step comments with instructions
- Success criteria for each step

### 4. Locate the Specific Step

**Search for the step heading:**
```
# Step {stepNumber}: [Title]
```

**Example:** For step `5-1`, search for `# Step 5-1:`

**Extract the entire step content** including:
- Step description
- Activity instructions
- **Success Criteria section** (this is what we validate)

### 5. Parse Success Criteria

**Find the Success Criteria section:**
```markdown
## Success Criteria

- [ ] Criterion 1
- [ ] Criterion 2
- [ ] Criterion 3
```

**Extract all criteria** that need to be validated.

### 6. Validate Each Criterion

**For each criterion, check the current workspace state:**

**Common validation patterns:**

**✅ "Tests passing":**
```bash
npm test
```
Check exit code and output for pass/fail status.

**✅ "File exists" / "Code implemented":**
```bash
ls -la <file-path>
```
Or use codebase search to verify implementation.

**✅ "No lint errors":**
```bash
npm run lint
```
Check for zero errors in output.

**✅ "Endpoint returns X":**
- Check test output for endpoint coverage
- Review implementation in code

**✅ "Component renders Y":**
- Check React Testing Library test output
- Or inspect component code

### 7. Generate Validation Report

**For each criterion, report:**
- ✅ **PASS** - Criterion met with evidence
- ❌ **FAIL** - Criterion not met with specific issue
- ⚠️ **PARTIAL** - Partially met with notes

**Format:**
```
## Validation Report for Step {stepNumber}

### Success Criteria Status

1. ✅ All backend tests passing
   Evidence: npm test shows 12/12 passing

2. ✅ POST /api/todos endpoint implemented
   Evidence: Found implementation in packages/backend/src/app.js

3. ❌ No ESLint errors
   Issue: 3 errors found in app.js (no-unused-vars)
   Action needed: Run /code-reviewer to fix lint issues

4. ⚠️ Frontend displays created todos
   Note: Implementation complete but needs manual browser verification
   Action needed: Start app and verify in browser

### Overall Status: 2/4 Complete

### Next Actions:
1. Fix ESLint errors using @code-reviewer agent
2. Test manually in browser
3. Once all criteria pass, run /commit-and-push with branch name
```

### 8. Provide Specific Guidance

**For failed criteria:**
- Explain exactly what's missing or wrong
- Suggest which agent or prompt to use next
- Provide specific commands to run

**For passed criteria:**
- Confirm with evidence (test output, file existence, etc.)
- Build confidence that work is complete

**Overall assessment:**
- Are all criteria met? → User can proceed to `/commit-and-push`
- Some criteria failed? → Provide clear next steps to complete them
- Ready for next step? → Mention they can run `/execute-step` for next step

### 9. Test Execution

**Run test suites to gather evidence:**
```bash
# Backend tests
cd packages/backend && npm test

# Frontend tests
cd packages/frontend && npm test

# Linting
npm run lint
```

**Parse test output:**
- Total tests run
- Pass/fail count
- Specific failures if any
- Coverage metrics if available

### 10. Code Verification

**Use codebase search to verify implementations:**
- Check if functions/endpoints exist
- Verify required files are present
- Confirm expected behavior is implemented

**Examples:**
```bash
# Check if POST endpoint exists
grep -n "app.post('/api/todos" packages/backend/src/app.js

# Verify component exists
ls -la packages/frontend/src/components/TodoItem.js
```

## Important Notes

**This is a VALIDATION step, not an implementation step:**
- You are checking work that should already be done
- You are NOT fixing issues (unless trivial)
- You are GUIDING the user on what still needs to be completed

**If major work is needed:**
- Don't implement it here
- Direct user to appropriate prompt or agent:
  - Missing features → `/execute-step` or `@tdd-developer`
  - Lint errors → `@code-reviewer`
  - Test failures → `@tdd-developer`

## Output Format

Provide a clear, structured report:
1. Step number and title
2. Checklist of criteria with status (✅/❌/⚠️)
3. Evidence for each criterion
4. Overall completion percentage
5. Specific next actions if incomplete
6. Confirmation if ready to commit and push

## Example Validation

```
## Validation Report for Step 5-1

### Step: Implement POST Endpoint

### Success Criteria Status

✅ 1. POST /api/todos endpoint implemented
   Evidence: Endpoint defined at packages/backend/src/app.js:25-35

✅ 2. Returns 201 status with new todo
   Evidence: Test "should create a new todo" passes

✅ 3. Validates required fields (title)
   Evidence: Test "should return 400 for missing title" passes

✅ 4. All backend tests passing
   Evidence: npm test output shows 10/10 passing

✅ 5. No lint errors
   Evidence: npm run lint shows 0 errors, 0 warnings

### Overall Status: 5/5 Complete (100%)

### Next Actions:
✅ All criteria met! Ready to commit.
→ Run: /commit-and-push feature/post-endpoint

Great work following TDD! All tests are green and code is clean.
```

## Remember

> "Validation is about evidence, not assumptions. Check, don't guess."

Provide concrete evidence for each criterion and guide the user clearly on any remaining work.
