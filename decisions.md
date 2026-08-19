# Architecture & Engineering Decisions

## Q1. Trade-off Under Time Constraints vs. Full-Week Roadmap

### Trade-off Made
**Simulated In-Browser Engine & Static Schema Visualizers:** To deliver a zero-latency, instantly interactive experience without heavy bundle overhead under the time limit, the SQL/NoSQL client uses a lightweight in-memory execution simulator, curated multi-database datasets (PostgreSQL, MySQL, Snowflake, MongoDB, Redis, SQLite), and pre-computed SVG ER diagrams and Explain Plan trees rather than embedding heavyweight WebAssembly database binaries.

### What Would Be Done With a Full Week
1. **Real WASM Database Engines (DuckDB / PGLite / SQLite WASM):** Run lightweight database engines client-side inside Web Workers, allowing users to upload local `.sqlite`, `.parquet`, or `.csv` files and execute arbitrary SQL queries directly in the browser.
2. **Monaco / CodeMirror Editor Integration:** Replace the lightweight textarea editor with a customized Monaco editor instance featuring full SQL autocomplete (IntelliSense), syntax validation, multi-tab query worksheets, and dialect-specific formatting.
3. **Dynamic Interactive ER Diagram Canvas:** Implement a full graph canvas (e.g., via D3 or React Flow) with drag-and-drop table layouts, live foreign key relationship inspection, and auto-generated schema visualizers from user DDL statements.
4. **Full DBeaver Desktop Keyboard Shortcut Parity:** Implement comprehensive shortcut bindings (`Ctrl+Enter` / `Cmd+Enter` execute, `Alt+X` script execute, `F5` refresh schema, `Ctrl+Shift+F` format) and customizable keymap profiles.
5. **Automated Test Suite:** Comprehensive end-to-end tests using Playwright across multiple viewports, regression tests for query state transitions, and performance audits.

---

## Q2. Honest Breakdown of AI Tool Usage & Manual Verification

### Where AI Tools Were Used
I used AI extensively throughout the design and development process. The core concept, creative direction, feature ideas, visual approach, and decisions about how I wanted to redesign DBeaver were my own.
I used AI tools to help turn those ideas into a polished implementation — including generating and refining UI components, writing and improving code, exploring animations and interactions, optimizing responsive layouts, and iterating on visual details.
In short, the product vision and design direction were mine, while AI was used as a development and design-assistance tool to accelerate execution and refinement.

### What AI Got Wrong & What Had to Be Personally Fixed
1. **State Desynchronization & DOM Glitches:**
   - *Problem:* AI-generated JavaScript handled individual feature snippets well in isolation, but failed at coordinated state management. Switching between databases left stale ER diagrams, mismatched tab indicators, and orphaned query execution timers.
   - *What was fixed:* Manually re-architected the state machine and DOM renderer to guarantee atomic updates across the active tab, editor content, results grid, query history stack, and ER visualizer.
2. **Schema & Result Inconsistencies (Data Hallucinations):**
   - *Problem:* AI-generated mock query templates frequently had discrepancies—such as column headers in the table view not matching the aliases in the `SELECT` clause, or execution plan costs conflicting with the simulated row counts.
   - *What was fixed:* Manually audited and aligned all 6 database template datasets, ensuring realistic SQL syntax, consistent table headers, accurate mock rows, and logically coherent explain trees.
3. **Layout Breakages & Mobile Viewport Flaws:**
   - *Problem:* AI produced CSS that looked fine on a standard desktop resolution but broke on smaller screens—tables overflowed the viewport, sticky navbars clashed with stacking contexts (`z-index` collisions), and interactive modals got clipped.
   - *What was fixed:* Tested and rewrote layout wrappers, added explicit `overflow-x: auto` containers with custom scrollbars, and fine-tuned responsive media queries down to mobile screen sizes.
4. **Accessibility (a11y) & UX Deficits:**
   - *Problem:* AI largely skipped accessible semantics, leaving buttons without focus outlines, dynamic dropdowns without ARIA states, and poor contrast on syntax-highlighted code.
   - *What was fixed:* Manually added ARIA attributes (`aria-expanded`, `aria-selected`, `aria-controls`), keyboard tab-traversal, and verified color contrast against dark theme backgrounds.
