# Helix Website — Ground Truth (`FACTS.md`)

Source of truth (read-only): `C:\Users\LENOVO\Downloads\Agent-DNA-Transfer-main\Agent-DNA-Transfer-main` (`HEAD` `cf18ecf`)
Verified on host: Windows 11, Python `3.12.1`, Node `v20.11.1`, `HELIX_EMBEDDINGS_PROVIDER=hashing`, throwaway `HELIX_HOME` directories.

---

## 1. Package Names, Versions, License & Publication Status

| Package / Artifact | Version | License | PyPI / npm Status | Source File |
|---|---|---|---|---|
| `helix-dna` (meta-package) | `0.1.1` | `Apache-2.0` | **NOT PUBLISHED** (`HTTP 404` free on PyPI) | `pyproject.toml:6-11,27-31` |
| `helix-dna-core` (`helix_core`) | `0.1.1` | `Apache-2.0` | **NOT PUBLISHED** (`HTTP 404` free on PyPI) | `packages/helix-core/pyproject.toml:2-7` |
| `helix-dna-cli` (`helix` CLI) | `0.1.1` | `Apache-2.0` | **NOT PUBLISHED** (`HTTP 404` free on PyPI) | `packages/helix-cli/pyproject.toml:2-7` |
| `helix-dna-mcp` (`helix-mcp` MCP server) | `0.1.1` | `Apache-2.0` | **NOT PUBLISHED** (`HTTP 404` free on PyPI) | `packages/helix-mcp/pyproject.toml:2-7` |
| `helix-dna-sdk` (`helix_sdk`) | `0.1.1` | `Apache-2.0` | **NOT PUBLISHED** (`HTTP 404` free on PyPI) | `packages/helix-sdk-python/pyproject.toml:2-7` |
| `@helix-dna/sdk` (TypeScript SDK) | `0.1.0` | `Apache-2.0` | **NOT PUBLISHED** (`E404` free on npm) | `sdks/typescript/package.json:2-10` |

- `requires-python = ">=3.11"` on every Python package (`classifiers` list Python `3.11` and `3.12`).
- `helix-dna-core` has `dependencies = []` (zero required third-party runtime dependencies).
- `helix-dna-cli` depends on `helix-dna-core`, `helix-dna-mcp`, `pynacl>=1.5`, `typer>=0.12`, `rich`.
- `helix-dna-mcp` depends on `helix-dna-core`, `mcp>=1.0,<2`.
- `helix-dna-sdk` depends on `helix-dna-core`, `pynacl>=1.5`.

---

## 2. Optional Extras (`packages/helix-core/pyproject.toml:22-33`)

| Extra | Packages Added | Purpose & Notes |
|---|---|---|
| `[fast]` | `numpy>=1.26` | Optional vector cosine screening accelerator; pure-stdlib fallback (`math.sumprod` on 3.12) runs identically when absent (`README.md:249`). |
| `[crypto]` | `pynacl>=1.5`, `blake3>=0.4` | `.dna` signing/encryption (`Ed25519` + `XChaCha20-Poly1305` + `Argon2id`) and optional `BLAKE3` hashing (falls back to stdlib `BLAKE2b`). Already pulled by `helix-dna-cli` / `helix-dna-sdk`. |
| `[embeddings]` | `fastembed>=0.3` | Local ONNX semantic embeddings (`BAAI/bge-small-en-v1.5`, downloads model on first uncached use). Without it, offline `HashingEmbedder` (`helix-hashing-v1-256`, `256d`) is used. |
| `[postgres]` | `psycopg[binary]>=3.1`, `pgvector>=0.2` | Experimental `PgVectorStore` backend (partial parity vs `SqliteStore`). |
| `[all]` | `fastembed>=0.3`, `pynacl>=1.5`, `blake3>=0.4` | Convenience bundle in `helix-core`. |

---

## 3. Data Locations & Environment Variables (`config.py:18-138`, `docs/PRIVACY.md:36-40`)

- **Default directory (`default_home()`):**
  - Override: `HELIX_HOME`
  - Windows: `%APPDATA%\helix`
  - Linux: `$XDG_DATA_HOME/helix` or `~/.local/share/helix`
  - macOS: `$XDG_DATA_HOME/helix` if set, else `~/.local/share/helix`
