function eb6(A) {
  let B = A.trim();
  if (!B.startsWith("{")) {
    x1("Hook output does not start with {, treating as plain text");
    return {
      plainText: A
    };
  }
  try {
    let Q = JSON.parse(B);
    let Z = O_1.safeParse(Q);
    if (Z.success) {
      x1("Successfully parsed and validated hook JSON output");
      return {
        json: Z.data
      };
    } else {
      let Y = `Hook JSON output validation failed:
${Z.error.errors.map(I => `  - ${I.path.join(".")}: ${I.message}`).join(`
`)}

Expected schema:
${JSON.stringify({
        continue: "boolean (optional)",
        suppressOutput: "boolean (optional)",
        stopReason: "string (optional)",
        decision: "\"approve\" | \"block\" (optional)",
        reason: "string (optional)",
        systemMessage: "string (optional)",
        permissionDecision: "\"allow\" | \"deny\" | \"ask\" (optional)",
        hookSpecificOutput: {
          "for PreToolUse": {
            hookEventName: "\"PreToolUse\"",
            permissionDecision: "\"allow\" | \"deny\" | \"ask\" (optional)",
            permissionDecisionReason: "string (optional)"
          },
          "for UserPromptSubmit": {
            hookEventName: "\"UserPromptSubmit\"",
            additionalContext: "string (required)"
          }
        }
      }, null, 2)}`;
      x1(Y);
      return {
        plainText: A,
        validationError: Y
      };
    }
  } catch (Q) {
    x1(`Failed to parse hook output as JSON: ${Q}`);
    return {
      plainText: A
    };
  }
}