renderToolUseMessage(A) {
    if (A.server) {
      return `List MCP resources from server "${A.server}"`;
    } else {
      return "List all MCP resources";
    }
  }