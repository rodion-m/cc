function MC0(A) {
  return A.filter(B => {
    if ("type" in B) {
      switch (B.type) {
        case "code_execution_tool_result":
        case "mcp_tool_use":
        case "mcp_tool_result":
        case "container_upload":
          return false;
        case "server_tool_use":
          return B.name === "web_search";
        default:
          return true;
      }
    }
    return true;
  });
}