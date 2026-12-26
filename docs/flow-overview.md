# Flow Overview

User journey and runtime data flow for `agentic-senior-core-site`:

```mermaid
sequenceDiagram
    autonumber
    actor Visitor as Web Visitor
    participant App as App Shell (LazyMotion + Lenis)
    participant Registry as NPM Registry
    participant Benchmarks as BenchmarksSection
    participant Compare as CodeCraftSection
    participant Catalog as WorkflowsAndHostsSection
    participant Install as Installation

    Visitor->>App: Opens prerendered page
    App->>Registry: Fetch latest @ryuenn3123/agentic-senior-core version (5s timeout)
    Registry-->>App: Returns validated semver or falls back to v6.34.0
    App-->>Visitor: Displays version in Footer

    Visitor->>Benchmarks: Switches tabs (Long-Session Context, Core Coding Tasks, Safety UI & Reliability)
    Benchmarks-->>Visitor: Updates summary strip, data table, and methodology note

    Visitor->>Compare: Toggles Without ASC / With ASC and clicks diagnostic chips
    Compare-->>Visitor: Highlights matching code lines and explains the security or hygiene rule

    Visitor->>Catalog: Selects skills and filters 20 editors by capability tier or search query
    Catalog-->>Visitor: Shows skill prompt preview and filtered rows via filterHosts()

    Visitor->>Install: Switches editor setup tab and copies install/update/uninstall commands
    Install-->>Visitor: Displays clipboard feedback via CopyCommand aria-live status
```
