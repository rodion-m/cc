renderToolUseErrorMessage(A, {
    verbose: B
  }) {
    if (!B && typeof A === "string" && T4(A, "tool_use_error")) {
      return LV.createElement(jA, null, LV.createElement(O, {
        color: "error"
      }, "Error editing file"));
    }
    return LV.createElement(z5, {
      result: A,
      verbose: B
    });
  }