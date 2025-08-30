function YpB(A) {
  return A.flatMap(B => {
    switch (B.type) {
      case "assistant":
        return [{
          type: "assistant",
          message: B.message,
          session_id: i2(),
          parent_tool_use_id: null,
          uuid: B.uuid
        }];
      case "user":
        return [{
          type: "user",
          message: B.message,
          session_id: i2(),
          parent_tool_use_id: null,
          uuid: B.uuid
        }];
      default:
        return [];
    }
  });
}