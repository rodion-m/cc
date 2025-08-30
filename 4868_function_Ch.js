function Ch(A, B, Q) {
  if (typeof A.getPath !== "function") {
    return {
      behavior: "ask",
      message: `Claude requested permissions to use ${A.name}, but you haven't granted it yet.`
    };
  }
  let Z = A.getPath(B);
  let G = _y(Z, Q, "edit", "deny");
  if (G) {
    return {
      behavior: "deny",
      message: `Permission to edit ${Z} has been denied.`,
      decisionReason: {
        type: "rule",
        rule: G
      }
    };
  }
  let Y = _y(Z, Q, "edit", "ask");
  if (Y) {
    return {
      behavior: "ask",
      message: `Claude requested permissions to write to ${Z}, but you haven't granted it yet.`,
      decisionReason: {
        type: "rule",
        rule: Y
      }
    };
  }
  if (xI9(Z)) {
    return {
      behavior: "ask",
      message: `Claude requested permissions to write to ${Z}, but you haven't granted it yet.`,
      decisionReason: {
        type: "other",
        reason: "Ask for permission to edit Claude Code settings files or slash commands"
      }
    };
  }
  let W = P7(Z).split(RVA);
  let J = W[W.length - 1];
  if (W.includes(".git") || J === ".gitconfig") {
    return {
      behavior: "ask",
      message: `Claude requested permissions to edit ${J === ".gitconfig" ? ".gitconfig file" : "file in .git directory"}, but you haven't granted it yet.`,
      decisionReason: {
        type: "other",
        reason: "Ask for permission to edit files in .git directories or .gitconfig files to prevent git-based data exfiltration and code execution."
      }
    };
  }
  if (Q.mode === "acceptEdits" && j$(Z, Q)) {
    return {
      behavior: "allow",
      updatedInput: B,
      decisionReason: {
        type: "mode",
        mode: "acceptEdits"
      }
    };
  }
  let F = _y(Z, Q, "edit", "allow");
  if (F) {
    return {
      behavior: "allow",
      updatedInput: B,
      decisionReason: {
        type: "rule",
        rule: F
      }
    };
  }
  return {
    behavior: "ask",
    message: `Claude requested permissions to write to ${Z}, but you haven't granted it yet.`,
    suggestions: sz1(Z, "write", Q)
  };
}