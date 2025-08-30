(A, B) => {
  let Q = A.command.trim();
  let Z = Fz0(A, B);
  if (Z.behavior === "deny" || Z.behavior === "ask") {
    return Z;
  }
  let {
    matchingDenyRules: G,
    matchingAskRules: Y,
    matchingAllowRules: I
  } = y1B(A, B, "prefix");
  if (G[0] !== undefined) {
    return {
      behavior: "deny",
      message: `Permission to use ${yQ.name} with command ${Q} has been denied.`,
      decisionReason: {
        type: "rule",
        rule: G[0]
      }
    };
  }
  if (Y[0] !== undefined) {
    return {
      behavior: "ask",
      message: nF(B, yQ.name),
      decisionReason: {
        type: "rule",
        rule: Y[0]
      }
    };
  }
  if (Z.behavior === "allow") {
    return Z;
  }
  if (I[0] !== undefined) {
    return {
      behavior: "allow",
      updatedInput: A,
      decisionReason: {
        type: "rule",
        rule: I[0]
      }
    };
  }
  let W = P1B(A, BA(), B);
  if (W.behavior !== "passthrough") {
    return W;
  }
  let J = S1B(A, B);
  if (J.behavior !== "passthrough") {
    return J;
  }
  if (yQ.isReadOnly(A)) {
    return {
      behavior: "allow",
      updatedInput: A,
      decisionReason: {
        type: "other",
        reason: "Read-only command is allowed"
      }
    };
  }
  let X = {
    type: "other",
    reason: "This command requires approval"
  };
  return {
    behavior: "passthrough",
    message: nF(B, yQ.name, X),
    decisionReason: X,
    suggestions: Jz0(Q)
  };
}