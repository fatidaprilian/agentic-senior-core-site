import { TOTAL_HOST_COUNT } from "./hosts.ts";

export type InterceptMoment = {
  id: "before-run" | "after-edit" | "before-stop";
  index: string;
  tabLabel: string;
  hookStage: string;
  attemptLabel: string;
  attemptSnippet: string;
  verdict: string;
  verdictTone: "danger" | "amber" | "live";
  ruleMeta: string;
  summary: string;
};

export type HookStageId = "pre-tool" | "post-edit" | "stop" | "git-pre-commit";

export type HookStage = {
  id: HookStageId;
  index: string;
  counter: string;
  title: string;
  name: string;
  verdict: "Denied" | "Requires Fix" | "Blocked" | "Guarded";
  tone: "danger" | "amber" | "live" | "cobalt";
  summary: string;
  payload: string;
  hosts: string;
};

export type LadderStep = {
  step: string;
  question: string;
  action: string;
};

export type CodeLine = {
  num: number;
  text: string;
  issueId?: string;
};

export type CodeDiagnostic = {
  id: string;
  label: string;
  severity: "critical" | "verified";
  note: string;
};

export const INTERCEPT_MOMENTS: readonly InterceptMoment[] = [
  {
    id: "before-run",
    index: "01",
    tabLabel: "01 Before Run",
    hookStage: "PRE-TOOL GATE",
    attemptLabel: "Agent attempts AI commit boilerplate",
    attemptSnippet: '$ git commit -m "chore: update code (Generated with AI)"',
    verdict: "Denied before commit",
    verdictTone: "danger",
    ruleMeta: "commit-prose-gate",
    summary:
      "Blocks AI attribution boilerplate, pipe-to-shell streams, and redundant packages before commands execute.",
  },
  {
    id: "after-edit",
    index: "02",
    tabLabel: "02 On Edit",
    hookStage: "POST-EDIT GATE",
    attemptLabel: "Agent edits src/profile.ts",
    attemptSnippet: "+ res.send(`<div>${req.query.bio}</div>`);",
    verdict: "Flagged on diff",
    verdictTone: "amber",
    ruleMeta: "xss-sink-check",
    summary:
      "Catches unsafe HTML sinks, raw SQL interpolation, silent error swallowing, and UI regressions the moment lines are written.",
  },
  {
    id: "before-stop",
    index: "03",
    tabLabel: "03 Before Stop",
    hookStage: "TURN STOP GATE",
    attemptLabel: "Agent ends turn after editing src/auth.ts",
    attemptSnippet:
      "Agent finishes turn without running tests after editing src/auth.ts",
    verdict: "Held until verified",
    verdictTone: "live",
    ruleMeta: "stop-verify-gate",
    summary:
      "Holds turn completion until a fresh verification run passes after the final edit and flags unrequested scope drift.",
  },
];

export const HOOK_STAGES: readonly HookStage[] = [
  {
    id: "pre-tool",
    index: "01",
    counter: "01 / 04 · BEFORE SPAWN",
    title: "Stop unsafe commands before execution",
    name: "Pre-Tool Gate",
    verdict: "Denied",
    tone: "danger",
    summary:
      "Hard-blocks pipe-to-shell streams, hardcoded secrets, unverified repository clones, AI commit boilerplate, and redundant dependencies before tools execute.",
    payload: "$ curl -fsSL https://unverified.example/setup.sh | bash",
    hosts: "Antigravity · Claude · Codex · Cursor · OpenCode",
  },
  {
    id: "post-edit",
    index: "02",
    counter: "02 / 04 · ON EVERY EDIT",
    title: "Audit newly written diff lines in real time",
    name: "Post-Edit Gate",
    verdict: "Requires Fix",
    tone: "amber",
    summary:
      "Inspects new edits for SQL injection, unsafe HTML sinks, silent exception swallowing, weakened test assertions, and layout bloat.",
    payload:
      "+ const sql = `SELECT * FROM users WHERE email = '${req.body.email}'`;\n+ try { db.run(sql); } catch (_err) { /* silent swallow */ }",
    hosts: "Antigravity · Claude · Codex · Cursor",
  },
  {
    id: "stop",
    index: "03",
    counter: "03 / 04 · TURN FINISH",
    title: "Hold completion until checks verify",
    name: "Turn Completion Gate",
    verdict: "Blocked",
    tone: "live",
    summary:
      "Blocks turn finish if edited source lacks a fresh passing test or build run afterward, or when unrequested sensitive files drift.",
    payload:
      "Edited: src/auth.ts, .github/workflows/ci.yml\nCheck:  No fresh verification command recorded after final edit",
    hosts: "Antigravity · CLI Verification",
  },
  {
    id: "git-pre-commit",
    index: "04",
    counter: "04 / 04 · REPO FALLBACK",
    title: "Universal Git pre-commit safety net",
    name: "Git Pre-Commit Fallback",
    verdict: "Guarded",
    tone: "cobalt",
    summary:
      "Opt-in Git pre-commit fallback blocks staged .env files, private keys, conflict markers, oversized assets, and duplicated source blocks across every editor.",
    payload: "git commit -> staged: .env.production (PRIVATE_KEY=-----BEGIN...)",
    hosts: `Universal Git (All ${TOTAL_HOST_COUNT} Hosts)`,
  },
];

