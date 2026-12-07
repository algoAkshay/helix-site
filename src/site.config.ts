export type AgentVerificationStatus = 'tested-live' | 'config-generated';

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
    helixDna: '0.1.1',
    helixCore: '0.1.1',
    helixCli: '0.1.1',
    helixMcp: '0.1.1',
    helixSdkPython: '0.1.1',
    helixSdkTs: '0.1.0',
  },
  SOURCE_ZIP: {
    url: '/downloads/helix-0.1.1-source.zip',
    shaUrl: '/downloads/helix-0.1.1-source.zip.sha256',
    filename: 'helix-0.1.1-source.zip',
    sizeKb: '544 KB',
    sha256: '11a855295f8b577ad23c474309830f09c2fe7338f86b20f7f359adc834c3ffbb',
  },
} as const;
