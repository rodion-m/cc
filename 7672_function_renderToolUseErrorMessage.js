renderToolUseErrorMessage(A, {
    verbose: B
  }) {
    if (!B && typeof A === "string" && T4(A, "tool_use_error")) {
      return dI1.default.createElement(jA, null, dI1.default.createElement(O, {
        color: "error"
      }, "Error searching files"));
    }
    return dI1.default.createElement(z5, {
      result: A,
      verbose: B
    });
  }