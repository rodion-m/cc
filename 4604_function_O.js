async (A, B, Q) => {
  if (Q.abortController.signal.aborted) {
    throw new uF();
  }
  let Z = iG9(Q.getToolPermissionContext(), A);
  if (Z) {
    return {
      behavior: "deny",
      decisionReason: {
        type: "rule",
        rule: Z
      },
      message: `Permission to use ${A.name} has been denied.`
    };
  }
  let G = nG9(Q.getToolPermissionContext(), A);
  if (G) {
    return {
      behavior: "ask",
      decisionReason: {
        type: "rule",
        rule: G
      },
      message: nF(Q.getToolPermissionContext(), A.name)
    };
  }
  let Y = {
    behavior: "passthrough",
    message: nF(Q.getToolPermissionContext(), A.name)
  };
  try {
    let J = A.inputSchema.parse(B);
    Y = await A.checkPermissions(J, Q);
  } catch (J) {
    w1(J);
  }
  if (Y?.behavior === "deny") {
    return Y;
  }
  if (Q.getToolPermissionContext().mode === "bypassPermissions") {
    return {
      behavior: "allow",
      updatedInput: B,
      decisionReason: {
        type: "mode",
        mode: Q.getToolPermissionContext().mode
      }
    };
  }
  let I = pG9(Q.getToolPermissionContext(), A);
  if (I) {
    return {
      behavior: "allow",
      updatedInput: B,
      decisionReason: {
        type: "rule",
        rule: I
      }
    };
  }
  let W = Y.behavior === "passthrough" ? {
    ...Y,
    behavior: "ask",
    message: nF(Q.getToolPermissionContext(), A.name, Y.decisionReason)
  } : Y;
  if (W.behavior === "ask" && W.suggestions) {
    x1(`Permission suggestions for ${A.name}: ${JSON.stringify(W.suggestions, null, 2)}`);
  }
  return W;
}