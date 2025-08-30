function Kh(A, B, Q) {
  if (A.match(/[^a-zA-Z0-9_-]/)) {
    throw new Error(`Invalid name ${A}. Names can only contain letters, numbers, hyphens, and underscores.`);
  }
  let Z = mr1.safeParse(B);
  if (!Z.success) {
    let Y = Z.error.errors.map(I => `${I.path.join(".")}: ${I.message}`).join(", ");
    throw new Error(`Invalid configuration: ${Y}`);
  }
  switch (Q) {
    case "project":
      {
        let {
          servers: Y
        } = sG("project");
        if (Y[A]) {
          throw new Error(`MCP server ${A} already exists in .mcp.json`);
        }
        break;
      }
    case "user":
      {
        if (V0().mcpServers?.[A]) {
          throw new Error(`MCP server ${A} already exists in user config`);
        }
        break;
      }
    case "local":
      {
        if (D9().mcpServers?.[A]) {
          throw new Error(`MCP server ${A} already exists in local config`);
        }
        break;
      }
    case "dynamic":
      throw new Error("Cannot add MCP server to scope: dynamic");
  }
  let G = Z.data;
  switch (Q) {
    case "project":
      {
        let {
          servers: Y
        } = sG("project");
        let I = {};
        for (let [J, X] of Object.entries(Y)) {
          let {
            scope: F,
            ...V
          } = X;
          I[J] = V;
        }
        I[A] = G;
        let W = {
          mcpServers: I
        };
        try {
          kFA(W);
        } catch (J) {
          throw new Error(`Failed to write to mcp.json: ${J}`);
        }
        break;
      }
    case "user":
      {
        let Y = V0();
        if (!Y.mcpServers) {
          Y.mcpServers = {};
        }
        Y.mcpServers[A] = G;
        PA(Y);
        break;
      }
    case "local":
      {
        let Y = D9();
        if (!Y.mcpServers) {
          Y.mcpServers = {};
        }
        Y.mcpServers[A] = G;
        u8(Y);
        break;
      }
    default:
      throw new Error(`Cannot add MCP server to scope: ${Q}`);
  }
}