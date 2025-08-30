function zh() {
  switch (JQ()) {
    case "macos":
      return "/Library/Application Support/ClaudeCode";
    case "windows":
      return "C:\\ProgramData\\ClaudeCode";
    default:
      return "/etc/claude-code";
  }
}