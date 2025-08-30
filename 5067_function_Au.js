function Au(A) {
  let B = KQ();
  if (A === "ExperimentalUltraClaudeMd") {
    return Au("User");
  }
  switch (A) {
    case "User":
      return D81(iB(), "CLAUDE.md");
    case "Local":
      return D81(B, "CLAUDE.local.md");
    case "Project":
      return D81(B, "CLAUDE.md");
    case "Managed":
      return D81(zh(), "CLAUDE.md");
    case "ExperimentalUltraClaudeMd":
      return D81(iB(), "ULTRACLAUDE.md");
  }
}