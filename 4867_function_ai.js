function ai(A, B, Q) {
  if (typeof A.getPath !== "function") {
    return {
      behavior: "ask",
      message: `Claude requested permissions to use ${A.name}, but you haven't granted it yet.`
    };
  }
  let Z = A.getPath(B);
  let G = Ch(A, B, Q);
  if (G.behavior === "allow") {
    return G;
  }
  let Y = _y(Z, Q, "read", "deny");
  if (Y) {
    return {
      behavior: "deny",
      message: `Permission to read ${Z} has been denied.`,
      decisionReason: {
        type: "rule",
        rule: Y
      }
    };
  }
  let I = _y(Z, Q, "read", "ask");
  if (I) {
    return {
      behavior: "ask",
      message: `Claude requested permissions to read from ${Z}, but you haven't granted it yet.`,
      decisionReason: {
        type: "rule",
        rule: I
      }
    };
  }
  if (j$(Z, Q)) {
    return {
      behavior: "allow",
      updatedInput: B,
      decisionReason: {
        type: "mode",
        mode: "default"
      }
    };
  }
  let W = P7(Z);
  let J = OVA(S$(KQ()), "bash-outputs", i2());
  if (W.startsWith(J)) {
    return {
      behavior: "allow",
      updatedInput: B,
      decisionReason: {
        type: "other",
        reason: "Bash output files from current session are allowed for reading"
      }
    };
  }
  let X = OVA(iB(), "session-memory");
  if (W.startsWith(X)) {
    return {
      behavior: "allow",
      updatedInput: B,
      decisionReason: {
        type: "other",
        reason: "Session memory files are allowed for reading"
      }
    };
  }
  let F = _y(Z, Q, "read", "allow");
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
    message: `Claude requested permissions to read from ${Z}, but you haven't granted it yet.`,
    suggestions: sz1(Z, "read", Q)
  };
}