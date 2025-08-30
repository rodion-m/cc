function Mb1() {
  let A = sG("user");
  let B = sG("project");
  let Q = sG("local");
  let Z = {
    user: A.errors.filter(W => W.mcpErrorMetadata && W.mcpErrorMetadata.severity === "fatal"),
    project: B.errors.filter(W => W.mcpErrorMetadata && W.mcpErrorMetadata.severity === "fatal"),
    local: Q.errors.filter(W => W.mcpErrorMetadata && W.mcpErrorMetadata.severity === "fatal")
  };
  let G = {
    user: A.errors.filter(W => W.mcpErrorMetadata && W.mcpErrorMetadata.severity === "warning"),
    project: B.errors.filter(W => W.mcpErrorMetadata && W.mcpErrorMetadata.severity === "warning"),
    local: Q.errors.filter(W => W.mcpErrorMetadata && W.mcpErrorMetadata.severity === "warning")
  };
  let Y = Z.user.length > 0 || Z.project.length > 0 || Z.local.length > 0;
  let I = G.user.length > 0 || G.project.length > 0 || G.local.length > 0;
  if (!Y && !I) {
    return null;
  }
  return u7.default.createElement(k, {
    flexDirection: "column",
    marginTop: 1,
    marginBottom: 1
  }, u7.default.createElement(O, {
    bold: true
  }, "MCP Config Diagnostics"), u7.default.createElement(k, {
    marginTop: 1
  }, u7.default.createElement(O, {
    color: "secondaryText"
  }, "For help configuring MCP servers, see:", " ", u7.default.createElement(D5, {
    url: "https://docs.anthropic.com/en/docs/claude-code/mcp"
  }, "https://docs.anthropic.com/en/docs/claude-code/mcp"))), u7.default.createElement(AL0, {
    scope: "user",
    parsingErrors: Z.user,
    warnings: G.user
  }), u7.default.createElement(AL0, {
    scope: "project",
    parsingErrors: Z.project,
    warnings: G.project
  }), u7.default.createElement(AL0, {
    scope: "local",
    parsingErrors: Z.local,
    warnings: G.local
  }));
}