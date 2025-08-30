async (A, B, Q = So2) => {
  let Z = Fz0(A, B.getToolPermissionContext());
  if (Z.behavior === "deny") {
    return Z;
  }
  let G = await q1B(A, w => Vz0(w, B, Q), B.getToolPermissionContext());
  if (G.behavior !== "passthrough") {
    return G;
  }
  let Y = DV(A.command).filter(w => {
    if (w === `cd ${BA()}`) {
      return false;
    }
    return true;
  });
  if (Y.filter(w => w.startsWith("cd ")).length > 1) {
    let w = {
      type: "other",
      reason: "Multiple directory changes in one command require approval for clarity"
    };
    return {
      behavior: "ask",
      decisionReason: w,
      message: nF(B.getToolPermissionContext(), yQ.name, w)
    };
  }
  let W = Y.map(w => k1B({
    command: w
  }, B.getToolPermissionContext()));
  if (W.find(w => w.behavior === "deny") !== undefined) {
    return {
      behavior: "deny",
      message: `Permission to use ${yQ.name} with command ${A.command} has been denied.`,
      decisionReason: {
        type: "subcommandResults",
        reasons: new Map(W.map((w, L) => [Y[L], w]))
      }
    };
  }
  let X = W.find(w => w.behavior === "ask");
  if (X !== undefined) {
    return X;
  }
  if (Z.behavior === "allow") {
    return Z;
  }
  let F = I9(process.env.CLAUDE_CODE_DISABLE_COMMAND_INJECTION_CHECK) ? false : Y.some(w => wx(w).behavior !== "passthrough");
  if (W.every(w => w.behavior === "allow") && !F) {
    return {
      behavior: "allow",
      updatedInput: A,
      decisionReason: {
        type: "subcommandResults",
        reasons: new Map(W.map((w, L) => [Y[L], w]))
      }
    };
  }
  let V = await Q(A.command, B.abortController.signal, B.options.isNonInteractiveSession);
  if (B.abortController.signal.aborted) {
    throw new uF();
  }
  let K = B.getToolPermissionContext();
  if (Y.length === 1) {
    return j1B({
      command: Y[0]
    }, K, V);
  }
  let H = new Map();
  for (let w of Y) {
    H.set(w, j1B({
      ...A,
      command: w
    }, K, V?.subcommandPrefixes.get(w)));
  }
  if (Y.every(w => {
    return H.get(w)?.behavior === "allow";
  })) {
    return {
      behavior: "allow",
      updatedInput: A,
      decisionReason: {
        type: "subcommandResults",
        reasons: H
      }
    };
  }
  let z = new Map();
  for (let w of H.values()) {
    if (w.behavior === "ask" || w.behavior === "passthrough") {
      let L = "suggestions" in w ? w.suggestions : undefined;
      let N = hi(L);
      for (let T of N) {
        let M = r6(T);
        z.set(M, T);
      }
    }
  }
  let D = {
    type: "subcommandResults",
    reasons: H
  };
  let C = z.size > 0 ? [{
    type: "addRules",
    rules: Array.from(z.values()),
    behavior: "allow",
    destination: "localSettings"
  }] : undefined;
  return {
    behavior: "passthrough",
    message: nF(K, yQ.name, D),
    decisionReason: D,
    suggestions: C
  };
}