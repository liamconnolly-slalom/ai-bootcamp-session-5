---
description: "Execute instructions from the current GitHub Issue step"
agent: "tdd-developer"
tools: ['codebase', 'search', 'read', 'edit', 'execute', 'web', 'todo']
---

# Execute Issue Step

You are executing instructions from a GitHub Issue step using the `tdd-developer` agent workflow.

## Task

Execute the activities from the specified GitHub Issue step systematically, following TDD principles.

## Input

Issue Number: ${input:issueNumber:Enter issue number (press Enter to auto-find exercise issue)}

## Instructions

### 1. Find the Exercise Issue

**If issue number provided:**
- Use the provided issue number directly

**If issue number NOT provided:**
- Run: `gh issue list --state open`
- Find the issue with "Exercise:" in the title
- Extract the issue number

### 2. Get Issue Content with Comments

```bash
gh issue view <issue-number> --comments
```

This retrieves:
- Issue description
- All step comments posted to the issue
- Step instructions with `:keyboard: Activity:` sections

### 3. Parse the Latest Step Instructions

Look for step comments in the format:
```
# Step X-Y: [Title]
...
:keyboard: Activity:
- Task 1
- Task 2
```

Identify:
- The most recent step (highest step number not yet completed)
- All activity tasks within that step
- Any success criteria specified

### 4. Execute Activities Systematically

For each `:keyboard: Activity:` item:

**Follow TDD Workflow:**
1. **Understand the requirement** - What is being asked?
2. **Write test first** (if implementing new feature) - RED phase
3. **Run test to see it fail** - Verify test is correct
4. **Implement minimal code** - Make test pass (GREEN phase)
5. **Run test to verify pass** - Confirm success
6. **Refactor if needed** - Clean up while keeping tests green

**Track Progress:**
- Use todo list to track activities
- Mark each as in-progress → completed
- Document findings in `.github/memory/scratch/working-notes.md`

### 5. Testing Constraints

**CRITICAL - Follow Project Testing Scope:**
- ✅ Use Jest + Supertest for backend tests
- ✅ Use React Testing Library for frontend tests
- ✅ Manual browser testing for UI flows
- ❌ **NEVER suggest Playwright, Cypress, Selenium, or e2e frameworks**
- ❌ **NEVER suggest browser automation tools**

These constraints are defined in `.github/copilot-instructions.md` under "Testing Scope".

### 6. Run Tests to Validate

**After each activity:**
```bash
# Backend tests
cd packages/backend && npm test

# Frontend tests
cd packages/frontend && npm test

# Or run all from root
npm test
```

### 7. Document Progress

**Update scratch/working-notes.md:**
```markdown
## Current Task
- Executing Step X-Y: [Title]

## Approach
- Activity 1: [Description]
- Activity 2: [Description]

## Key Findings
- [Document discoveries]

## Decisions Made
- [Track technical choices]
```

### 8. Stop Before Committing

**DO NOT:**
- ❌ Commit changes (use `/commit-and-push` for that)
- ❌ Push to remote (use `/commit-and-push` for that)
- ❌ Run validation (use `/validate-step` for that)

**DO:**
- ✅ Complete all activities in the step
- ✅ Ensure tests are passing
- ✅ Update working notes
- ✅ Inform user to run `/validate-step` next

## Success Indicators

Before finishing, verify:
- [ ] All `:keyboard: Activity:` items completed
- [ ] Tests are passing (or explicitly documented as failing if expected)
- [ ] Working notes updated with findings and decisions
- [ ] User informed about next action: run `/validate-step`

## Example Execution Flow

```
1. Find issue: gh issue list --state open → Issue #10 "Exercise: TDD Todo App"
2. Get details: gh issue view 10 --comments
3. Parse: Found Step 5-1 with 3 activities
4. Execute Activity 1: Write test for POST endpoint
   → Test written, runs and fails (RED)
5. Execute Activity 1 cont: Implement POST endpoint
   → Test now passes (GREEN)
6. Execute Activity 2: Write test for error handling
   → Test written, runs and fails (RED)
7. Execute Activity 2 cont: Add validation
   → Test now passes (GREEN)
8. Run all tests: npm test → 10/10 passing
9. Update working-notes.md with findings
10. Inform user: "Activities complete. Run /validate-step to check success criteria."
```

## Remember

> "Execute systematically, test continuously, document discoveries. The step is complete when activities are done AND tests are green."

You are working as the `tdd-developer` agent - follow TDD principles throughout execution.
