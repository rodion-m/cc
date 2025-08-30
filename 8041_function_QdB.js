function QdB(A) {
  switch (A.type) {
    case "rule":
      return `${o1.bold(r6(A.rule.ruleValue))} rule from ${wO5(A.rule.source)}`;
    case "mode":
      return `${Ih(A.mode)} mode`;
    case "other":
      return A.reason;
    case "permissionPromptTool":
      return `${o1.bold(A.permissionPromptToolName)} permission prompt tool`;
    case "hook":
      if (A.reason) {
        return `${o1.bold(A.hookName)} hook: ${A.reason}`;
      } else {
        return `${o1.bold(A.hookName)} hook`;
      }
  }
}