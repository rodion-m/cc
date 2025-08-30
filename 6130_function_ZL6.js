function ZL6(A) {
  let {
    originalCommand: B
  } = A;
  if (!GH0.test(B)) {
    return {
      behavior: "passthrough",
      message: "No heredoc in substitution"
    };
  }
  if (QL6(B)) {
    return {
      behavior: "allow",
      updatedInput: {
        command: B
      },
      decisionReason: {
        type: "other",
        reason: "Safe command substitution: cat with quoted/escaped heredoc delimiter"
      }
    };
  }
  return {
    behavior: "passthrough",
    message: "Command substitution needs validation"
  };
}