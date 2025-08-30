function QvB(A, B = false) {
  let [Q, Z] = k9();
  let G = ES.useMemo(() => {
    return {
      ...(B ? {} : qN()),
      ...A
    };
  }, [B, A]);
  ES.useEffect(() => {
    Z(J => ({
      ...J,
      mcp: {
        ...J.mcp,
        clients: Object.entries(G).map(([X, F]) => ({
          name: X,
          type: "pending",
          config: F
        })),
        tools: [],
        commands: [],
        resources: {}
      }
    }));
  }, [G, Z]);
  let Y = ES.useCallback((J, X = [], F = [], V) => {
    Z(K => {
      let H = kXA(J.name);
      return {
        ...K,
        mcp: {
          ...K.mcp,
          clients: K.mcp.clients.map(z => z.name === J.name ? J : z),
          tools: [...ZX1(K.mcp.tools, z => z.name?.startsWith(H)), ...X],
          commands: [...ZX1(K.mcp.commands, z => z.name?.startsWith(H)), ...F],
          resources: {
            ...K.mcp.resources,
            ...(V && V.length > 0 ? {
              [J.name]: V
            } : lu1(K.mcp.resources, J.name))
          }
        }
      };
    });
  }, [Z]);
  let I = ES.useCallback(({
    client: J,
    tools: X,
    commands: F,
    resources: V
  }) => {
    Y(J, X, F, V);
    switch (J.type) {
      case "connected":
        {
          J.client.onclose = () => {
            cZ1(J.name, J.config).catch(() => {
              x1(`Failed to invalidate the server cache: ${J.name}`);
            });
            if (J.config.type === "sse" || J.config.type === "sse-ide") {
              $2(J.name, "SSE transport closed, attempting to reconnectMcpServer");
              Y({
                ...J,
                type: "pending"
              });
              BC0(J.name, J.config).then(I).catch(K => {
                RG(J.name, `Reconnection failed: ${K}`);
                Y({
                  ...J,
                  type: "failed"
                });
              });
            } else {
              Y({
                ...J,
                type: "failed"
              });
            }
          };
          J.client.onerror = K => {
            RG(J.name, `Transport error: ${K}`);
          };
          break;
        }
      case "needs-auth":
      case "failed":
      case "pending":
        break;
    }
  }, [Y]);
  ES.useEffect(() => {
    QC0(I, G).catch(J => {
      RG("useManageMcpConnections", `Failed to get MCP resources: ${J instanceof Error ? J.message : String(J)}`);
    });
  }, [G, I]);
  return {
    reconnectMcpServer: ES.useCallback(async J => {
      let X = Q.mcp.clients.find(V => V.name === J);
      if (!X) {
        throw new Error(`MCP server ${J} not found`);
      }
      let F = await BC0(J, X.config);
      I(F);
      return F;
    }, [Q.mcp.clients, I])
  };
}