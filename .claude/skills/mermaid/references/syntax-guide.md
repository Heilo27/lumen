# Mermaid Syntax Guide

Practical syntax reference with examples drawn from real project patterns. Not exhaustive — covers the diagram types and features most useful for software documentation and planning.

## Flowchart

The workhorse. Use for architecture, dependencies, data flow, decision trees, impact maps.

### Basic

```mermaid
---
title: Package Dependencies
---
flowchart TD
    schema["@pantheon/schema"]
    core["@pantheon/core"]
    agents["@pantheon/agents"]
    runtime["@pantheon/runtime"]
    memory["@pantheon/memory"]
    daemon["@pantheon/daemon"]
    cli["@pantheon/cli"]

    schema --> core
    schema --> agents
    core --> runtime
    core --> agents
    core --> daemon
    agents --> daemon
    runtime --> daemon
    runtime --> cli
    daemon --> cli
    memory --> cli
```

### With Subgraphs and Styling

```mermaid
flowchart LR
    subgraph "User Layer"
        user([Joel])
        jarvis([Jarvis])
    end

    subgraph "Orchestration"
        spock([Spock])
        router{Router}
    end

    subgraph "Agents"
        geordi([Geordi])
        data([Data])
        worf([Worf])
    end

    user --> jarvis
    jarvis --> spock
    spock --> router
    router --> geordi
    router --> data
    geordi --> worf
    data --> worf
    worf -.->|verify| jarvis

    style user fill:#e1f5fe
    style jarvis fill:#fff3e0
    style spock fill:#f3e5f5
```

### Decision Tree

```mermaid
flowchart TD
    start{Task Complexity?}
    start -->|Simple, single-file| direct[Execute Directly]
    start -->|Multi-file, architectural| plan[Enter Plan Mode]
    start -->|Unfamiliar territory| explore[Explore First]

    plan --> assumptions{Assumptions Verified?}
    assumptions -->|Yes, Level 2+| execute[Build Plan]
    assumptions -->|No, gaps found| investigate[Investigate Gaps]
    investigate --> assumptions

    explore --> adequacy{Adequacy Level?}
    adequacy -->|Level 1| investigate2[Deep Research]
    adequacy -->|Level 2+| plan
    investigate2 --> adequacy
```

### Node Shapes

```
A[Rectangle]          — default, processes
B(Rounded)            — soft processes
C{Diamond}            — decisions
D([Stadium])          — start/end, actors
E[[Subroutine]]       — predefined process
F[(Database)]         — data stores
G((Circle))           — connectors
H>Asymmetric]         — signals
I{{Hexagon}}          — preparation
```

### Arrow Types

```
A --> B               — solid arrow (dependency, flow)
A -.-> B              — dotted arrow (optional, async)
A ==> B               — thick arrow (emphasis, critical path)
A --x B               — cross (blocked, failed)
A --o B               — circle end (event, broadcast)
A -- text --> B        — labeled arrow
A -->|label| B         — alternative label syntax
A <--> B              — bidirectional
```

## Sequence Diagram

Use for temporal interactions: API flows, agent coordination, request lifecycle.

### Basic

```mermaid
sequenceDiagram
    actor User as Joel
    participant J as Jarvis
    participant S as Spock
    participant G as Geordi
    participant W as Worf

    User->>J: "Add JWT auth"
    activate J

    J->>J: Epistemic Planning
    Note right of J: Enumerate assumptions,<br/>rate adequacy, identify gaps

    J->>S: Decompose task
    activate S
    S-->>J: Task DAG (3 nodes)
    deactivate S

    J->>G: Implement auth middleware
    activate G
    G-->>J: Result + files changed
    deactivate G

    J->>W: Verify implementation
    activate W
    W-->>J: Approved ✓
    deactivate W

    J-->>User: Done — 3 files, tests pass
    deactivate J
```

### Key Syntax

```
A->>B: message            — solid arrow with arrowhead (synchronous)
A-->>B: message            — dotted arrow (response/async)
A-)B: message              — async message (open arrow)
activate A / deactivate A  — activation bars
Note right of A: text      — notes (right/left/over)
Note over A,B: text        — spanning note
alt / else / end           — conditional blocks
loop text / end            — loop blocks
par / and / end            — parallel blocks
critical / end             — critical section
break text / end           — break out of sequence
rect rgb(200,220,255) / end — background highlight
```

