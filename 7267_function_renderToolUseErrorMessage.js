renderToolUseErrorMessage(A, {
    verbose: B
  }) {
    if (!B && typeof A === "string" && T4(A, "tool_use_error")) {
      return u3.createElement(jA, null, u3.createElement(O, {
        color: "error"
      }, "Error editing notebook"));
    }
    return u3.createElement(z5, {
      result: A,
      verbose: B
    });
  }