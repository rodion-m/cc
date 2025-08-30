function ZO0({
  server: A,
  serverToolsCount: B,
  onViewTools: Q,
  onCancel: Z,
  onComplete: G
}) {
  let [Y] = pB();
  let I = I2();
  let [W, J] = XQ.default.useState(false);
  let [X, F] = XQ.default.useState(null);
  let [V, K] = k9();
  let [H, z] = XQ.default.useState(null);
  let [D, C] = XQ.useState(false);
  let [w, L] = XQ.useState(null);
  s0((j, l) => {
    if (l.escape && W) {
      if (w) {
        w.abort();
      }
      J(false);
      z(null);
      L(null);
    }
  });
  let N = String(A.name).charAt(0).toUpperCase() + String(A.name).slice(1);
  let T = Rz1(V.mcp.commands, A.name).length;
  let M = S01();
  let P = XQ.default.useCallback(async () => {
    J(true);
    F(null);
    let j = new AbortController();
    L(j);
    try {
      if (A.isAuthenticated && A.config) {
        await tD0(A.name, A.config);
      }
      if (A.config) {
        await YQB(A.name, A.config, z, j.signal);
        J1("tengu_mcp_auth_config_authenticate", {
          wasAuthenticated: A.isAuthenticated
        });
        let l = await M(A.name);
        if (l.client.type === "connected") {
          let u = A.isAuthenticated ? `Authentication successful. Reconnected to ${A.name}.` : `Authentication successful. Connected to ${A.name}.`;
          G?.(u);
        } else if (l.client.type === "needs-auth") {
          G?.("Authentication successful, but server still requires authentication. You may need to manually restart Claude Code.");
        } else {
          $2(A.name, "Reconnection failed after authentication");
          G?.("Authentication successful, but server reconnection failed. You may need to manually restart Claude Code for the changes to take effect.");
        }
      }
    } catch (l) {
      if (l instanceof Error && !(l instanceof nk1)) {
        F(l.message);
      }
    } finally {
      J(false);
      L(null);
    }
  }, [A.isAuthenticated, A.config, A.name, G, M, z]);
  let _ = async () => {
    if (A.config) {
      await tD0(A.name, A.config);
      J1("tengu_mcp_auth_config_clear", {});
      await cZ1(A.name, {
        ...A.config,
        scope: A.scope
      });
      K(j => {
        let l = j.mcp.clients.map(S => S.name === A.name ? {
          ...S,
          type: "failed"
        } : S);
        let u = SXA(j.mcp.tools, A.name);
        let o = jXA(j.mcp.commands, A.name);
        let m = yXA(j.mcp.resources, A.name);
        return {
          ...j,
          mcp: {
            clients: l,
            tools: u,
            commands: o,
            resources: m
          }
        };
      });
      G?.(`Authentication cleared for ${A.name}.`);
    }
  };
  if (W) {
    return XQ.default.createElement(k, {
      flexDirection: "column",
      gap: 1,
      padding: 1
    }, XQ.default.createElement(O, {
      color: "claude"
    }, "Authenticating with ", A.name, "…"), XQ.default.createElement(k, null, XQ.default.createElement(c6, null), XQ.default.createElement(O, null, " A browser window will open for authentication")), H && XQ.default.createElement(k, {
      flexDirection: "column"
    }, XQ.default.createElement(O, {
      dimColor: true
    }, "If your browser doesn't open automatically, copy this URL manually:"), XQ.default.createElement(D5, {
      url: H
    })), XQ.default.createElement(k, {
      marginLeft: 3
    }, XQ.default.createElement(O, {
      dimColor: true
    }, "Return here after authenticating in your browser. Press Esc to go back.")));
  }
  if (D) {
    return XQ.default.createElement(k, {
      flexDirection: "column",
      gap: 1,
      padding: 1
    }, XQ.default.createElement(O, {
      color: "text"
    }, "Reconnecting to ", XQ.default.createElement(O, {
      bold: true
    }, A.name), "…"), XQ.default.createElement(k, null, XQ.default.createElement(c6, null), XQ.default.createElement(O, null, " Establishing connection to MCP server")), XQ.default.createElement(O, {
      dimColor: true
    }, "This may take a few moments."));
  }
  let b = [];
  if (A.client.type === "connected" && B > 0) {
    b.push({
      label: "View tools",
      value: "tools"
    });
  }
  if (A.isAuthenticated) {
    b.push({
      label: "Re-authenticate",
      value: "reauth"
    });
    b.push({
      label: "Clear authentication",
      value: "clear-auth"
    });
  }
  if (!A.isAuthenticated) {
    b.push({
      label: "Authenticate",
      value: "auth"
    });
  }
  if (A.client.type !== "needs-auth") {
    b.push({
      label: "Reconnect",
      value: "reconnectMcpServer"
    });
  }
  if (b.length === 0) {
    b.push({
      label: "Back",
      value: "back"
    });
  }
  return XQ.default.createElement(XQ.default.Fragment, null, XQ.default.createElement(k, {
    flexDirection: "column",
    paddingX: 1,
    borderStyle: "round"
  }, XQ.default.createElement(k, {
    marginBottom: 1
  }, XQ.default.createElement(O, {
    bold: true
  }, N, " MCP Server")), XQ.default.createElement(k, {
    flexDirection: "column",
    gap: 0
  }, XQ.default.createElement(k, null, XQ.default.createElement(O, {
    bold: true
  }, "Status: "), A.client.type === "connected" ? XQ.default.createElement(XQ.default.Fragment, null, XQ.default.createElement(O, null, eB("success", Y)(AA.tick), " connected"), A.isAuthenticated && XQ.default.createElement(O, null, "  ", eB("success", Y)(AA.tick), " authenticated")) : A.client.type === "pending" ? XQ.default.createElement(O, null, eB("secondaryText", Y)(AA.radioOff), " connecting…") : A.client.type === "needs-auth" ? XQ.default.createElement(O, null, eB("warning", Y)(AA.triangleUpOutline), " needs authentication") : XQ.default.createElement(O, null, eB("error", Y)(AA.cross), " failed")), XQ.default.createElement(k, null, XQ.default.createElement(O, {
    bold: true
  }, "URL: "), XQ.default.createElement(O, {
    color: "secondaryText"
  }, A.config.url)), XQ.default.createElement(k, null, XQ.default.createElement(O, {
    bold: true
  }, "Config location: "), XQ.default.createElement(O, {
    color: "secondaryText"
  }, Fz(mi(A.name)?.scope ?? "dynamic"))), A.client.type === "connected" && XQ.default.createElement(gf1, {
    serverToolsCount: B,
    serverPromptsCount: T,
    serverResourcesCount: V.mcp.resources[A.name]?.length || 0
  }), A.client.type === "connected" && B > 0 && XQ.default.createElement(k, null, XQ.default.createElement(O, {
    bold: true
  }, "Tools: "), XQ.default.createElement(O, {
    color: "secondaryText"
  }, B, " tools"))), X && XQ.default.createElement(k, {
    marginTop: 1
  }, XQ.default.createElement(O, {
    color: "error"
  }, "Error: ", X)), b.length > 0 && XQ.default.createElement(k, {
    marginTop: 1
  }, XQ.default.createElement(SA, {
    options: b,
    onChange: async j => {
      switch (j) {
        case "tools":
          Q();
          break;
        case "auth":
        case "reauth":
          await P();
          break;
        case "clear-auth":
          await _();
          break;
        case "reconnectMcpServer":
          C(true);
          try {
            let l = await M(A.name);
            let {
              message: u
            } = mf1(l, A.name);
            G?.(u);
          } catch (l) {
            G?.(df1(l, A.name));
          } finally {
            C(false);
          }
          break;
        case "back":
          Z();
          break;
      }
    },
    onCancel: Z
  }))), XQ.default.createElement(k, {
    marginLeft: 3
  }, XQ.default.createElement(O, {
    dimColor: true
  }, I.pending ? XQ.default.createElement(XQ.default.Fragment, null, "Press ", I.keyName, " again to exit") : XQ.default.createElement(XQ.default.Fragment, null, "Esc to go back"))));
}