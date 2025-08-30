mapToolResultToToolResultBlockParam({
    isAgent: A
  }, B) {
    if (A) {
      return {
        type: "tool_result",
        content: "User has approved the plan. There is nothing else needed from you now. Please respond with \"ok\"",
        tool_use_id: B
      };
    }
    return {
      type: "tool_result",
      content: "User has approved your plan. You can now start coding. Start with updating your todo list if applicable",
      tool_use_id: B
    };
  }