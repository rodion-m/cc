function fN2() {
  kL.init({
    dsn: vN2,
    environment: "external",
    release: {
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://docs.anthropic.com/s/claude-code",
      VERSION: "1.0.98"
    }.VERSION,
    defaultIntegrations: false,
    tracesSampleRate: 1,
    tracePropagationTargets: ["localhost"]
  });
}