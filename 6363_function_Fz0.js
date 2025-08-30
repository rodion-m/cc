(A, B) => {
  let Q = A.command.trim();
  let {
    matchingDenyRules: Z,
    matchingAskRules: G,
    matchingAllowRules: Y
  } = y1B(A, B, "exact");
  if (Z[0] !== undefined) {
    return {
      behavior: "deny",
      message: `Permission to use ${yQ.name} with command ${Q} has been denied.`,
      decisionReason: {
        type: "rule",
        rule: Z[0]
      }
    };
  }
  if (G[0] !== undefined) {
    return {
      behavior: "ask",
      message: nF(B, yQ.name),
      decisionReason: {
        type: "rule",
        rule: G[0]
      }
    };
  }
  if (Y[0] !== undefined) {
    return {
      behavior: "allow",
      updatedInput: A,
      decisionReason: {
        type: "rule",
        rule: Y[0]
      }
    };
  }
  let I = {
    type: "other",
    reason: "This command requires approval"
  };
  return {
    behavior: "passthrough",
    message: nF(B, yQ.name, I),
    decisionReason: I,
    suggestions: Jz0(Q)
  };
}