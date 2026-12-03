import { GITHUB_REPO_SLUG, INSTALL_COMMAND } from "../constants/release.ts";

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
  id: "all" | "claude" | "antigravity" | "codex" | "cursor" | "opencode";
  label: string;
  summary: string;
  steps: readonly InstallStepItem[];
};

export const HOST_MATRIX: readonly HostEntry[] = [
  {
    name: "Google Antigravity",
    tier: 1,
    tierLabel: "Tier 1 · Full Hooks",
    delivery: "Native Plugin",
    sessionStart: true,
    preTool: true,
    postTool: true,
    stop: true,
    installCmd: "asc global --antigravity",
    notes: "App, IDE, and CLI with Stop verification & Scope Drift gates.",
  },
  {
    name: "Claude Code",
    tier: 1,
    tierLabel: "Tier 1 · Full Hooks",
    delivery: "Native Plugin",
    sessionStart: true,
    preTool: true,
    postTool: true,
    stop: false,
    installCmd: `claude plugin marketplace add ${GITHUB_REPO_SLUG}`,
    notes: "Marketplace plugin + SubagentStart & PreCompact guards.",
  },
  {
    name: "OpenAI Codex CLI",
    tier: 1,
    tierLabel: "Tier 1 · Full Hooks",
    delivery: "Native Plugin",
    sessionStart: true,
    preTool: true,
    postTool: true,
    stop: false,
    installCmd: `codex plugin marketplace add ${GITHUB_REPO_SLUG}`,
    notes: "Supports apply_patch & commandWindows with SHA-256 trust.",
  },
  {
    name: "Cursor",
    tier: 1,
    tierLabel: "Tier 1 · Full Hooks",
    delivery: "Adapter",
    sessionStart: true,
    preTool: true,
    postTool: true,
    stop: false,
    installCmd: "asc adapter --cursor",
    notes: "Emits .cursor/rules/*.mdc (alwaysApply) + Cursor Hooks v1.",
  },
  {
    name: "GitHub Copilot CLI",
    tier: 1,
    tierLabel: "Tier 1 · Full Hooks",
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
    tierLabel: "Tier 2 · JS Plugin",
    delivery: "JS Plugin",
    sessionStart: true,
    preTool: true,
    postTool: false,
    stop: false,
    installCmd: "asc global --opencode",
    notes: "V2 setup(ctx) plugin with host-tagged evidence & auto-demotion.",
  },
  {
    name: "Kilo Code",
    tier: 2,
    tierLabel: "Tier 2 · JS Plugin",
    delivery: "JS Plugin",
    sessionStart: true,
    preTool: true,
    postTool: false,
    stop: false,
    installCmd: "asc adapter --kilocode",
    notes: "JS plugin + Markdown rules under .kilo/.",
  },
  {
    name: "Gemini CLI",
    tier: 3,
    tierLabel: "Tier 3 · Skills Only",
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
    tierLabel: "Tier 3 · Skills Only",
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
    tierLabel: "Tier 3 · Skills Only",
    delivery: "Native Plugin",
    sessionStart: false,
    preTool: false,
    postTool: false,
    stop: false,
    installCmd: INSTALL_COMMAND,
    notes: "Python plugin entrypoint (__init__.py + plugin.yaml).",
  },
  {
    name: "Devin Desktop",
    tier: 4,
    tierLabel: "Tier 4 · Instruction",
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
    tierLabel: "Tier 4 · Instruction",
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
    tierLabel: "Tier 4 · Instruction",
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
    tierLabel: "Tier 4 · Instruction",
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
    tierLabel: "Tier 4 · Instruction",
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
    tierLabel: "Tier 4 · Instruction",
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
    tierLabel: "Tier 4 · Instruction",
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
    tierLabel: "Tier 4 · Instruction",
    delivery: "Adapter",
    sessionStart: false,
    preTool: false,
    postTool: false,
    stop: false,
    installCmd: "asc adapter --aider",
    notes: "Emits CONVENTIONS.md; pair with asc install-git-hook.",
  },
];

export const TOTAL_HOST_COUNT = HOST_MATRIX.length;
export const NATIVE_HOOK_HOST_COUNT = HOST_MATRIX.filter(
  (host) => host.tier === 1,
).length;
export const ADDITIONAL_HOST_COUNT = TOTAL_HOST_COUNT - NATIVE_HOOK_HOST_COUNT;