- **Strand SQLite file:** `<HELIX_HOME>/<strand>.helix.db` (`HELIX_STRAND`, default `"default"` → `default.helix.db`).
- **Privacy defaults:** `HELIX_TELEMETRY="off"` (no telemetry code exists), `HELIX_REDACT_PII="1"` (redacts PII/secrets on write), `HELIX_LLM_PROVIDER="none"` (no LLM calls unless user enables `gemini`/`openai`/`ollama`).
- **Deletion:** Deleting the `HELIX_HOME` directory removes all stored memories, edges, history, and `helix-identity` keys. Exported `.dna` files must be deleted separately (`docs/PRIVACY.md:40`).

---

## 4. MCP Agents (`packages/helix-mcp/src/helix_mcp/connect.py:17-26,39-46,100-129`)

| CLI Name | Config File Path | Config Key & Format | Entry Notes |
|---|---|---|---|
| `claude-code` | `~/.claude.json` | `mcpServers` (JSON) | `helix-mcp serve --stdio` |
| `claude-desktop` | Win: `%HOME%\AppData\Roaming\Claude\claude_desktop_config.json`; macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`; Linux: `~/.config/Claude/claude_desktop_config.json` | `mcpServers` (JSON) | `helix-mcp serve --stdio` |
| `cursor` | `~/.cursor/mcp.json` | `mcpServers` (JSON) | `helix-mcp serve --stdio` |
| `windsurf` | `~/.codeium/windsurf/mcp_config.json` | `mcpServers` (JSON) | `helix-mcp serve --stdio` |
| `vscode` | `.vscode/mcp.json` | `servers` (JSON) | Adds `"type": "stdio"` |
| `gemini` | `~/.gemini/settings.json` | `mcpServers` (JSON) | `helix-mcp serve --stdio` |
| `zed` | `~/.config/zed/settings.json` | `context_servers` (JSON) | `helix-mcp serve --stdio` |
| `codex` | `~/.codex/config.toml` | `[mcp_servers.helix]` (TOML) | Appends TOML table if missing |
| Custom (`--path`) | User-supplied path (`--key` default `mcpServers`) | JSON | Merges into object |

Safety guarantees in `connect.py:109-128`:
1. Writes `<filename>.bak` backup before modifying any existing config file.
2. Merges sibling keys (`data.setdefault(key, {})["helix"] = entry`).
3. Refuses to overwrite JSONC / invalid JSON / non-dict JSON (`raises ValueError`: `"cannot parse existing JSON in ... (comments/trailing commas or invalid JSON); back it up and merge the snippet from --print manually."`).
4. Undo: Delete the `"helix"` key from that file (or restore the `.bak` file); no built-in `disconnect` command exists yet.

MCP Server (`helix-mcp serve --stdio`) exposes **12 tools**: `memory_search`, `memory_context`, `memory_write`, `memory_get`, `memory_forget`, `memory_relate`, `memory_list`, `memory_about`, `memory_how`, `memory_learn`, `memory_outcome`, `memory_distill`.

---

## 5. Architecture, Retrieval, Consolidation & `.dna` Codec

- **Retrieval (`retrieve.py:1-90`):** Hybrid search combines Dense cosine vector search + Sparse keyword search (`SqliteStore` SQLite FTS5 BM25) → Reciprocal Rank Fusion (`RRF_K = 60`) → 1-hop graph expansion (PPR-lite neighbor pull) → multi-signal ranking (`W_RRF=0.35`, `W_SIM=0.22`, `W_SAL=0.12`, `W_REC=0.08`, `W_CONF=0.08`, `W_GRAPH=0.15`; `STALE_PENALTY=0.6`) → MMR-lite deduplication. No LLM on the hot retrieval path.
- **Consolidation (`consolidate.py:1-90`):** Four outcomes: `ADD` (new fact), `UPDATE` (refine existing fact), `NOOP` (duplicate ≥ `0.97` cosine similarity; reinforces salience without adding duplicate row), `SUPERSEDE` (replaces contradicted/changed fact; closes old fact's `valid_to`, keeps history, links with `supersedes` edge).
- **`.dna` Container (`strand/codec.py:1-90`):** ZIP archive containing `manifest.json` (metadata + Merkle root + Argon2id wrap params), `manifest.sig` (detached Ed25519 signature over `manifest.signing_bytes()`), and `strand.db.enc` (`XChaCha20-Poly1305` stream encryption with random data key wrapped by Argon2id passphrase KEK; BLAKE2b or optional BLAKE3 Merkle root).

---

## 6. Real Captured Outputs & Conflicts (`Windows 11`, `Python 3.12.1`)

### Verified First-Run & Workflow (`exit 0` each)
- `helix --version` → `helix-dna-cli 0.1.1`
- `helix-mcp --version` → `helix-dna-mcp 0.1.1`
- `helix-mcp --help` → prints usage (`--stdio`, `--http`, `-h, --help`, `--version`)
- `helix init`:
  ```text
  Helix strand ready
    strand:     <HELIX_HOME>\default.helix.db
    embeddings: helix-hashing-v1-256 (256d)
    memories:   0
  ```
- `helix add "We use Postgres for billing." --scope project:billing` → `ADD fact_we-use-postgres-for-billing_m997ktzd5pz8`
- `helix add "All REST API errors use RFC-7807 JSON problem details." --scope project:billing` → `ADD fact_all-rest-api-errors-use-rfc_m997kw14na76`
- `helix search "which database for billing" --scope project:billing` → Rich table (`0.65 | fact | We use Postgres for billing.`, `0.37 | fact | All REST API errors use RFC-7807 JSON problem details.`)
- `helix add "We now use MySQL for billing, no longer Postgres." --scope project:billing` → `SUPERSEDE fact_we-now-use-mysql-for-billing_m997ky86d3fv`
- `helix search "which database for billing" --scope project:billing` → Rich table (`0.61 | fact | We now use MySQL for billing, no longer Postgres.`, `0.37 | ...`)
- `helix export demo-brain.dna --passphrase demo-pass`:
  ```text
  exported -> <HELIX_HOME>\demo-brain.dna
    version 1 · 2 memories · 4 edges
    merkle 075e8748b7489467…  signed by fbe0e15e66a9af66…
  ```
- `helix verify demo-brain.dna`:
  ```text
  signature: valid   integrity hash: valid
  signed by: fbe0e15e66a9af6670b292dffb49b714a4687e836380fa76cc5a815abe4c3938
  ```

### Real Captured Failure & Error Cases
1. **Flipped byte inside `.dna` zip stream (`helix verify tampered.dna`):** `exit 1`:
   `not a valid .dna strand: Bad CRC-32 for file 'strand.db.enc'`
2. **Non-zip `.dna` file (`helix verify not_a_dna.txt`):** `exit 1`:
   `not a valid .dna strand: File is not a zip file`
3. **Conflict found vs doc assumption — re-zipped `.dna` with modified `manifest.json` or `strand.db.enc` (`valid ZIP CRC`):**
   `helix verify` prints `signature: INVALID   integrity hash: valid` (or `integrity hash: INVALID`) and **exits `0`** (`main.py:437-441`), whereas `helix import` calls `import_strand()` which fails closed with `exit 1`. Docs/website should recommend `helix verify` + inspecting both fields (or testing `helix import`), and explicitly show `Bad CRC-32` / non-zip `exit 1` errors honestly.
4. **Missing `[crypto]` extra (`export_dna` without PyNaCl):**
   `crypto.py:32-34` raises `RuntimeError: the .dna strand needs PyNaCl for encryption/signing — install helix-dna-core[crypto] (or pip install pynacl)` (captured `exit 1` traceback in bare-core venv).
5. **PowerShell `Activate.ps1` blocked (`Restricted` execution policy):** `exit 1`:
   `File ... cannot be loaded because running scripts is disabled on this system. For more information, see about_Execution_Policies at https:/go.microsoft.com/fwlink/?LinkID=135170. (+ FullyQualifiedErrorId : UnauthorizedAccess)`
   Fix: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`
