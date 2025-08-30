function nF(A, B, Q) {
  if (Q) {
    switch (Q.type) {
      case "hook":
        if (Q.reason) {
          return `Hook '${Q.hookName}' blocked this action: ${Q.reason}`;
        } else {
          return `Hook '${Q.hookName}' requires approval for this ${B} command`;
        }
      case "rule":
        {
          let Y = r6(Q.rule.ruleValue);
          let I = pQ1(Q.rule.source);
          return `Permission rule '${Y}' from ${I} requires approval for this ${B} command`;
        }
      case "subcommandResults":
        {
          let Y = [];
          for (let [I, W] of Q.reasons) {
            if (W.behavior === "ask" || W.behavior === "passthrough") {
              Y.push(I);
            }
          }
          if (Y.length > 0) {
            return `This ${B} command contains multiple operations. The following part${Y.length > 1 ? "s" : ""} require${Y.length > 1 ? "" : "s"} approval: ${Y.join(", ")}`;
          }
          return `This ${B} command contains multiple operations that require approval`;
        }
      case "permissionPromptTool":
        return `Tool '${Q.permissionPromptToolName}' requires approval for this ${B} command`;
      case "other":
        return Q.reason;
      case "mode":
        return `Current permission mode (${Ih(Q.mode)}) requires approval for this ${B} command`;
    }
  }
  let Z = `Claude requested permissions to use ${B}, but you haven't granted it yet.`;
  let G = lG9(A, B);
  if (G.length > 0) {
    Z += `

As a reminder, Claude can use these ${B} commands without approval: ${G.join(", ")}`;
  }
  return Z;
}