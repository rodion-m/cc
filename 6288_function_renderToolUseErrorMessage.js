renderToolUseErrorMessage(A, {
    verbose: B
  }) {
    if (!B && typeof A === "string" && T4(A, "tool_use_error")) {
      return H6.createElement(jA, null, H6.createElement(O, {
        color: "error"
      }, "Error reading file"));
    }
    return H6.createElement(z5, {
      result: A,
      verbose: B
    });
  }