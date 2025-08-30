function* mP5(A) {
  switch (A.type) {
    case "assistant":
      for (let B of zF([A])) {
        yield {
          type: "assistant",
          message: B.message,
          parent_tool_use_id: null,
          session_id: i2(),
          uuid: A.uuid
        };
      }
      return;
    case "progress":
      if (A.data.type !== "agent_progress") {
        return;
      }
      for (let B of zF([A.data.message])) {
        switch (B.type) {
          case "assistant":
            yield {
              type: "assistant",
              message: B.message,
              parent_tool_use_id: A.parentToolUseID,
              session_id: i2(),
              uuid: A.uuid
            };
            break;
          case "user":
            yield {
              type: "user",
              message: B.message,
              parent_tool_use_id: A.parentToolUseID,
              session_id: i2(),
              uuid: A.uuid
            };
            break;
        }
      }
      break;
    case "user":
      for (let B of zF([A])) {
        yield {
          type: "user",
          message: B.message,
          parent_tool_use_id: null,
          session_id: i2(),
          uuid: A.uuid
        };
      }
      return;
    default:
  }
}