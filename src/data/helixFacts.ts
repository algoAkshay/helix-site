import { SITE_CONFIG, type AgentVerificationStatus } from '../site.config';

export interface AgentInfo {
  id: string;
  cliName: string;
  displayName: string;
  statusKey: keyof typeof SITE_CONFIG.AGENT_STATUS;
  status: AgentVerificationStatus;
  configPath: string;
  configKey: string;
  format: 'JSON' | 'TOML';
  command: string;
  snippet: string;
  confirmNote: string;
  undoNote: string;
}

export const AGENTS_DATA: AgentInfo[] = [
  {
    id: 'claude-code',
    cliName: 'claude-code',
    displayName: 'Claude Code',
    statusKey: 'claudeCode',
    status: SITE_CONFIG.AGENT_STATUS.claudeCode,
    configPath: '~/.claude.json',
    configKey: 'mcpServers',
    format: 'JSON',
    command: 'helix connect claude-code',
    snippet: `{
  "mcpServers": {
    "helix": {
      "command": "helix-mcp",
      "args": ["serve", "--stdio"]
    }
  }
}`,
    confirmNote: 'Run `helix connect claude-code --print` first to preview, then run `helix connect claude-code` and verify `~/.claude.json` contains `mcpServers.helix`.',
    undoNote: 'Remove the `"helix"` object inside `"mcpServers"` in `~/.claude.json` or restore `~/.claude.json.bak` created by `helix connect`.',
  },
  {
    id: 'cursor',
    cliName: 'cursor',
    displayName: 'Cursor',
    statusKey: 'cursor',
    status: SITE_CONFIG.AGENT_STATUS.cursor,
    configPath: '~/.cursor/mcp.json',
    configKey: 'mcpServers',
    format: 'JSON',
    command: 'helix connect cursor',
    snippet: `{
  "mcpServers": {
    "helix": {
      "command": "helix-mcp",
      "args": ["serve", "--stdio"]
    }
  }
}`,
    confirmNote: 'Check `~/.cursor/mcp.json` for the `"helix"` entry and restart Cursor MCP tools if it is already open.',
    undoNote: 'Delete the `"helix"` key from `~/.cursor/mcp.json` or restore `~/.cursor/mcp.json.bak`.',
  },
  {
    id: 'claude-desktop',
    cliName: 'claude-desktop',
    displayName: 'Claude Desktop',
    statusKey: 'claudeDesktop',
    status: SITE_CONFIG.AGENT_STATUS.claudeDesktop,
    configPath: 'Windows: %HOME%\\AppData\\Roaming\\Claude\\claude_desktop_config.json · macOS: ~/Library/Application Support/Claude/claude_desktop_config.json · Linux: ~/.config/Claude/claude_desktop_config.json',
    configKey: 'mcpServers',
    format: 'JSON',
    command: 'helix connect claude-desktop',
    snippet: `{
  "mcpServers": {
    "helix": {
      "command": "helix-mcp",
      "args": ["serve", "--stdio"]
    }
  }
}`,
    confirmNote: 'Inspect your OS Claude Desktop config file for `"helix"` under `"mcpServers"`, then restart Claude Desktop.',
    undoNote: 'Delete `"helix"` from `claude_desktop_config.json` or restore `claude_desktop_config.json.bak`.',
  },
  {
    id: 'vscode',
    cliName: 'vscode',
    displayName: 'VS Code',
    statusKey: 'vscode',
    status: SITE_CONFIG.AGENT_STATUS.vscode,
    configPath: '.vscode/mcp.json (workspace relative)',
    configKey: 'servers',
    format: 'JSON',
    command: 'helix connect vscode',
    snippet: `{
  "servers": {
    "helix": {
      "type": "stdio",
      "command": "helix-mcp",
      "args": ["serve", "--stdio"]
    }
  }
}`,
    confirmNote: 'Open `.vscode/mcp.json` in your project folder and confirm `"servers.helix"` includes `"type": "stdio"`.',
    undoNote: 'Delete `"helix"` from `.vscode/mcp.json` or restore `.vscode/mcp.json.bak`.',
  },
  {
    id: 'windsurf',
    cliName: 'windsurf',
    displayName: 'Windsurf',
    statusKey: 'windsurf',
    status: SITE_CONFIG.AGENT_STATUS.windsurf,
    configPath: '~/.codeium/windsurf/mcp_config.json',
    configKey: 'mcpServers',
    format: 'JSON',
    command: 'helix connect windsurf',
    snippet: `{
  "mcpServers": {
    "helix": {
      "command": "helix-mcp",
      "args": ["serve", "--stdio"]
    }
  }
}`,
    confirmNote: 'Check `~/.codeium/windsurf/mcp_config.json` for `"mcpServers.helix"`.',
    undoNote: 'Delete `"helix"` from `mcp_config.json` or restore `mcp_config.json.bak`.',
  },
  {
    id: 'gemini',
    cliName: 'gemini',
    displayName: 'Gemini CLI',
    statusKey: 'gemini',
    status: SITE_CONFIG.AGENT_STATUS.gemini,
    configPath: '~/.gemini/settings.json',
    configKey: 'mcpServers',
    format: 'JSON',
    command: 'helix connect gemini',
    snippet: `{
  "mcpServers": {
    "helix": {
      "command": "helix-mcp",
      "args": ["serve", "--stdio"]
    }
  }
}`,
    confirmNote: 'Check `~/.gemini/settings.json` for `"mcpServers.helix"`. Note: if the file has comments or trailing commas, `helix connect` exits with an error rather than stripping your comments—use `--print` to paste manually.',
    undoNote: 'Delete `"helix"` from `~/.gemini/settings.json` or restore `settings.json.bak`.',
  },
  {
    id: 'zed',
    cliName: 'zed',
    displayName: 'Zed',
    statusKey: 'zed',
    status: SITE_CONFIG.AGENT_STATUS.zed,
    configPath: '~/.config/zed/settings.json',
    configKey: 'context_servers',
    format: 'JSON',
    command: 'helix connect zed',
    snippet: `{
  "context_servers": {
    "helix": {
      "command": "helix-mcp",
      "args": ["serve", "--stdio"]
    }
  }
}`,
    confirmNote: 'Verify `~/.config/zed/settings.json` contains `"context_servers.helix"`. If your Zed settings use JSONC comments, copy the `--print` snippet manually.',
    undoNote: 'Remove `"helix"` under `"context_servers"` or restore `settings.json.bak`.',
  },
  {
    id: 'codex',
    cliName: 'codex',
    displayName: 'Codex',
    statusKey: 'codex',
    status: SITE_CONFIG.AGENT_STATUS.codex,
    configPath: '~/.codex/config.toml',
    configKey: 'mcp_servers',
    format: 'TOML',
    command: 'helix connect codex',
    snippet: `[mcp_servers.helix]
command = "helix-mcp"
args = ["serve", "--stdio"]`,
    confirmNote: 'Inspect `~/.codex/config.toml` for the `[mcp_servers.helix]` section.',
    undoNote: 'Remove the `[mcp_servers.helix]` block from `~/.codex/config.toml` or restore `config.toml.bak`.',
  },
];

