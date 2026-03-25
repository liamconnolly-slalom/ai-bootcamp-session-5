# Patterns Discovered

## Purpose

This file documents reusable code patterns and anti-patterns discovered during development. Each pattern includes context, problem description, solution, and examples.

**Update Frequency:** When you identify a recurring pattern (spotted twice or more)
**Commit Status:** Yes, committed to git

---

## Pattern Template

```markdown
## Pattern: [Pattern Name]

**Context:** [When/where this pattern applies]
**Problem:** [What issue this pattern solves]
**Solution:** [How to implement the pattern]
**Example:**
```javascript
// Code example demonstrating the pattern
```
**Related Files:** [List files where this pattern is used]
**Notes:** [Additional context, gotchas, or considerations]
```

---

## Example Pattern

## Pattern: Service Initialization - Empty Array vs Null

**Context:** Initializing in-memory data stores or service state

**Problem:** When initializing a collection that will be populated, should it start as empty array `[]` or `null`? Wrong choice causes type errors and requires defensive checks throughout codebase.

**Solution:** Use empty array `[]` for collections that will be populated. Reserve `null` for truly absent values that need explicit handling.

**Example:**
```javascript
// Good: Empty array initialization
let todos = [];

// Bad: Null initialization requiring checks everywhere
let todos = null;
if (todos) {
  todos.push(newTodo); // Unnecessary check every time
}

// Good: No null check needed
todos.push(newTodo); // Works immediately
```

**Related Files:**
- `packages/backend/src/app.js` - todos array initialization

**Notes:**
- Empty array is "ready to use" immediately
- Reduces defensive programming noise
- Makes intent clear: this will hold a collection
- Null should mean "value hasn't been determined yet" not "empty collection"

---

## [Your Patterns]

Document patterns you discover below, following the template above.
