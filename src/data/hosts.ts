import {
  GITHUB_REPO_SLUG,
  INSTALL_COMMAND,
  UNINSTALL_CLI_COMMAND,
} from "../constants/release.ts";

export type HostTier = 1 | 2 | 3 | 4;

export type HostEntry = {
  name: string;
  tier: HostTier;
  tierLabel: string;
  delivery: "Native Plugin" | "JS Plugin" | "Adapter";
  sessionStart: boolean;
  preTool: boolean;
  postTool: boolean;
  stop: boolean;
  installCmd: string;
  notes: string;
};

export type InstallStepItem = {
  number: string;
  title: string;
  body: string;
  command: string;
};

export type InstallPreset = {
  id: "all" | "antigravity" | "claude" | "codex" | "cursor" | "opencode";
  label: string;
  summary: string;
  steps: readonly InstallStepItem[];
};

export const HOST_MATRIX: readonly HostEntry[] = [
  {
    name: "Google Antigravity",
    tier: 1,
    tierLabel: "Full Hooks",
    delivery: "Native Plugin",
    sessionStart: true,
    preTool: true,
    postTool: true,
    stop: true,
    installCmd: "asc global --antigravity",
    notes:
      "App, IDE, and CLI with Stop verification, Scope Drift checks, audit watermarks, and post-compaction recovery.",
  },
  {
    name: "Claude Code",
    tier: 1,
    tierLabel: "Full Hooks",
    delivery: "Native Plugin",
    sessionStart: true,
    preTool: true,
    postTool: true,
    stop: true,
    installCmd: `claude plugin marketplace add ${GITHUB_REPO_SLUG}`,
    notes:
      "Marketplace plugin with SubagentStart, Stop verification, auto-wrapped output, and PreCompact recovery.",
  },
  {
    name: "OpenAI Codex CLI",
    tier: 1,
    tierLabel: "Full Hooks",
    delivery: "Native Plugin",
    sessionStart: true,
    preTool: true,
    postTool: true,
    stop: true,
    installCmd: `codex plugin marketplace add ${GITHUB_REPO_SLUG}`,
    notes:
      "Supports apply_patch, Stop verification, context protection, and Windows shell checks with SHA-256 trust.",
  },
  {
    name: "Cursor",
    tier: 1,
    tierLabel: "Full Hooks",
    delivery: "Adapter",
    sessionStart: true,
    preTool: true,
    postTool: true,
    stop: true,
    installCmd: "asc adapter --cursor",
    notes:
      "Always-applied rules paired with Cursor Agent Hooks, shell protection, and Stop verification.",
  },
  {
    name: "GitHub Copilot CLI",
    tier: 1,
    tierLabel: "Full Hooks",
    delivery: "Native Plugin",
    sessionStart: true,
    preTool: true,
    postTool: true,
    stop: false,
    installCmd: "asc global --copilot",
    notes: "Ships copilot-hooks.json under .github/plugin/.",
  },
  {
    name: "OpenCode",
    tier: 2,
    tierLabel: "JS Plugin",
    delivery: "JS Plugin",
    sessionStart: true,
    preTool: true,
    postTool: false,
    stop: false,
    installCmd: "asc global --opencode",
    notes:
      "JS plugin with permission guards, compaction recovery, audit watermarks, and automatic noisy-rule tuning.",
  },
  {
    name: "Kilo Code",
    tier: 2,
    tierLabel: "JS Plugin",
    delivery: "JS Plugin",
    sessionStart: true,
    preTool: true,
    postTool: false,
    stop: false,
    installCmd: "asc adapter --kilocode",
    notes: "JS plugin paired with Markdown rules under .kilo/.",
  },
  {
    name: "Gemini CLI",
    tier: 3,
    tierLabel: "Skills",
    delivery: "Native Plugin",
    sessionStart: false,
    preTool: false,
    postTool: false,
    stop: false,
    installCmd: "asc global --gemini",
    notes: "Reads gemini-extension.json with TOML slash commands.",
  },
  {
    name: "Roo Code",
    tier: 3,
    tierLabel: "Skills",
    delivery: "Adapter",
    sessionStart: false,
    preTool: false,
    postTool: false,
    stop: false,
    installCmd: "asc adapter --roo",
    notes: "Generates .roo/rules/ and .roo/skills/; pair with git hook.",
  },
  {
    name: "Hermes",
    tier: 3,
    tierLabel: "Skills",
    delivery: "Native Plugin",
    sessionStart: false,
    preTool: false,
    postTool: false,
    stop: false,
    installCmd: INSTALL_COMMAND,
    notes: "Python plugin entrypoint (__init__.py + plugin.yaml).",
  },
  {
    name: "OpenClaw",
    tier: 3,
    tierLabel: "Skills",
    delivery: "Native Plugin",
    sessionStart: false,
    preTool: false,
    postTool: false,
    stop: false,
    installCmd: INSTALL_COMMAND,
    notes: "Auto-discovers bundled .openclaw/skills/ workflows.",
  },
  {
    name: "Devin Desktop",
    tier: 4,
    tierLabel: "Adapter",
    delivery: "Adapter",
    sessionStart: false,
    preTool: false,
    postTool: false,
    stop: false,
    installCmd: "asc adapter --devin",
    notes: "Emits .devin/rules/agentic-senior-core.md.",
  },
  {
    name: "Windsurf",
    tier: 4,
    tierLabel: "Adapter",
    delivery: "Adapter",
    sessionStart: false,
    preTool: false,
    postTool: false,
    stop: false,
    installCmd: "asc adapter --windsurf",
    notes: "Emits .windsurf/rules/agentic-senior-core.md.",
  },
  {
    name: "Cline",
    tier: 4,
    tierLabel: "Adapter",
    delivery: "Adapter",
    sessionStart: false,
    preTool: false,
    postTool: false,
    stop: false,
    installCmd: "asc adapter --cline",
    notes: "Emits .clinerules/agentic-senior-core.md.",
  },
  {
    name: "Copilot (VS Code)",
    tier: 4,
    tierLabel: "Adapter",
    delivery: "Adapter",
    sessionStart: false,
    preTool: false,
    postTool: false,
    stop: false,
    installCmd: "asc adapter --copilot",
    notes: "Emits .github/copilot-instructions.md.",
  },
  {
    name: "Kiro",
    tier: 4,
    tierLabel: "Adapter",
    delivery: "Adapter",
    sessionStart: false,
    preTool: false,
    postTool: false,
    stop: false,
    installCmd: "asc adapter --kiro",
    notes: "Emits .kiro/steering/agentic-senior-core.md.",
  },
  {
    name: "Zed",
    tier: 4,
    tierLabel: "Adapter",
    delivery: "Adapter",
    sessionStart: false,
    preTool: false,
    postTool: false,
    stop: false,
    installCmd: "asc adapter --zed",
    notes: "Emits .zed/rules/agentic-senior-core.md.",
  },
  {
    name: "Continue",
    tier: 4,
    tierLabel: "Adapter",
    delivery: "Adapter",
    sessionStart: false,
    preTool: false,
    postTool: false,
    stop: false,
    installCmd: "asc adapter --continue",
    notes: "Emits .continue/rules/agentic-senior-core.md.",
  },
  {
    name: "Aider",
    tier: 4,
    tierLabel: "Adapter",
    delivery: "Adapter",
    sessionStart: false,
    preTool: false,
    postTool: false,
    stop: false,
    installCmd: "asc adapter --aider",
    notes: "Emits CONVENTIONS.md; pair with asc install-git-hook.",
  },
  {
    name: "OpenHands",
    tier: 4,
    tierLabel: "Adapter",
    delivery: "Adapter",
    sessionStart: false,
    preTool: false,
    postTool: false,
    stop: false,
    installCmd: "asc adapter --openhands",
    notes: "Writes .openhands/microagents/agentic-senior-core.md.",
  },
];

