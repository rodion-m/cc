renderToolUseErrorMessage(A, {
    verbose: B
  }) {
    if (!B && typeof A === "string" && T4(A, "tool_use_error")) {
      return fG.default.createElement(jA, null, fG.default.createElement(O, {
        color: "error"
      }, "Error searching files"));
    }
    return fG.default.createElement(z5, {
      result: A,
      verbose: B
    });
  }