export const INSTALL_PRESETS: readonly InstallPreset[] = [
  {
    id: "all",
    label: "All Hosts",
    summary:
      "Install globally once, configure detected plugin hosts with zero project files, and optionally enable the global Git pre-commit gate.",
    steps: [
      {
        number: "01",
        title: "Install or force-update globally",
        body: "Use @latest so asc, agentic-senior-core, and ascx are immediately updated in PATH.",
        command: INSTALL_COMMAND,
      },
      {
        number: "02",
        title: "Configure all detected global hosts",
        body: "Write global rules, skills, and hooks with zero project-root files. Append --with-git-hook for the global pre-commit gate.",
        command: "asc global --all --with-git-hook",
      },
      {
        number: "03",
        title: "Emit per-project adapters (optional)",
        body: "Generate local instruction adapters only for Tier 3/4 editors inside an explicit repository.",
        command: "asc adapter --all",
      },
      {
        number: "04",
        title: "Verify manifests and hook latency",
        body: "Run live hook dry-runs and confirm detected host capability tiers.",
        command: "asc doctor && asc status",
      },
    ],
  },
  {
    id: "claude",
    label: "Claude Code",
    summary:
      "Native marketplace plugin with SessionStart, SubagentStart, PreToolUse, PostToolUse, and plain-text PreCompact protection.",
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
        body: "Pull the canonical rules, 8 skills, and .claude-plugin hooks.",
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
        body: "Confirm Tier 1 plugin status and run hook latency checks.",
        command: "asc doctor",
      },
    ],
  },
  {
    id: "antigravity",
    label: "Antigravity",
    summary:
      "Full 5-stage lifecycle enforcement across App, IDE, and CLI including PreInvocation ladder pulses and Stop verification.",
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
        body: "Installs canonical rules, skills, and hooks.json globally with zero repo files.",
        command: "asc global --antigravity",
      },
      {
        number: "03",
        title: "Fingerprint current workspace",
        body: "Cache stack, layers, and solo/team-guest posture out-of-repo.",
        command: "asc profile --scan",
      },
      {
        number: "04",
        title: "Verify hooks & preview tooling",
        body: "Run live hook dry-runs and inspect millisecond hook latencies.",
        command: "asc doctor",
      },
    ],
  },
  {
    id: "codex",
    label: "Codex CLI",
    summary:
      "Native codex-hooks.json supporting Bash and apply_patch inspection with SHA-256 Trust Review and Windows commandWindows support.",
    steps: [
      {
        number: "01",
        title: "Add Codex plugin marketplace",
        body: "Register the official repository marketplace inside OpenAI Codex CLI.",
        command: `codex plugin marketplace add ${GITHUB_REPO_SLUG}`,
      },
      {
        number: "02",
        title: "Install agentic-senior-core",
        body: "Install the plugin and approve the SHA-256 hook trust prompt once.",
        command: "codex plugins install agentic-senior-core",
      },
      {
        number: "03",
        title: "Or install via ASC CLI",
        body: "Configure ~/.codex/hooks.json directly with absolute paths.",
        command: "asc global --codex",
      },
      {
        number: "04",
        title: "Verify Codex hook manifest",
        body: "Confirm codex-apply-patch and PreToolUse dry-runs pass.",
        command: "asc doctor",
      },
    ],
  },
  {
    id: "cursor",
    label: "Cursor",
    summary:
      "Generates .cursor/rules/agentic-senior-core.mdc (alwaysApply) paired with Cursor Agent Hooks v1 for shell and tool checks.",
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
        body: "Run inside your repository to generate .cursor/rules and .cursor/hooks.json.",
        command: "asc adapter --cursor",
      },
      {
        number: "03",
        title: "Add repo pre-commit fallback",
        body: "Optional Git hook for secrets, oversized blobs, and jscpd clone checks.",
        command: "asc install-git-hook",
      },
      {
        number: "04",
        title: "Verify Cursor Tier 1 detection",
        body: "Confirm active rule files and hook execution timing.",
        command: "asc status",
      },
    ],
  },
  {
    id: "opencode",
    label: "OpenCode",
    summary:
      "Tier 2 JS Plugin (setup(ctx)) with standalone host-tagged evidence tracking, permission guards, and auto-demotion parity.",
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
        body: "Registers the V2 JS plugin globally with zero per-project clutter.",
        command: "asc global --opencode",
      },
      {
        number: "03",
        title: "Or emit per-repo OpenCode files",
        body: "Writes AGENTS.md, .opencode/plugins/, and .opencode/skills/ locally.",
        command: "asc adapter --opencode",
      },
      {
        number: "04",
        title: "Inspect OpenCode evidence telemetry",
        body: "Review host-tagged hit, fix, and override rates per repo.",
        command: "asc insights",
      },
    ],
  },
];
