function YL6(A) {
  let {
    originalCommand: B
  } = A;
  if (GH0.test(B)) {
    return {
      behavior: "passthrough",
      message: "Heredoc in substitution"
    };
  }
  let Q = /<<-?\s*'[^']+'/;
  let Z = /<<-?\s*\\\w+/;
  if (Q.test(B) || Z.test(B)) {
    return {
      behavior: "allow",
      updatedInput: {
        command: B
      },
      decisionReason: {
        type: "other",
        reason: "Heredoc with quoted/escaped delimiter is safe"
      }
    };
  }
  return {
    behavior: "passthrough",
    message: "No heredoc patterns"
  };
}