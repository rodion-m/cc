function j1B(A, B, Q) {
  let Z = Fz0(A, B);
  if (Z.behavior !== "passthrough") {
    return Z;
  }
  let G = k1B(A, B);
  if (G.behavior === "deny" || G.behavior === "ask") {
    return G;
  }
  if (!I9(process.env.CLAUDE_CODE_DISABLE_COMMAND_INJECTION_CHECK)) {
    let I = wx(A.command);
    if (Q?.commandInjectionDetected || I.behavior !== "passthrough") {
      let W = {
        type: "other",
        reason: I.behavior === "ask" && I.message ? I.message : "This command contains patterns that could pose security risks and requires approval"
      };
      return {
        behavior: "ask",
        message: nF(B, yQ.name, W),
        decisionReason: W
      };
    }
  }
  if (G.behavior === "allow") {
    return G;
  }
  let Y = Q && !Q.commandInjectionDetected && Q.commandPrefix ? fS6(Q.commandPrefix) : Jz0(A.command);
  return {
    ...G,
    suggestions: Y
  };
}