function rQ1(A) {
  let {
    configObject: B,
    expandVars: Q,
    scope: Z,
    filePath: G
  } = A;
  let Y = PXA.safeParse(B);
  if (!Y.success) {
    return {
      config: null,
      errors: Y.error.issues.map(J => ({
        ...(G && {
          file: G
        }),
        path: J.path.join("."),
        message: "Does not adhere to MCP server configuration schema",
        mcpErrorMetadata: {
          scope: Z,
          severity: "fatal"
        }
      }))
    };
  }
  let I = [];
  let W = {};
  for (let [J, X] of Object.entries(Y.data.mcpServers)) {
    let F = X;
    if (Q) {
      let {
        expanded: V,
        missingVars: K
      } = zY9(X);
      if (K.length > 0) {
        I.push({
          ...(G && {
            file: G
          }),
          path: `mcpServers.${J}`,
          message: `Missing environment variables: ${K.join(", ")}`,
          suggestion: `Set the following environment variables: ${K.join(", ")}`,
          mcpErrorMetadata: {
            scope: Z,
            serverName: J,
            severity: "warning"
          }
        });
      }
      F = V;
    }
    if (JQ() === "windows" && (!F.type || F.type === "stdio") && (F.command === "npx" || F.command.endsWith("\\npx") || F.command.endsWith("/npx"))) {
      I.push({
        ...(G && {
          file: G
        }),
        path: `mcpServers.${J}`,
        message: "Windows requires 'cmd /c' wrapper to execute npx",
        suggestion: "Change command to \"cmd\" with args [\"/c\", \"npx\", ...]. See: https://docs.anthropic.com/en/docs/claude-code/mcp#configure-mcp-servers",
        mcpErrorMetadata: {
          scope: Z,
          serverName: J,
          severity: "warning"
        }
      });
    }
    W[J] = F;
  }
  return {
    config: {
      mcpServers: W
    },
    errors: I
  };
}