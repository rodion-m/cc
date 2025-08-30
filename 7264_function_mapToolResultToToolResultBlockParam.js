mapToolResultToToolResultBlockParam({
    cell_id: A,
    edit_mode: B,
    new_source: Q,
    error: Z
  }, G) {
    if (Z) {
      return {
        tool_use_id: G,
        type: "tool_result",
        content: Z,
        is_error: true
      };
    }
    switch (B) {
      case "replace":
        return {
          tool_use_id: G,
          type: "tool_result",
          content: `Updated cell ${A} with ${Q}`
        };
      case "insert":
        return {
          tool_use_id: G,
          type: "tool_result",
          content: `Inserted cell ${A} with ${Q}`
        };
      case "delete":
        return {
          tool_use_id: G,
          type: "tool_result",
          content: `Deleted cell ${A}`
        };
      default:
        return {
          tool_use_id: G,
          type: "tool_result",
          content: "Unknown edit mode"
        };
    }
  }