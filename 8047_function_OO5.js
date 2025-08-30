function OO5(A, B) {
  if (!A) {
    return null;
  }
  switch (A.type) {
    case "rule":
      return {
        reasonString: `Permission rule ${o1.bold(r6(A.rule.ruleValue))} requires confirmation for this ${B}.`,
        configString: "/permissions to update rules"
      };
    case "hook":
      {
        let Q = A.reason ? `:
${A.reason}` : ".";
        return {
          reasonString: `Hook ${o1.bold(A.hookName)} requires confirmation for this ${B}${Q}`,
          configString: "/hooks to update"
        };
      }
    default:
      return null;
  }
}