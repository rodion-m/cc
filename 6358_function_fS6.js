function fS6(A) {
  return [{
    type: "addRules",
    rules: [{
      toolName: yQ.name,
      ruleContent: `${A}:*`
    }],
    behavior: "allow",
    destination: "localSettings"
  }];
}