export interface HeroTerminalLine {
  kind: 'cmd' | 'out';
  text: string;
}

export const HERO_TERMINAL_LINES: HeroTerminalLine[] = [
  { kind: 'cmd', text: 'helix init' },
  {
    kind: 'out',
    text: 'Helix strand ready\n  strand:     <HELIX_HOME>\\default.helix.db\n  embeddings: helix-hashing-v1-256 (256d)\n  memories:   0',
  },
  { kind: 'cmd', text: 'helix add "We use Postgres for billing." --scope project:billing' },
  { kind: 'out', text: 'ADD fact_we-use-postgres-for-billing_m997ktzd5pz8' },
  { kind: 'cmd', text: 'helix search "which database for billing" --scope project:billing' },
  {
    kind: 'out',
    text: 'score | type | memory\n 0.65 | fact | We use Postgres for billing.\n 0.37 | fact | All REST API errors use RFC-7807 JSON problem details.',
  },
  { kind: 'cmd', text: 'helix add "We now use MySQL for billing, no longer Postgres." --scope project:billing' },
  { kind: 'out', text: 'SUPERSEDE fact_we-now-use-mysql-for-billing_m997ky86d3fv' },
  { kind: 'cmd', text: 'helix export demo-brain.dna --passphrase demo-pass && helix verify demo-brain.dna' },
  {
    kind: 'out',
    text: 'exported -> <HELIX_HOME>\\demo-brain.dna\n  version 1 · 2 memories · 4 edges\nsignature: valid   integrity hash: valid',
  },
];

