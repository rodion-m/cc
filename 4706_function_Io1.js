function Io1(A, B) {
  switch (B) {
    case "project":
      {
        let {
          servers: Q
        } = sG("project");
        if (!Q[A]) {
          throw new Error(`No MCP server found with name: ${A} in .mcp.json`);
        }
        let Z = {};
        for (let [Y, I] of Object.entries(Q)) {
          if (Y !== A) {
            let {
              scope: W,
              ...J
            } = I;
            Z[Y] = J;
          }
        }
        let G = {
          mcpServers: Z
        };
        try {
          kFA(G);
        } catch (Y) {
          throw new Error(`Failed to remove from .mcp.json: ${Y}`);
        }
        break;
      }
    case "user":
      {
        let Q = V0();
        if (!Q.mcpServers?.[A]) {
          throw new Error(`No user-scoped MCP server found with name: ${A}`);
        }
        delete Q.mcpServers[A];
        PA(Q);
        break;
      }
    case "local":
      {
        let Q = D9();
        if (!Q.mcpServers?.[A]) {
          throw new Error(`No project-local MCP server found with name: ${A}`);
        }
        delete Q.mcpServers[A];
        u8(Q);
        break;
      }
    default:
      throw new Error(`Cannot remove MCP server from scope: ${B}`);
  }
}