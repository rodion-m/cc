function KN5(A) {
  switch (A) {
    case "allow":
      return "Claude Code won't ask before using allowed tools.";
    case "deny":
      return "Claude Code will always reject requests to use denied tools.";
    case "ask":
      return "Claude Code will always ask for confirmation before using these tools.";
    case "workspace":
      return "Claude Code can read files in the workspace, and make edits when auto-accept edits is on.";
  }
}