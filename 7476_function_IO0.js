function IO0({
  onComplete: A
}) {
  let [B] = k9();
  let Q = B.mcp.clients;
  let [Z, G] = wE.default.useState({
    type: "list"
  });
  let [Y, I] = wE.default.useState([]);
  let W = wE.default.useMemo(() => Q.filter(J => J.name !== "ide").sort((J, X) => J.name.localeCompare(X.name)), [Q]);
  wE.default.useEffect(() => {
    async function J() {
      let X = await Promise.all(W.map(async F => {
        let V = F.config.scope;
        let K = F.config.type === "sse";
        let H = F.config.type === "http";
        let z = undefined;
        if (K || H) {
          let w = await new Im(F.name, F.config).tokens();
          z = Boolean(w);
        }
        let D = {
          name: F.name,
          client: F,
          scope: V
        };
        if (K) {
          return {
            ...D,
            transport: "sse",
            isAuthenticated: z,
            config: F.config
          };
        } else if (H) {
          return {
            ...D,
            transport: "http",
            isAuthenticated: z,
            config: F.config
          };
        } else {
          return {
            ...D,
            transport: "stdio",
            config: F.config
          };
        }
      }));
      I(X);
    }
    J();
  }, [W]);
  wE.useEffect(() => {
    if (Y.length === 0 && W.length > 0) {
      return;
    }
    if (Y.length === 0) {
      A("No MCP servers configured. Please run /doctor if this is unexpected. Otherwise, run `claude mcp` or visit https://docs.anthropic.com/en/docs/claude-code/mcp to learn more.");
    }
  }, [Y.length, W.length, A]);
  switch (Z.type) {
    case "list":
      return wE.default.createElement(BO0, {
        servers: Y,
        onSelectServer: J => G({
          type: "server-menu",
          server: J
        }),
        onComplete: A
      });
    case "server-menu":
      {
        let J = cQ1(B.mcp.tools, Z.server.name);
        if (Z.server.transport === "stdio") {
          return wE.default.createElement(QO0, {
            server: Z.server,
            serverToolsCount: J.length,
            onViewTools: () => G({
              type: "server-tools",
              server: Z.server
            }),
            onCancel: () => G({
              type: "list"
            }),
            onComplete: A
          });
        } else {
          return wE.default.createElement(ZO0, {
            server: Z.server,
            serverToolsCount: J.length,
            onViewTools: () => G({
              type: "server-tools",
              server: Z.server
            }),
            onCancel: () => G({
              type: "list"
            }),
            onComplete: A
          });
        }
      }
    case "server-tools":
      return wE.default.createElement(GO0, {
        server: Z.server,
        onSelectTool: (J, X) => G({
          type: "server-tool-detail",
          server: Z.server,
          toolIndex: X
        }),
        onBack: () => G({
          type: "server-menu",
          server: Z.server
        })
      });
    case "server-tool-detail":
      {
        let X = cQ1(B.mcp.tools, Z.server.name)[Z.toolIndex];
        if (!X) {
          G({
            type: "server-tools",
            server: Z.server
          });
          return null;
        }
        return wE.default.createElement(YO0, {
          tool: X,
          server: Z.server,
          onBack: () => G({
            type: "server-tools",
            server: Z.server
          })
        });
      }
  }
}