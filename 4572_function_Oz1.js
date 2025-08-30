function Oz1(A) {
  try {
    if (M1().statSync(A).isDirectory()) {
      return {
        type: "addRules",
        rules: [{
          toolName: "Read",
          ruleContent: `${A}/**`
        }],
        behavior: "allow",
        destination: "localSettings"
      };
    }
  } catch {}
  return;
}