export interface PrivacyNetworkRow {
  source: string;
  mechanism: string;
  trigger: string;
  defaultState: string;
}

export const PRIVACY_INVENTORY: PrivacyNetworkRow[] = [
  {
    source: 'providers.py:52,71,115',
    mechanism: 'urllib.request.urlopen (Gemini / OpenAI)',
    trigger: 'Opt-in only: HELIX_LLM_PROVIDER=gemini|openai + API key',
    defaultState: 'Off (HELIX_LLM_PROVIDER=none)',
  },
  {
    source: 'providers.py:150',
    mechanism: 'urllib.request.urlopen (Ollama)',
    trigger: 'Opt-in local HTTP: HELIX_LLM_PROVIDER=ollama',
    defaultState: 'Off (loopback 127.0.0.1:11434 when set)',
  },
  {
    source: 'embed/local.py:17,20',
    mechanism: 'fastembed.TextEmbedding ONNX fetch',
    trigger: 'Optional [embeddings] extra on first uncached BAAI/bge-small-en-v1.5 run',
    defaultState: 'Falls back to offline HashingEmbedder',
  },
  {
    source: 'sync.py:59,65',
    mechanism: 'urllib.request.urlopen (HttpBackend)',
    trigger: 'Explicit CLI: helix push/pull http(s)://...',
    defaultState: 'Off unless user runs remote sync',
  },
  {
    source: 'sync.py:88,94',
    mechanism: 'boto3.client("s3") (S3Backend)',
    trigger: 'Explicit CLI: helix push/pull s3://bucket/prefix + credentials',
    defaultState: 'Off; mocked-tested only',
  },
  {
    source: 'pgvector_store.py:57',
    mechanism: 'psycopg.connect(dsn) (PgVectorStore)',
    trigger: 'Opt-in experimental backend ([postgres] + DSN)',
    defaultState: 'Off (SqliteStore file is default)',
  },
  {
    source: 'daemon.py:215,231',
    mechanism: 'ThreadingHTTPServer + webbrowser.open',
    trigger: 'Explicit CLI: helix dashboard / helix daemon',
    defaultState: 'Loopback 127.0.0.1:8787 (rejects non-loopback)',
  },
  {
    source: 'relay.py:315',
    mechanism: '_RelayServer(ThreadingHTTPServer)',
    trigger: 'Explicit CLI: helix relay',
    defaultState: 'Loopback 127.0.0.1:8788; non-loopback requires token',
  },
];

export interface BenchmarkRow {
  workload: string;
  scale: string;
  mode: string;
  addTotalS: string;
  addsPerS: string;
  recallP50Ms: string;
  recallP95Ms: string;
}

