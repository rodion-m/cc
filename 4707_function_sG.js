function sG(A) {
  switch (A) {
    case "project":
      {
        let B = yFA(BA(), ".mcp.json");
        if (!M1().existsSync(B)) {
          return {
            servers: {},
            errors: []
          };
        }
        let {
          config: Z,
          errors: G
        } = Wo1({
          filePath: B,
          expandVars: true,
          scope: "project"
        });
        return {
          servers: Yo1(Z?.mcpServers, A),
          errors: G
        };
      }
    case "user":
      {
        let B = V0().mcpServers;
        if (!B) {
          return {
            servers: {},
            errors: []
          };
        }
        let {
          config: Q,
          errors: Z
        } = rQ1({
          configObject: {
            mcpServers: B
          },
          expandVars: true,
          scope: "user"
        });
        return {
          servers: Yo1(Q?.mcpServers, A),
          errors: Z
        };
      }
    case "local":
      {
        let B = D9().mcpServers;
        if (!B) {
          return {
            servers: {},
            errors: []
          };
        }
        let {
          config: Q,
          errors: Z
        } = rQ1({
          configObject: {
            mcpServers: B
          },
          expandVars: true,
          scope: "local"
        });
        return {
          servers: Yo1(Q?.mcpServers, A),
          errors: Z
        };
      }
  }
}