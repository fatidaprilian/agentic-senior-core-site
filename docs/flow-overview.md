# Flow Overview

This document maps the current user journey and interaction flow.

```mermaid
sequenceDiagram
    autonumber
    actor Visitor as Web Visitor
    participant App as App Shell (LazyMotion + Lenis)
    participant Registry as NPM Registry
    participant Hero as Hero Specimen
    participant Matrix as Host Matrix
    participant Install as Install & CLI Workbench

    Visitor->>App: Lands on page (light studio default)
    App->>Registry: Fetch latest @ryuenn3123/agentic-senior-core version (5s timeout)
    Registry-->>App: Returns validated semver or falls back to v6.28.2
    App-->>Visitor: Shows live or fallback version across Navbar, Hero, Install, and Footer

    Visitor->>Hero: Inspects 01 Before Run / 02 After Edit / 03 Before Stop via UnderlineTabs
    Hero-->>Visitor: Displays concrete attempted command/diff and deterministic hook verdict

    Visitor->>Matrix: Filters 18 hosts by capability tier or search query
    Matrix-->>Visitor: Filters via pure filterHosts() and copies setup command inline

    Visitor->>Install: Selects target host preset and inspects CLI tabs
    Install-->>Visitor: Updates 4-step setup commands and replays CLI sample lines
```
