function BG1(A) {
  switch (A.type) {
    case "attachment":
      return null;
    case "assistant":
      if (A.message.content[0]?.type !== "tool_use") {
        return null;
      }
      return A.message.content[0].id;
    case "user":
      if (A.message.content[0]?.type !== "tool_result") {
        return null;
      }
      return A.message.content[0].tool_use_id;
    case "progress":
      return A.toolUseID;
    case "system":
      return A.toolUseID ?? null;
  }
}