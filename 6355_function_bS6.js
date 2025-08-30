function bS6(A, B) {
  let Q = A.trim();
  let [Z] = Q.split(/\s+/);
  if (!Z) {
    return {
      behavior: "passthrough",
      message: "Base command not found"
    };
  }
  if (B.mode === "acceptEdits" && vS6(Z)) {
    return {
      behavior: "allow",
      updatedInput: {
        command: A
      },
      decisionReason: {
        type: "mode",
        mode: "acceptEdits"
      }
    };
  }
  return {
    behavior: "passthrough",
    message: `No mode-specific handling for '${Z}' in ${B.mode} mode`
  };
}