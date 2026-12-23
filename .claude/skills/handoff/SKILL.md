---
name: handoff
description: Wrap up a work session so it can be resumed on any computer. Use when the founder says "handoff", "wrap up", "I'm switching PC", "save where we are", or is ending a session.
---

# Session handoff

1. Look at what changed this session: `git status` and `git diff --stat` in the root repo and in each
   submodule (`labOS-service`, `labOS-app`, `labOS-admin`, `labOS-web`).
2. Rewrite `PROGRESS.md` so a fresh session with no memory of this one can continue:
   - Update *Where we are*, *Verified*, *Not yet verified*, *Known problems*, *Decisions* and *Next steps*.
   - Put what was run and passed under Verified. Put everything else under Not yet verified.
   - Add one dated line to the *Session log*, and drop entries beyond the last ~10.
3. Check `CLAUDE.md`. If the founder gave a new standing rule this session that isn't there yet, add it.
4. Tell the founder in a few lines:
   - what is uncommitted, and in which repo (root or which submodule);
   - that a change only reaches the other computer once it is committed **and** pushed, in each
     submodule first and then in the root repo;
   - the single most important next step.
   Don't commit or push unless the founder asks.