export const BENCHMARK_ROWS: BenchmarkRow[] = [
  { workload: 'default', scale: '1,000', mode: 'pure stdlib (Python 3.12)', addTotalS: '6.168', addsPerS: '162.128', recallP50Ms: '12.731', recallP95Ms: '28.727' },
  { workload: 'default', scale: '1,000', mode: '[fast] (numpy 2.5.5)', addTotalS: '5.483', addsPerS: '182.366', recallP50Ms: '10.169', recallP95Ms: '21.910' },
  { workload: 'default', scale: '5,000', mode: 'pure stdlib (Python 3.12)', addTotalS: '43.436', addsPerS: '115.111', recallP50Ms: '41.369', recallP95Ms: '90.669' },
  { workload: 'default', scale: '5,000', mode: '[fast] (numpy 2.5.5)', addTotalS: '16.602', addsPerS: '301.177', recallP50Ms: '30.284', recallP95Ms: '72.840' },
  { workload: 'audit', scale: '1,000', mode: 'pure stdlib (Python 3.12)', addTotalS: '5.253', addsPerS: '190.354', recallP50Ms: '5.765', recallP95Ms: '8.105' },
  { workload: 'audit', scale: '1,000', mode: '[fast] (numpy 2.5.5)', addTotalS: '4.927', addsPerS: '202.950', recallP50Ms: '4.844', recallP95Ms: '6.988' },
  { workload: 'audit', scale: '5,000', mode: 'pure stdlib (Python 3.12)', addTotalS: '17.638', addsPerS: '283.483', recallP50Ms: '10.620', recallP95Ms: '13.631' },
  { workload: 'audit', scale: '5,000', mode: '[fast] (numpy 2.5.5)', addTotalS: '10.286', addsPerS: '486.087', recallP50Ms: '7.262', recallP95Ms: '10.803' },
];

export interface StatusEntry {
  area: string;
  badge: 'Verified' | 'Experimental' | 'Not yet';
  tone: 'ok' | 'exp' | 'muted';
  details: string;
}

export const STATUS_ENTRIES: StatusEntry[] = [
  {
    area: 'Core SQLite engine, FTS5, consolidation & .dna codec',
    badge: 'Verified',
    tone: 'ok',
    details: '380 Python tests passed (3 skipped) with numpy 2.5.5; 379 passed (4 skipped) pure stdlib on Windows 11, Python 3.12.1, HELIX_EMBEDDINGS_PROVIDER=hashing.',
  },
  {
    area: 'CLI (`helix`) & MCP stdio server (`helix-mcp`)',
    badge: 'Verified',
    tone: 'ok',
    details: 'Fresh-venv installs (including source ZIP without .git), init/add/search/supersede/export/verify, demo_session.ps1, and JSON-RPC initialize + 12 tools/list verified.',
  },
  {
    area: 'TypeScript SDK (`@helix-dna/sdk`)',
    badge: 'Verified',
    tone: 'ok',
    details: 'Passes tsc --noEmit, tsup build, and 5 mocked-fetch Vitest unit tests. Not yet published to npm.',
  },
  {
    area: 'Agent connections (`helix connect`)',
    badge: 'Experimental',
    tone: 'exp',
    details: 'Config file generation, sibling preservation, .bak backup, and JSONC refusal are unit-tested and tested with --path/--print; live desktop/IDE apps were not opened and tested end-to-end.',
  },
  {
    area: 'Web dashboard (`helix dashboard`)',
    badge: 'Experimental',
    tone: 'exp',
    details: 'Scaffolded React app builds (`vite build` + `tsc --noEmit` pass) and `daemon.py` binds 127.0.0.1:8787 rejecting non-loopback Origin/Host, but interactive browser runtime against a live daemon was not run.',
  },
  {
    area: 'VS Code & browser extensions (`editors/vscode`, `apps/browser-extension`)',
    badge: 'Experimental',
    tone: 'exp',
    details: 'Compile/syntax checked only (`tsc -p ./` and `node --check`). Live editor/browser host execution has not been verified.',
  },
  {
    area: 'PgVectorStore (`[postgres]`)',
    badge: 'Experimental',
    tone: 'exp',
    details: 'Partial parity vs SqliteStore (missing statuses filter, erasure tombstones, hash-chained audit log, backup_to). Live Postgres tests skipped without HELIX_TEST_PG_DSN.',
  },
  {
    area: 'S3 / R2 sync (`S3Backend`) & HTTP relay (`helix relay`)',
    badge: 'Experimental',
    tone: 'exp',
    details: 'Optional self-hosted sync. S3Backend is verified with a mocked in-memory boto3 client only; live AWS S3 / Cloudflare R2 was not tested.',
  },
  {
    area: 'Local ONNX embeddings (`fastembed`)',
    badge: 'Not yet',
    tone: 'muted',
    details: 'Not installed in verification environment (`test_polish.py:120,130` skipped). Semantic recall quality with BAAI/bge-small-en-v1.5 is not verified here.',
  },
  {
    area: 'macOS, Linux & Python 3.11 live runtimes',
    badge: 'Not yet',
    tone: 'muted',
    details: 'All measurements ran on Windows 11 with Python 3.12.1. GitHub Actions CI matrix YAML is validated locally, not executed in hosted Linux/macOS/3.11 runners yet.',
  },
  {
    area: 'PyPI & npm package installs (`pip install helix-dna`)',
    badge: 'Not yet',
    tone: 'muted',
    details: 'Names checked free (404), local wheels/sdists pass `twine check`, but packages have not been published to PyPI or npm yet.',
  },
];