6. **`helix` not recognized (venv not activated or `Scripts` not in `PATH`):** `exit 1`:
   `helix : The term 'helix' is not recognized as the name of a cmdlet, function, script file, or operable program.`
   Fix: Activate `.venv` (`.\.venv\Scripts\Activate.ps1` / `source .venv/bin/activate`) or invoke `.\.venv\Scripts\helix.exe` directly.
7. **`helix connect unknown-agent`:** `exit 1`:
   `unknown agent 'unknown-agent'. Supported: claude-code, claude-desktop, codex, cursor, gemini, vscode, windsurf, zed (or pass --path)`
8. **Python `< 3.11`:** Rejected by package metadata (`requires-python = ">=3.11"` in all 5 `pyproject.toml` files).

### Conflict Found Across Repo Docs (Trust Real Behavior)
- `README.md:151-155` highlights 25 commands under "Full CLI", while real `helix --help` prints **58** commands (`docs/RELEASE_FACTS.md:97` was already updated to `58`).
- `helix verify` only exits `1` on malformed/corrupt zip archives (`ValueError`/`RuntimeError` at `main.py:433-436`); when a re-packed `.dna` zip has valid CRCs but invalid Ed25519 signature or SHA-256 hash, it prints `INVALID` cleanly to stdout with exit code `0`, while `helix import` enforces signature + hash with exit `1`.
