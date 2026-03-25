# Working Memory System

## Purpose

This memory system tracks patterns, decisions, and lessons learned during development. It serves as a structured way to capture and reference knowledge that emerges through iterative development.

**Why This Matters:**
- AI agents can reference past decisions and patterns
- Avoid repeating mistakes or rediscovering solutions
- Build institutional knowledge within the project
- Accelerate onboarding and context-building

## Memory Types

### Persistent Memory
**Location:** `.github/copilot-instructions.md`
**Purpose:** Foundational principles, workflows, and coding standards
**Content:** Project-wide guidelines that rarely change
**Committed:** Yes, always

### Working Memory
**Location:** `.github/memory/` directory
**Purpose:** Discoveries, patterns, and session-specific learnings
**Content:** Evolving knowledge from active development
**Committed:** Partially (see below)

## Directory Structure

```
.github/memory/
├── README.md                    # This file - explains the system
├── session-notes.md             # Historical session summaries (COMMITTED)
├── patterns-discovered.md       # Accumulated code patterns (COMMITTED)
└── scratch/
    ├── .gitignore              # Ignores all scratch files
    └── working-notes.md        # Active session notes (NOT COMMITTED)
```

### File Purposes

#### `session-notes.md` (Committed)
- **What:** Summaries of completed development sessions
- **When to Update:** At the end of each session
- **Content:** Key accomplishments, findings, and decisions
- **Audience:** Future developers (including AI) reviewing project history

#### `patterns-discovered.md` (Committed)
- **What:** Reusable code patterns and anti-patterns discovered
- **When to Update:** When you identify a recurring pattern or solution
- **Content:** Pattern templates with context, problem, solution, examples
- **Audience:** Developers implementing similar features

#### `scratch/working-notes.md` (NOT Committed)
- **What:** Real-time notes during active development
- **When to Update:** Continuously during work (current task, blockers, ideas)
- **Content:** Stream-of-consciousness notes, quick findings, temporary context
- **Audience:** Yourself during the current session

## When to Use Each File

### During TDD Workflow

**Active Development (scratch/working-notes.md):**
```markdown
## Current Task
- Implementing POST /api/todos endpoint

## Approach
- Following RED-GREEN-REFACTOR cycle
- Test expects 201 status and todo object

## Key Findings
- Need to validate title is present
- ID generation should be numeric, incremental

## Decisions Made
- Using array.length + 1 for ID generation
- Returning 400 for missing title
```

**End of Session (session-notes.md):**
```markdown
## Session: POST Endpoint Implementation - March 25, 2026
- Implemented POST /api/todos with validation
- Discovered: Express body parsing must be configured before routes
- Outcome: All POST tests passing
```

**Pattern Discovery (patterns-discovered.md):**
```markdown
## Pattern: Request Validation
**Context:** API endpoint implementation
**Problem:** Need consistent error handling for invalid requests
**Solution:** Validate at start of route handler, return 400 with message
**Example:** See POST /api/todos validation
```

### During Lint Error Resolution

**Active Work (scratch/working-notes.md):**
```markdown
## Current Task
- Resolving ESLint errors in app.js

## Key Findings
- Had 12 unused variables from incomplete implementation
- Console.log statements left from debugging

## Decisions Made
- Removed unused imports
- Replaced console.log with proper error handling
```

**Pattern Discovery (patterns-discovered.md):**
```markdown
## Pattern: Import Cleanup
**Context:** ESLint no-unused-vars errors
**Problem:** Imports added but not used yet
**Solution:** Comment unused imports with // eslint-disable-next-line
**Notes:** Better to add imports when needed, not preemptively
```

### During Integration Testing

**Active Work (scratch/working-notes.md):**
```markdown
## Current Task
- Testing frontend-backend integration

## Key Findings
- Frontend expects response.data.todo
- Backend returns just the todo object
- Mismatch causing undefined errors

## Decisions Made
- Updated backend to wrap response: { todo: newTodo }
- Frontend now successfully creates todos

## Blockers
- Delete function not working - investigating
```

