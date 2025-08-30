mapToolResultToToolResultBlockParam({
    result: A
  }, B) {
    return {
      tool_use_id: B,
      type: "tool_result",
      content: A
    };
  }