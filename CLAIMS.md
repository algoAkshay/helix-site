# Helix Website — Claims Verification Table (`CLAIMS.md`)

Every factual statement on Home (`/`), Install (`/install/`), Privacy (`/privacy/`), and Status (`/status/`) mapped to its primary source-of-truth evidence.

| Page | Claim | Evidence (`file:line` or real command) | Status |
|---|---|---|---|
| Home / Install | Version `0.1.1` (`helix-dna`, `helix-dna-core`, `helix-dna-cli`, `helix-dna-mcp`, `helix-dna-sdk`) | `pyproject.toml:7`, `packages/*/pyproject.toml:3` | **VERIFIED** |
| Home / Install | Package names free on PyPI (`helix-dna*`) & npm (`@helix-dna/sdk`), not yet published (`Beta: install from source`) | `https://pypi.org/pypi/<name>/json` (`HTTP 404`), `npm view @helix-dna/sdk` (`E404`) | **VERIFIED** |
| Home / Install | License is Apache-2.0 | `LICENSE:1-30`, `pyproject.toml:11` | **VERIFIED** |
| Home | Local SQLite storage (`<HELIX_HOME>/<strand>.helix.db`, default `default.helix.db`), zero account/API key required | `packages/helix-core/src/helix_core/config.py:18-28,62-116,130-138` | **VERIFIED** |
| Home | 100% offline core: `remember`, `recall`, `export_strand`, `verify_strand` run with `socket.socket` and `urllib.request.urlopen` blocked | `docs/PRIVACY.md:5`, empirical netblock run (`NETBLOCK_EXIT=0`) | **VERIFIED** |
| Home | Hybrid recall combines 256d local vectors + SQLite FTS5 BM25 + RRF (`k=60`) + 1-hop graph expansion without an LLM on hot path | `packages/helix-core/src/helix_core/retrieve.py:1-90`, `FACTS.md` (`helix init` shows `256d`) | **VERIFIED** |
| Home / Quickstart | Consolidation closes changed facts (`SUPERSEDE`, `valid_to`) and links `supersedes` edge; hero session terminal replay | `packages/helix-core/src/helix_core/consolidate.py:1-90`, captured `phaseA_capture.py` output (`EXIT=0`) | **VERIFIED** |
| Home / Install | Signed, encrypted `.dna` uses Argon2id KDF, XChaCha20-Poly1305 stream cipher, Ed25519 signature, BLAKE2b/BLAKE3 Merkle | `packages/helix-core/src/helix_core/strand/codec.py:1-90` | **VERIFIED** |
| Home / Connect | 8 MCP clients supported (`claude-code`, `claude-desktop`, `cursor`, `windsurf`, `vscode`, `gemini`, `zed`, `codex`) + `--path`/`--key`; writes `.bak` and refuses JSONC | `packages/helix-mcp/src/helix_mcp/connect.py:17-26,109-128`, `packages/helix-mcp/tests/test_mcp.py` | **EXPERIMENTAL** (generated & unit-tested; live IDE/desktop host apps not run) |
| Install | Verified Windows 11 `Python 3.12.1` install (`pip install ./packages/helix-core ./packages/helix-mcp ./packages/helix-cli ./packages/helix-sdk-python`), `helix --version` -> `helix-dna-cli 0.1.1`, `helix-mcp --version` -> `helix-dna-mcp 0.1.1` | Fresh venv extracted from built `dist/install/index.html` (`EXIT=0`), `docs/INSTALL.md:31-35` | **VERIFIED** |
| Install | Requires Python `>=3.11`; source ZIP (no `.git`) & bare `helix-core` (`dependencies = []`) install cleanly | `packages/helix-core/pyproject.toml:6,20`, fresh `helix_prep_zip_copy` install (`EXIT=0`) | **VERIFIED** |
| Install | macOS and Linux commands follow standard Python venv usage | `docs/INSTALL.md:43-48` | **OMITTED AS TESTED** (labeled explicitly "not yet tested on this OS") |
| Install / Status | `[fast]` (`numpy>=1.26`), `[crypto]` (`pynacl>=1.5`, `blake3>=0.4`) | `packages/helix-core/pyproject.toml:28,32`, `pytest` with `numpy 2.5.5` (`380 passed, 3 skipped`) and without `numpy` (`379 passed, 4 skipped`) | **VERIFIED** |
| Install / Status | `[embeddings]` (`fastembed>=0.3`, `BAAI/bge-small-en-v1.5`) | `packages/helix-core/pyproject.toml:25`, `embed/local.py:17,20` | **OMITTED AS TESTED** (`test_polish.py:120,130` skipped; labeled "Not yet") |
| Install / Status | `[postgres]` (`PgVectorStore`) | `packages/helix-core/pyproject.toml:30`, `README.md:282`, `test_store_protocol.py:21` skipped | **EXPERIMENTAL** (partial parity) |
| Privacy | Complete 8-entry network inventory, `HELIX_TELEMETRY=off`, `HELIX_REDACT_PII=1`, `GeminiProvider` error string caveat, OS data paths & deletion | `docs/PRIVACY.md:1-40`, `packages/helix-core/src/helix_core/config.py:18-28,107-112` | **VERIFIED** |
| Status | Web dashboard (`helix dashboard`) | `README.md:284`, `daemon.py` (`vite build` + `tsc` pass; live browser daemon not run) | **EXPERIMENTAL** |
| Status | VS Code extension (`editors/vscode`) & browser extension (`apps/browser-extension`) | `README.md:284`, `docs/RELEASE_FACTS.md:139` (`tsc` / `node --check` only) | **EXPERIMENTAL** |
| Status | S3 sync (`S3Backend`) & HTTP relay (`helix relay`) | `README.md:281-283`, `test_sync.py` mocked `boto3` | **EXPERIMENTAL** |
| Status | Single-host performance table (`tools/bench_scale.py`, `default`/`audit` at 1k/5k, Python 3.12 vs simulated 3.11 `_SUMPROD=None`) | `README.md:249-277` (with explicit single-host Windows 11, hashing embedder, `O(N)` brute-force scan caveats) | **EXPERIMENTAL** (single-host hashing measurement) |
| All | Client testimonials, user counts, download metrics, third-party logos, GitHub star counts | None in repo | **OMITTED** |