## State Diagram

Use for lifecycle models: task states, workflow states, connection states.

### Basic

```mermaid
stateDiagram-v2
    [*] --> Pending
    Pending --> Active: claim
    Active --> Verification: complete
    Active --> Blocked: dependency_found
    Blocked --> Active: unblocked
    Verification --> Review: passes
    Verification --> Active: rejected
    Review --> Archived: approved
    Review --> Active: changes_requested
    Archived --> [*]
```

### With Composite States

```mermaid
stateDiagram-v2
    [*] --> Planning

    state Planning {
        [*] --> Ground
        Ground --> Plan: assumptions_verified
        Plan --> Audit: plan_drafted
        Audit --> Ground: conflicts_found
        Audit --> [*]: plan_approved
    }

    Planning --> Executing
    Executing --> Verifying
    Verifying --> Executing: revision_needed
    Verifying --> Done
    Done --> [*]
```

### Key Syntax

```
[*] --> State              — start transition
State --> [*]              — end transition
State --> State2: event    — transition with label
state State {              — composite state
    [*] --> Inner
}
state fork_state <<fork>>  — fork pseudo-state
state join_state <<join>>  — join pseudo-state
state if_state <<choice>>  — choice pseudo-state
note right of State        — notes
    This is a note
end note
```

## Class Diagram

Use for type relationships: interfaces, inheritance, composition.

### Basic

```mermaid
classDiagram
    class AgentDefinition {
        +string id
        +string name
        +string role
        +string description
        +string basePath
        +string configPath
        +string workspacePath
    }

    class LoadedAgent {
        +AgentDefinition definition
        +string[] skills
        +string workspacePath
    }

    class TaskResult {
        +boolean success
        +string output
        +string[] filesChanged
        +number? duration
    }

    AgentDefinition <|-- LoadedAgent : contains
    LoadedAgent ..> TaskResult : produces
```

### Relationship Types

```
A <|-- B      — inheritance (B extends A)
A *-- B       — composition (A contains B, B can't exist alone)
A o-- B       — aggregation (A has B, B can exist alone)
A --> B       — association (A uses B)
A ..> B       — dependency (A depends on B)
A ..|> B      — realization (B implements A)
```

## Entity-Relationship Diagram

Use for data models: database schemas, domain models.

### Basic

```mermaid
erDiagram
    WORKFLOW ||--o{ NODE : contains
    NODE ||--o{ DEPENDENCY : "depends on"
    NODE }|--|| AGENT : "assigned to"
    AGENT ||--o{ TASK_RESULT : produces

    WORKFLOW {
        string id PK
        string name
        string status
        datetime created
    }

    NODE {
        string id PK
        string task
        string agent FK
        string status
    }

    AGENT {
        string id PK
        string name
        string role
    }
```

### Relationship Cardinality

```
||--||    — exactly one to exactly one
||--o{    — one to zero or more
||--|{    — one to one or more
}o--o{    — zero or more to zero or more
```

## Gantt Chart

Use for project phases, implementation roadmaps.

```mermaid
gantt
    title Implementation Phases
    dateFormat YYYY-MM-DD
    axisFormat %b %d

    section Foundation
        Schema types           :done, schema, 2026-01-01, 7d
        Core orchestrator      :done, core, after schema, 14d
        Runtime adapters       :done, runtime, after core, 7d

    section Integration
        Agent registry         :active, agents, after runtime, 7d
        Daemon server          :daemon, after agents, 14d
        CLI interface          :cli, after daemon, 7d

    section Polish
        Testing                :test, after cli, 7d
        Documentation          :docs, after cli, 5d
```

## Tips for Clean Diagrams

1. **Limit nodes.** 7±2 nodes is the sweet spot. More than 15 and the diagram stops being helpful.
2. **Use subgraphs** to group related nodes and reduce visual complexity.
3. **Direction matters.** TD for hierarchies, LR for flows. Pick the direction that matches the mental model.
4. **Label arrows** when the relationship isn't obvious. Skip labels when the context makes it clear.
5. **Style sparingly.** One or two highlighted nodes to draw attention, not a rainbow.
6. **Name nodes meaningfully.** `auth[Auth Middleware]` beats `A[A]`.
7. **One diagram, one idea.** If you're showing two different things, make two diagrams.
