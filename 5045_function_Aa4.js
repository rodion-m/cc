function Aa4(A, B) {
  if (A !== "allowedTools" && A !== "ignorePatterns") {
    return;
  }
  console.warn(`Warning: "claude config add ${A}" has been migrated to settings.json and will be removed in a future version.

Instead, add rules to .claude/settings.json:
${JSON.stringify(en4(A, B), null, 2)}
See https://docs.anthropic.com/en/docs/claude-code/settings for more information on settings.json.
`);
}