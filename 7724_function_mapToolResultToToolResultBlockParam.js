mapToolResultToToolResultBlockParam(A, B) {
    if (A.exitPlanModeInput) {
      return {
        tool_use_id: B,
        type: "tool_result",
        content: [{
          type: "text",
          text: `${"The agent created a new plan that was approved by the user. Please go ahead and start implementing this plan and use the todo tool if applicable. We are no longer in plan mode and you do not need to use the " + AD.name} tool.

User-approved plan:${A.exitPlanModeInput.plan}`
        }]
      };
    }
    return {
      tool_use_id: B,
      type: "tool_result",
      content: A.content
    };
  }