import fs from 'node:fs';
import path from 'node:path';

export type AgentVerificationStatus = 'tested-live' | 'config-generated';

function readPyprojectVersion(relPath: string, fallback: string): string {
  try {
    const repoRoot = path.resolve(
      process.cwd(),
      '..',
      'Agent-DNA-Transfer-main',
      'Agent-DNA-Transfer-main',
    );
    const full = path.join(repoRoot, relPath);
    if (!fs.existsSync(full)) return fallback;
    const text = fs.readFileSync(full, 'utf8');
    const match = text.match(/^version\s*=\s*"([^"]+)"/m);
    return match ? match[1] : fallback;
  } catch {
    return fallback;
  }
}

function readPackageJsonVersion(relPath: string, fallback: string): string {
  try {
    const repoRoot = path.resolve(
      process.cwd(),
      '..',
      'Agent-DNA-Transfer-main',
      'Agent-DNA-Transfer-main',
    );
    const full = path.join(repoRoot, relPath);
    if (!fs.existsSync(full)) return fallback;
    const parsed = JSON.parse(fs.readFileSync(full, 'utf8')) as { version?: string };
    return parsed.version ?? fallback;
  } catch {
    return fallback;
  }
}

function readSourceZipInfo(): {
  url: string;
  shaUrl: string;
  filename: string;
  sizeKb: string;
  sha256: string;
} {
  const filename = 'helix-0.1.1-source.zip';
  const fallback = {
    url: `/downloads/${filename}`,
    shaUrl: `/downloads/${filename}.sha256`,
    filename,
    sizeKb: '544 KB',
    sha256: '11a855295f8b577ad23c474309830f09c2fe7338f86b20f7f359adc834c3ffbb',
  };
  try {
    const zipPath = path.resolve(process.cwd(), 'public', 'downloads', filename);
    const shaPath = path.resolve(process.cwd(), 'public', 'downloads', `${filename}.sha256`);
    if (!fs.existsSync(zipPath)) return fallback;
    const stat = fs.statSync(zipPath);
    const sizeKb = `${Math.round(stat.size / 1024)} KB`;
    const sha256 = fs.existsSync(shaPath)
      ? fs.readFileSync(shaPath, 'utf8').trim().split(/\s+/)[0]
      : fallback.sha256;
    return {
      url: `/downloads/${filename}`,
      shaUrl: `/downloads/${filename}.sha256`,
      filename,
      sizeKb,
      sha256,
    };
  } catch {
    return fallback;
  }
}

export const SITE_CONFIG = {
  SITE_URL: 'https://helix.example',
  GITHUB_URL: 'https://github.com/algoAkshay/helix',
  DOCS_URL: null as string | null,
  PYPI_PUBLISHED: false,
  NPM_PUBLISHED: false,
  CI_GREEN: false,
  AGENT_STATUS: {
    claudeCode: 'config-generated' as AgentVerificationStatus,
    claudeDesktop: 'config-generated' as AgentVerificationStatus,
    cursor: 'config-generated' as AgentVerificationStatus,
    windsurf: 'config-generated' as AgentVerificationStatus,
    vscode: 'config-generated' as AgentVerificationStatus,
    gemini: 'config-generated' as AgentVerificationStatus,
    zed: 'config-generated' as AgentVerificationStatus,
    codex: 'config-generated' as AgentVerificationStatus,
  },
  VERSIONS: {
    helixDna: readPyprojectVersion('pyproject.toml', '0.1.1'),
    helixCore: readPyprojectVersion('packages/helix-core/pyproject.toml', '0.1.1'),
    helixCli: readPyprojectVersion('packages/helix-cli/pyproject.toml', '0.1.1'),
    helixMcp: readPyprojectVersion('packages/helix-mcp/pyproject.toml', '0.1.1'),
    helixSdkPython: readPyprojectVersion('packages/helix-sdk-python/pyproject.toml', '0.1.1'),
    helixSdkTs: readPackageJsonVersion('sdks/typescript/package.json', '0.1.0'),
  },
  SOURCE_ZIP: readSourceZipInfo(),
} as const;
