# Flow Overview

This document maps the current user journey and interaction flow.

```mermaid
sequenceDiagram
    autonumber
    actor Visitor as Web Visitor
    participant App as App Shell
    participant Registry as NPM Registry
    participant Clipboard as Clipboard
    participant CLI as CLI Demo
    participant Docs as Docs Section

    Visitor->>App: Lands on page
    App->>Registry: Fetch latest @ryuenn3123/agentic-senior-core version (5s timeout)
    Registry-->>App: Returns validated semver or falls back
    App-->>Visitor: Shows live version or compiled fallback v6.27.1 across Navbar, Hero, Install, and Footer

    Visitor->>Clipboard: Copies install or setup command via CopyCommand
    Clipboard-->>Visitor: Shows Copied or Copy failed (aria-live)

    Visitor->>CLI: Selects asc status, asc doctor, or ascx tab
    CLI-->>Visitor: Updates tabpanel with exact CLI output sample

    Visitor->>Docs: Selects a documentation tab
    Docs-->>Visitor: Displays Rules, Skills, Hosts, or Utilities summaries
```