**Session Summary (session-notes.md):**
```markdown
## Session: Frontend-Backend Integration - March 25, 2026
- Fixed response format mismatch between frontend and backend
- Standardized all endpoints to return wrapped responses
- Discovered: Axios automatically wraps in .data, need consistent nesting
```

### During Debugging

**Active Work (scratch/working-notes.md):**
```markdown
## Current Task
- Debug: Toggle always sets completed to true

## Approach
1. Check frontend toggle handler
2. Verify API endpoint logic
3. Test with manual API calls

## Key Findings
- Bug in backend: todo.completed = true (line 45)
- Should be: todo.completed = !todo.completed

## Next Steps
- Fix backend logic
- Add test to prevent regression
```

**Pattern Discovery (patterns-discovered.md):**
```markdown
## Anti-Pattern: Boolean Assignment Instead of Toggle
**Context:** Toggle/flip boolean state
**Problem:** Hardcoded assignment doesn't toggle
**Wrong:** `item.completed = true`
**Right:** `item.completed = !item.completed`
**Test:** Ensure test covers both true→false and false→true
```

## How AI Uses This System

When you ask GitHub Copilot for help:

1. **It reads persistent memory** (copilot-instructions.md) for foundational guidelines
2. **It references working memory** (session-notes.md, patterns-discovered.md) for context-specific patterns
3. **It can read your active notes** (scratch/working-notes.md) to understand current context

### Example AI Interactions

**Without Memory:**
```
You: "How should I implement the toggle function?"
AI: [Generic toggle implementation]
```

**With Memory:**
```
You: "How should I implement the toggle function?"
AI: [Reads patterns-discovered.md]
     "Based on the anti-pattern documented, use !item.completed 
     instead of hardcoded true. Here's the implementation..."
```

## Best Practices

### ✅ DO

- **Update scratch/working-notes.md continuously** during active work
- **Document patterns when you spot them twice** (once is incident, twice is pattern)
- **Summarize sessions within 24 hours** while context is fresh
- **Be specific in patterns** (include file names, line numbers, examples)
- **Reference patterns in code comments** when implementing

### ❌ DON'T

- **Don't commit scratch/ files** (they're for active session only)
- **Don't duplicate copilot-instructions.md** (keep foundational vs. learning separate)
- **Don't write novels** (be concise, use bullet points)
- **Don't skip session summaries** (they compound over time)
- **Don't document obvious patterns** (focus on non-intuitive learnings)

## Workflow Integration

### Start of Session
1. Open `scratch/working-notes.md`
2. Review `session-notes.md` for recent context
3. Check `patterns-discovered.md` for relevant patterns
4. Begin documenting in scratch as you work

### During Session
1. Keep `scratch/working-notes.md` open in side panel
2. Document findings, blockers, and decisions in real-time
3. When stuck, review patterns-discovered.md for similar issues
4. Update Current Task and Next Steps frequently

### End of Session
1. Review `scratch/working-notes.md`
2. Extract key findings into `session-notes.md`
3. Move recurring patterns into `patterns-discovered.md`
4. Clear or archive `scratch/working-notes.md` for next session
5. Commit session-notes.md and patterns-discovered.md

## Git Strategy

```bash
# Committed files (historical record)
git add .github/memory/session-notes.md
git add .github/memory/patterns-discovered.md

# Not committed (ephemeral work)
# .github/memory/scratch/* is ignored by .gitignore
```

This ensures:
- Historical learnings persist across time
- Active work remains private and flexible
- No noise in commit history from temporary notes

## Success Metrics

You're using the memory system effectively when:

- ✅ You reference past patterns when implementing new features
- ✅ New team members can understand project history
- ✅ AI provides context-aware suggestions based on your patterns
- ✅ Debugging is faster because patterns are documented
- ✅ You avoid repeating past mistakes
- ✅ Session notes tell a coherent story of the project

## Remember

> "The memory system isn't overhead—it's compound interest for your development knowledge. Five minutes documenting a pattern saves hours rediscovering it later."

Start simple, be consistent, and let the system grow with your project.
