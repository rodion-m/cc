async checkPermissions() {
    return {
      behavior: "passthrough",
      message: "MCPTool requires permission."
    };
  }