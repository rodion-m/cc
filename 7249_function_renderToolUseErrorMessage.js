renderToolUseErrorMessage(A, {
    verbose: B
  }) {
    if (!B && typeof A === "string" && T4(A, "tool_use_error")) {
      return E9.createElement(jA, null, E9.createElement(O, {
        color: "error"
      }, "Error writing file"));
    }
    return E9.createElement(z5, {
      result: A,
      verbose: B
    });
  }