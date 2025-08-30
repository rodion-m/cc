function Go1(A) {
  try {
    let B = JSON.parse(A);
    let Q = ui.strict().safeParse(B);
    if (Q.success) {
      return {
        isValid: true
      };
    }
    return {
      isValid: false,
      error: `Settings validation failed:
${Zo1(Q.error, "settings").map(Y => `- ${Y.path}: ${Y.message}`).join(`
`)}`,
      fullSchema: Qo1()
    };
  } catch (B) {
    return {
      isValid: false,
      error: `Invalid JSON: ${B instanceof Error ? B.message : "Unknown parsing error"}`,
      fullSchema: Qo1()
    };
  }
}