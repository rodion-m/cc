function wx(A) {
  let B = A.split(" ")[0] || "";
  let {
    withDoubleQuotes: Q,
    fullyUnquoted: Z
  } = tN6(A, B === "jq");
  let G = {
    originalCommand: A,
    baseCommand: B,
    unquotedContent: Q,
    fullyUnquotedContent: eN6(Z)
  };
  let Y = [AL6, BL6, ZL6, YL6, GL6];
  for (let W of Y) {
    let J = W(G);
    if (J.behavior === "allow") {
      return {
        behavior: "passthrough",
        message: J.decisionReason?.type === "other" ? J.decisionReason.reason : "Command allowed"
      };
    }
    if (J.behavior !== "passthrough") {
      return J;
    }
  }
  let I = [IL6, KL6, WL6, JL6, FL6, XL6, VL6];
  for (let W of I) {
    let J = W(G);
    if (J.behavior === "ask") {
      return J;
    }
  }
  return {
    behavior: "passthrough",
    message: "Command passed all security checks"
  };
}