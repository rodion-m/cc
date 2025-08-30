async function NS6(A, B, Q, Z, G) {
  let Y = B.join(" ").trim();
  let I = await Z({
    ...A,
    command: Y
  });
  let W = FH0(Q).every(z => {
    return yQ.isReadOnly({
      ...A,
      command: z.trim()
    });
  });
  let J = Q.join(" ").trim();
  let X = {
    type: "other",
    reason: W ? "Pipe right-hand command is read-only" : "The piped command sequence requires approval"
  };
  let F = W ? {
    behavior: "allow",
    updatedInput: A,
    decisionReason: X
  } : {
    behavior: "ask",
    message: nF(G, yQ.name, X),
    decisionReason: X
  };
  let V = new Map([[Y, I], [J, F]]);
  if (I.behavior === "deny") {
    return {
      behavior: "deny",
      message: I.message,
      decisionReason: {
        type: "subcommandResults",
        reasons: V
      }
    };
  }
  if (I.behavior === "allow" && F.behavior === "allow") {
    return {
      behavior: "allow",
      updatedInput: A,
      decisionReason: {
        type: "subcommandResults",
        reasons: V
      }
    };
  }
  let K = F.behavior === "allow" ? I.behavior !== "allow" && "suggestions" in I ? I.suggestions : undefined : undefined;
  let H = {
    type: "subcommandResults",
    reasons: V
  };
  return {
    behavior: "ask",
    message: nF(G, yQ.name, H),
    decisionReason: H,
    suggestions: K
  };
}