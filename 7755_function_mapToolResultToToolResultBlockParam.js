mapToolResultToToolResultBlockParam(A, B) {
    return {
      type: "tool_result",
      tool_use_id: B,
      content: `Launching slash command: /${A.commandName}`
    };
  }