export interface TroubleshootEntry {
  id: string;
  category: 'Install' | 'CLI & Python' | '.dna & Crypto' | 'Agents' | 'Privacy & Uninstall';
  symptom: string;
  exactError?: string;
  cause: string;
  fix: string;
}

export const TROUBLESHOOTING_ENTRIES: TroubleshootEntry[] = [
  {
    id: 'ps-execution-policy',
    category: 'Install',
    symptom: 'PowerShell blocks .\\.venv\\Scripts\\Activate.ps1',
    exactError: 'cannot be loaded because running scripts is disabled on this system. (+ FullyQualifiedErrorId : UnauthorizedAccess)',
    cause: 'Windows PowerShell defaults to Restricted execution policy for local scripts.',
    fix: 'Run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once in PowerShell, or bypass activation by calling `.\\.venv\\Scripts\\helix.exe --version` directly.',
  },
  {
    id: 'helix-not-recognized',
    category: 'Install',
    symptom: '`helix` is not recognized after installation',
    exactError: "helix : The term 'helix' is not recognized as the name of a cmdlet, function, script file, or operable program.",
    cause: 'Your terminal is not inside the virtual environment where Helix was installed, or its Scripts/bin folder is not on PATH.',
    fix: 'Activate your venv (`.\u005c.venv\\Scripts\\Activate.ps1` on Windows or `source .venv/bin/activate` on macOS/Linux) or run `.\u005c.venv\\Scripts\\helix.exe --version` directly.',
  },
  {
    id: 'python-too-old',
    category: 'CLI & Python',
    symptom: 'pip rejects Helix during install due to Python version',
    exactError: 'ERROR: Package requires a different Python: 3.10.x not in >=3.11',
    cause: 'All Helix packages specify `requires-python = ">=3.11"`.',
    fix: 'Install Python 3.11 or 3.12 from python.org (`py -3.12 -m venv .venv` on Windows if multiple versions are installed).',
  },
  {
    id: 'missing-crypto',
    category: '.dna & Crypto',
    symptom: '.dna export or import fails in a bare helix-core install',
    exactError: 'RuntimeError: the .dna strand needs PyNaCl for encryption/signing — install `helix-dna-core[crypto]` (or `pip install pynacl`)',
    cause: 'If you installed only `./packages/helix-core` without `[crypto]` or `helix-cli`, PyNaCl is omitted to keep zero third-party deps.',
    fix: 'Run `pip install "./packages/helix-core[crypto]"` or install the full CLI suite (`pip install ./packages/helix-core ./packages/helix-mcp ./packages/helix-cli`).',
  },
  {
    id: 'verify-corrupt',
    category: '.dna & Crypto',
    symptom: '`helix verify` fails on a modified or non-.dna file',
    exactError: "not a valid .dna strand: Bad CRC-32 for file 'strand.db.enc' (exit 1) / File is not a zip file (exit 1)",
    cause: 'The `.dna` zip stream was truncated, altered in transit, or is not a `.dna` archive. (Note: if an archive was re-zipped with valid CRCs but edited payload/manifest, `helix verify` prints `INVALID` with exit 0 while `helix import` exits 1.)',
    fix: 'Re-export the `.dna` from the source machine or copy without modifying the binary stream.',
  },
  {
    id: 'connect-jsonc',
    category: 'Agents',
    symptom: '`helix connect` refuses to modify a settings file',
    exactError: 'cannot parse existing JSON in ... (comments/trailing commas or invalid JSON); back it up and merge the snippet from --print manually.',
    cause: 'Editors like VS Code or Zed often allow `//` comments or trailing commas in JSON settings; `helix connect` refuses to write rather than deleting your comments.',
    fix: 'Run `helix connect <agent> --print` and paste the printed JSON snippet into your config file manually.',
  },
  {
    id: 'connect-unknown',
    category: 'Agents',
    symptom: 'Unknown agent name passed to `helix connect`',
    exactError: "unknown agent '...'. Supported: claude-code, claude-desktop, codex, cursor, gemini, vscode, windsurf, zed (or pass --path)",
    cause: 'Only the 8 built-in agent identifiers are resolved automatically.',
    fix: 'Use one of the 8 names or pass `--path <config-file> --key <json-key>` for custom MCP clients.',
  },
  {
    id: 'search-empty',
    category: 'CLI & Python',
    symptom: '`helix search` prints `no matching memories` on first try',
    exactError: 'no matching memories (exit 0)',
    cause: 'Running `search` initializes an empty `default.helix.db` cleanly, or your `--scope` filter does not match where facts were saved.',
    fix: 'Teach Helix a fact with `helix add "..."` (matching `--scope` or omit `--scope` to search across scopes).',
  },
];

