## Architecture & Engineering Decisions

### Q1. Trade-off Under Time Constraints

**Trade-off:**
Used a lightweight in-browser SQL/NoSQL simulator with curated datasets and pre-built ER/Explain Plan visualizers instead of heavyweight database engines. This kept the experience fast and interactive within the time limit.

**With a Full Week:**

* Add real WASM engines like DuckDB/PGlite/SQLite WASM.
* Integrate Monaco/CodeMirror for advanced SQL editing.
* Build dynamic ER diagrams using React Flow/D3.
* Add full DBeaver keyboard-shortcut support.
* Add Playwright E2E and performance testing.

---

## Q2. AI Tool Usage & Manual Verification

### Where AI Was Used

I used AI extensively to turn **my own product vision and design ideas** into a polished implementation. It helped with UI components, code generation/refinement, animations, responsive layouts, and visual iterations.

### What AI Got Wrong & What I Fixed

* **State issues:** Fixed database/tab/result/ER diagram synchronization.
* **Data inconsistencies:** Manually verified all 6 database datasets, SQL queries, results, and Explain Plans.
* **Responsive issues:** Fixed table overflow, z-index conflicts, and mobile modal/layout problems.
* **Accessibility:** Added ARIA attributes, keyboard navigation, focus states, and improved contrast.

**Overall:** AI accelerated execution, but I personally validated the functionality, consistency, responsiveness, and final UX.
