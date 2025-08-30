mapToolResultToToolResultBlockParam(A, B) {
    return {
      tool_use_id: B,
      type: "tool_result",
      content: "Todos have been modified successfully. Ensure that you continue to use the todo list to track your progress. Please proceed with the current tasks if applicable"
    };
  }