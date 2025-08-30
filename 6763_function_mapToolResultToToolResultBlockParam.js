mapToolResultToToolResultBlockParam(A, B) {
    return {
      tool_use_id: B,
      type: "tool_result",
      content: JSON.stringify(A)
    };
  }