export const TOTAL_HOST_COUNT = HOST_MATRIX.length;
export const NATIVE_HOOK_HOST_COUNT = HOST_MATRIX.filter(
  (host) => host.tier === 1,
).length;
export const JS_PLUGIN_HOST_COUNT = HOST_MATRIX.filter(
  (host) => host.tier === 2,
).length;
export const SKILLS_HOST_COUNT = HOST_MATRIX.filter(
  (host) => host.tier === 3,
).length;
export const ADAPTER_HOST_COUNT = HOST_MATRIX.filter(
  (host) => host.tier === 4,
).length;
export const ADDITIONAL_HOST_COUNT = TOTAL_HOST_COUNT - NATIVE_HOOK_HOST_COUNT;

export const INSTALL_PRESETS: readonly InstallPreset[] = [
  {
    id: "all",
    label: "All Hosts",
    summary:
      "Install globally once, configure detected global hosts with zero project clutter, and keep every installed target refreshed with asc update.",
    steps: [
      {
        number: "01",
        title: "Install or update globally",
        body: "Use @latest so asc, agentic-senior-core, and ascx are immediately available in PATH.",
        command: INSTALL_COMMAND,
      },
      {
        number: "02",
        title: "Configure detected global hosts",
        body: "Writes global rules, workflows, and hooks with zero repo files. Append --with-git-hook for the global pre-commit gate.",
        command: "asc global --all --with-git-hook",
      },
      {
        number: "03",
        title: "Keep installed hosts synced later",
        body: "Run asc update anytime to pull the latest release, re-sync only already-configured targets, and prune obsolete asc-* skill folders without touching custom skills.",
        command: "asc update",
      },
      {
        number: "04",
        title: "Verify setup and dry-run hooks",
        body: "Run live hook dry-runs and confirm detected host setups.",
        command: "asc doctor && asc status",
      },
    ],
  },
  {
    id: "antigravity",
    label: "Antigravity",
    summary:
      "Full lifecycle enforcement across App, IDE, and CLI including pre-tool blocks, diff audits, completion verification, and compaction recovery.",
    steps: [
      {
        number: "01",
        title: "Install ASC CLI globally",
        body: "Install the global package to expose asc and ascx commands.",
        command: INSTALL_COMMAND,
      },
      {
        number: "02",
        title: "Wire global Antigravity plugin",
        body: "Installs rules, workflows, and hooks globally without touching project roots.",
        command: "asc global --antigravity",
      },
      {
        number: "03",
        title: "Verify live hooks",
        body: "Run dry-run checks across installed hooks.",
        command: "asc doctor",
      },
    ],
  },
  {
    id: "claude",
    label: "Claude Code",
    summary:
      "Native marketplace plugin with session, subagent, pre-tool, post-tool, Stop verification, and compaction protection.",
    steps: [
      {
        number: "01",
        title: "Add the ASC marketplace",
        body: "Register the GitHub marketplace repository inside Claude Code CLI.",
        command: `claude plugin marketplace add ${GITHUB_REPO_SLUG}`,
      },
      {
        number: "02",
        title: "Install the plugin bundle",
        body: "Pull the canonical rules, workflows, and native hooks.",
        command:
          "claude plugin install agentic-senior-core@agentic-senior-core",
      },
      {
        number: "03",
        title: "Or install CLI + skills globally",
        body: "Use asc global --claude if you prefer managing updates via npm.",
        command: "asc global --claude",
      },
      {
        number: "04",
        title: "Check host registration",
        body: "Confirm active plugin registration and run hook checks.",
        command: "asc doctor",
      },
    ],
  },
  {
    id: "codex",
    label: "Codex CLI",
    summary:
      "Native Codex hooks supporting shell commands, Stop verification, context protection, and patch inspection across macOS, Linux, and Windows.",
    steps: [
      {
        number: "01",
        title: "Add Codex plugin marketplace",
        body: "Register the repository marketplace inside OpenAI Codex CLI.",
        command: `codex plugin marketplace add ${GITHUB_REPO_SLUG}`,
      },
      {
        number: "02",
        title: "Install agentic-senior-core",
        body: "Install the plugin and approve the hook trust prompt once.",
        command: "codex plugin install agentic-senior-core",
      },
      {
        number: "03",
        title: "Or install via ASC CLI",
        body: "Configure ~/.codex/hooks.json directly with absolute paths.",
        command: "asc global --codex",
      },
      {
        number: "04",
        title: "Verify hook manifest",
        body: "Confirm patch and shell dry-runs pass.",
        command: "asc doctor",
      },
    ],
  },
  {
    id: "cursor",
    label: "Cursor",
    summary:
      "Generates always-applied Cursor rules paired with Agent Hooks for shell, edit, and Stop verification checks.",
    steps: [
      {
        number: "01",
        title: "Install ASC CLI globally",
        body: "Install the CLI once globally or run directly with npx.",
        command: INSTALL_COMMAND,
      },
      {
        number: "02",
        title: "Emit Cursor rules & hooks",
        body: "Generate local Cursor rules and hook definitions inside your repository.",
        command: "asc adapter --cursor",
      },
      {
        number: "03",
        title: "Add repo pre-commit fallback",
        body: "Optional Git hook for staged secrets and duplicate code checks.",
        command: "asc install-git-hook",
      },
      {
        number: "04",
        title: "Verify Cursor detection",
        body: "Confirm active rule files and hook setup.",
        command: "asc status",
      },
    ],
  },
  {
    id: "opencode",
    label: "OpenCode",
    summary:
      "JS Plugin with permission guards, compaction recovery, host-tagged tracking, and automatic noisy-rule adaptation.",
    steps: [
      {
        number: "01",
        title: "Install ASC CLI globally",
        body: "Make asc and ascx available across projects.",
        command: INSTALL_COMMAND,
      },
      {
        number: "02",
        title: "Install global OpenCode plugin",
        body: "Registers the JS plugin globally with zero per-project clutter.",
        command: "asc global --opencode",
      },
      {
        number: "03",
        title: "Or emit per-repo OpenCode files",
        body: "Writes AGENTS.md, .opencode/plugins/, and .opencode/skills/ locally.",
        command: "asc adapter --opencode",
      },
    ],
  },
];

export const UNINSTALL_STEPS: readonly InstallStepItem[] = [
  {
    number: "01",
    title: "Preview removals first (optional)",
    body: "List workspace adapters, global installs, and hooks ASC would touch without changing any files.",
    command: "asc uninstall --all --dry-run",
  },
  {
    number: "02",
    title: "Remove workspace & global installs",
    body: "Cleans only ASC-owned files while keeping your custom skills, sibling plugins, and non-ASC hooks intact. Target a single host with --global --antigravity.",
    command: "asc uninstall --all",
  },
  {
    number: "03",
    title: "Purge local state & remove CLI",
    body: "Pass --purge-data to also clear out-of-repo preferences and caches, then remove the global CLI package.",
    command: UNINSTALL_CLI_COMMAND,
  },
];