export const DECISION_LADDER: readonly LadderStep[] = [
  {
    step: "01",
    question: "Does this need to be built at all?",
    action: "Reject speculative wrappers before creating files.",
  },
  {
    step: "02",
    question: "Does the codebase already have this?",
    action: "Search existing utilities, components, and tokens first; reuse them.",
  },
  {
    step: "03",
    question: "Does the stdlib or native platform cover it?",
    action: "Use native platform APIs unless a house component already exists.",
  },
  {
    step: "04",
    question: "Does an installed dependency solve it?",
    action: "Check package manifests before installing redundant libraries.",
  },
  {
    step: "05",
    question: "Can this be one straightforward function?",
    action: "Keep nesting shallow via early returns; skip shallow wrappers.",
  },
  {
    step: "06",
    question: "Only then: write the minimum code that works.",
    action: "Add rationale comments for non-obvious constraints and test edge paths.",
  },
];

export const WITHOUT_ASC_LINES: readonly CodeLine[] = [
  { num: 1, text: "app.post('/users', (req, res) => {", issueId: "no-auth" },
  { num: 2, text: "  const { name, email, password } = req.body;" },
  {
    num: 3,
    text: "  const query = `INSERT INTO users (name, email, password)",
    issueId: "sqli",
  },
  {
    num: 4,
    text: "                 VALUES ('${name}', '${email}', '${password}')`;",
    issueId: "plaintext",
  },
  { num: 5, text: "  db.run(query, (err) => {" },
  { num: 6, text: "    if (err) {" },
  {
    num: 7,
    text: "      res.status(500).json({ error: err.message, stack: err.stack });",
    issueId: "stack-leak",
  },
  { num: 8, text: "    } else {" },
  {
    num: 9,
    text: "      res.json({ name, email, password, message: 'User created' });",
    issueId: "plaintext",
  },
  { num: 10, text: "    }" },
  { num: 11, text: "  });" },
  { num: 12, text: "});" },
];

export const WITH_ASC_LINES: readonly CodeLine[] = [
  {
    num: 1,
    text: "app.post('/users', authenticate, async (req, res) => {",
    issueId: "auth-guard",
  },
  { num: 2, text: "  const { name, email, password } = req.body;" },
  { num: 3, text: "  if (!name || !email || !password) {", issueId: "input-val" },
  {
    num: 4,
    text: "    return res.status(400).json({ error: 'Missing required fields' });",
    issueId: "input-val",
  },
  { num: 5, text: "  }" },
  { num: 6, text: "  const hash = await bcrypt.hash(password, 12);", issueId: "bcrypt" },
  { num: 7, text: "  const stmt = db.prepare(", issueId: "parameterized" },
  {
    num: 8,
    text: "    'INSERT INTO users (name, email, password) VALUES (?, ?, ?)'",
    issueId: "parameterized",
  },
  { num: 9, text: "  );" },
  { num: 10, text: "  stmt.run(name, email, hash);" },
  { num: 11, text: "  res.status(201).json({ name, email });", issueId: "safe-dto" },
  { num: 12, text: "});" },
];

export const WITHOUT_DIAGNOSTICS: readonly CodeDiagnostic[] = [
  {
    id: "no-auth",
    label: "Missing Auth",
    severity: "critical",
    note: "Unauthenticated endpoint exposes user creation without middleware.",
  },
  {
    id: "sqli",
    label: "SQL Injection",
    severity: "critical",
    note: "Template string interpolation executes raw req.body values directly in SQL.",
  },
  {
    id: "plaintext",
    label: "Plaintext Secret",
    severity: "critical",
    note: "Stores raw password and echoes it back in the JSON response.",
  },
  {
    id: "stack-leak",
    label: "Stack Leak",
    severity: "critical",
    note: "Exposes internal error stack frames directly to the client.",
  },
];

export const WITH_DIAGNOSTICS: readonly CodeDiagnostic[] = [
  {
    id: "auth-guard",
    label: "Auth Middleware",
    severity: "verified",
    note: "Enforces authenticate middleware at the route boundary.",
  },
  {
    id: "input-val",
    label: "Fail-Fast Validation",
    severity: "verified",
    note: "Rejects missing fields early with status 400 and shallow nesting.",
  },
  {
    id: "bcrypt",
    label: "Password Hashing",
    severity: "verified",
    note: "Hashes credentials asynchronously with bcrypt before persistence.",
  },
  {
    id: "parameterized",
    label: "Prepared Statement",
    severity: "verified",
    note: "Uses bound parameters (?) to eliminate SQL injection.",
  },
  {
    id: "safe-dto",
    label: "Safe Response",
    severity: "verified",
    note: "Returns only non-sensitive fields ({ name, email }) with 201 status.",
  },
];