export interface FaqEntry {
  q: string;
  a: string;
}

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    q: 'Is my data sent anywhere?',
    a: 'No by default. Core extraction (`HashingEmbedder`), SQLite storage (`SqliteStore`), hybrid search, redaction, and `.dna` signing/encryption were verified to succeed with `socket.socket` and `urllib.request.urlopen` blocked. External network calls only occur if you opt into an LLM provider (`HELIX_LLM_PROVIDER`), download `fastembed` models (`[embeddings]`), or explicitly run remote `helix push`/`pull`.',
  },
  {
    q: 'Which Python version do I need?',
    a: 'Python 3.11 or 3.12 (`requires-python = ">=3.11"`). Verification on this project ran live on Windows 11 with Python 3.12.1. For large strands on Python 3.11, adding `./packages/helix-core[fast]` (`numpy`) avoids the slower pure-Python cosine loop.',
  },
  {
    q: 'Do I need an API key?',
    a: 'No. Helix uses deterministic heuristic extraction and a local 256-dimension hashing embedder out of the box (`$0`, offline). An API key is only needed if you optionally configure `HELIX_LLM_PROVIDER=gemini` or `openai` for LLM-assisted reflection or gray-band consolidation.',
  },
  {
    q: 'How do I back up or move my memory to another computer?',
    a: 'Run `helix export my-brain.dna`. Helix prompts for (or reads `HELIX_PASSPHRASE`) a passphrase, encrypts your strand with XChaCha20-Poly1305 (wrapped via Argon2id), and signs the manifest with Ed25519. On the new computer, run `helix verify my-brain.dna` and `helix import my-brain.dna`.',
  },
  {
    q: 'How do I uninstall Helix and delete all stored data?',
    a: 'Run `pip uninstall -y helix-dna helix-dna-sdk helix-dna-cli helix-dna-mcp helix-dna-core`, remove the `"helix"` server block from any connected agent config (`.bak` backups exist beside edited configs), and delete your Helix data folder (`%APPDATA%\\helix` on Windows, `~/.local/share/helix` on macOS/Linux, or `$HELIX_HOME`), plus any exported `.dna` files.',
  },
];
