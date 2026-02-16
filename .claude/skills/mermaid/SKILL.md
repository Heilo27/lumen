---
name: mermaid
description: Generate validated Mermaid diagrams for architecture visualization,
  workflow documentation, state machines, dependency graphs, and planning artifacts.
  Activates when visual representation would clarify relationships, flows, or
  structures that are difficult to convey in prose.
user-invocable: false
---

# Mermaid Diagrams

Generate and validate Mermaid diagram files (`.mmd`) for visual documentation of architecture, workflows, state machines, and planning artifacts.

## When to Generate Diagrams

Create diagrams when:
- Describing component relationships or dependencies (graph structure)
- Documenting workflows or multi-step interaction sequences (temporal flow)
- Mapping state machines or lifecycle transitions (state logic)
- Visualizing blast radius or impact of changes (dependency analysis)
- Planning reveals structure that's genuinely hard to convey in prose

Skip diagrams when:
- The relationship is simple enough for a one-line description
- The diagram would have fewer than 3 nodes
- Prose communicates the same information with equal clarity
- The diagram would be generated but never referenced

The test: would someone looking at this plan, doc, or architecture description understand it faster with a diagram? If yes, generate one. If the text is already clear, don't add visual noise.

## File Conventions

- **Extension:** `.mmd`
- **Location:** alongside the documentation or code they describe
  - Architecture diagrams: `docs/diagrams/` or project-level `docs/`
  - Feature-specific: next to the feature documentation
  - Planning artifacts: with the plan output
  - Inline in markdown: use ` ```mermaid ` fenced code blocks (GitHub renders natively)
- **Naming:** descriptive, kebab-case — `package-dependencies.mmd`, `auth-flow.mmd`, `task-lifecycle.mmd`
- **Title:** always include via `---\ntitle: Diagram Name\n---` frontmatter when writing standalone `.mmd` files

## Diagram Type Selection

| Data Shape | Diagram Type | Best For |
|------------|-------------|----------|
| Components + dependencies | `flowchart TD/LR` | Architecture, data flow, impact maps, decision trees |
| Temporal interactions | `sequenceDiagram` | API flows, agent coordination, request lifecycle |
| States + transitions | `stateDiagram-v2` | Task lifecycle, workflow states, connection states |
| Types + relationships | `classDiagram` | Type hierarchies, interface contracts |
| Entities + relations | `erDiagram` | Data models, schema relationships |
| Phases + timeline | `gantt` | Project phases, implementation roadmaps |

**Direction hints for flowcharts:**
- `TD` (top-down): hierarchies, dependency trees, decomposition
- `LR` (left-right): pipelines, data flow, sequential processes
- `BT` (bottom-up): build-up/composition diagrams
- `RL` (right-left): rare, but useful for "traces back to" relationships

## Validation

**With `mmdc` (mermaid-cli):**
```bash
npx -y @mermaid-js/mermaid-cli mmdc -i diagram.mmd -o diagram.svg
```
A successful render means valid syntax. A failed render gives line-level errors.

**Without tooling — manual checks:**
1. Every referenced node ID exists and is defined
2. Node IDs are unique within their scope (subgraph)
3. Arrow syntax matches diagram type (flowchart uses `-->`, sequence uses `->>`)
4. Subgraph/end blocks are balanced
5. Labels with special characters are quoted
6. No trailing whitespace in node definitions (can cause parse errors)

## Common Pitfalls

- **Spaces in node IDs:** Use brackets — `A[Node With Spaces]`, not `A Node With Spaces`
- **Subgraph labels:** Need quotes in flowchart — `subgraph "My Group"`
- **Sequence participants:** Must be declared or first-used before referenced
- **State start/end:** Use `[*]` — `[*] --> Active` for start, `Active --> [*]` for end
- **Special characters:** Wrap labels in quotes — `A["Node (with parens)"]`
- **Arrow types:** `-->` solid, `-.->` dotted, `==>` thick, `--x` cross, `--o` circle
- **Semicolons:** Optional in flowcharts but can resolve ambiguity
- **Click/link directives:** Avoid — they're for interactive HTML rendering, not static diagrams

## Syntax Reference

Consult `references/syntax-guide.md` for complete syntax with practical examples drawn from real project patterns (package dependencies, agent workflows, task state machines).
