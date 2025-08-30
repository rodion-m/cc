async checkPermissions(A, B) {
    let Q = B.getToolPermissionContext();
    if (VM(Q.networkSandboxConfig)) {
      return {
        behavior: "deny",
        message: `${tI1.name} is disabled when network restrictions are in place. Use WebFetch with specific allowed hosts instead.`,
        decisionReason: {
          type: "other",
          reason: "WebSearch is disabled due to network restrictions"
        }
      };
    }
    return {
      behavior: "passthrough",
      message: "WebSearchTool requires permission."
    };
  }