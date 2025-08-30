function QO0({
  server: A,
  serverToolsCount: B,
  onViewTools: Q,
  onCancel: Z,
  onComplete: G
}) {
  let [Y] = pB();
  let I = I2();
  let [W] = k9();
  let J = S01();
  let [X, F] = K4.useState(false);
  let V = String(A.name).charAt(0).toUpperCase() + String(A.name).slice(1);
  let K = Rz1(W.mcp.commands, A.name).length;
  let H = [];
  if (A.client.type === "connected" && B > 0) {
    H.push({
      label: "View tools",
      value: "tools"
    });
  }
  H.push({
    label: "Reconnect",
    value: "reconnectMcpServer"
  });
  if (H.length === 0) {
    H.push({
      label: "Back",
      value: "back"
    });
  }
  if (X) {
    return K4.default.createElement(k, {
      flexDirection: "column",
      gap: 1,
      padding: 1
    }, K4.default.createElement(O, {
      color: "text"
    }, "Reconnecting to ", K4.default.createElement(O, {
      bold: true
    }, A.name)), K4.default.createElement(k, null, K4.default.createElement(c6, null), K4.default.createElement(O, null, " Restarting MCP server process")), K4.default.createElement(O, {
      dimColor: true
    }, "This may take a few moments."));
  }
  return K4.default.createElement(K4.default.Fragment, null, K4.default.createElement(k, {
    flexDirection: "column",
    paddingX: 1,
    borderStyle: "round"
  }, K4.default.createElement(k, {
    marginBottom: 1
  }, K4.default.createElement(O, {
    bold: true
  }, V, " MCP Server")), K4.default.createElement(k, {
    flexDirection: "column",
    gap: 0
  }, K4.default.createElement(k, null, K4.default.createElement(O, {
    bold: true
  }, "Status: "), A.client.type === "connected" ? K4.default.createElement(O, null, eB("success", Y)(AA.tick), " connected") : A.client.type === "pending" ? K4.default.createElement(O, null, eB("secondaryText", Y)(AA.radioOff), " connecting…") : K4.default.createElement(O, null, eB("error", Y)(AA.cross), " failed")), K4.default.createElement(k, null, K4.default.createElement(O, {
    bold: true
  }, "Command: "), K4.default.createElement(O, {
    color: "secondaryText"
  }, A.config.command)), A.config.args && A.config.args.length > 0 && K4.default.createElement(k, null, K4.default.createElement(O, {
    bold: true
  }, "Args: "), K4.default.createElement(O, {
    color: "secondaryText"
  }, A.config.args.join(" "))), K4.default.createElement(k, null, K4.default.createElement(O, {
    bold: true
  }, "Config location: "), K4.default.createElement(O, {
    color: "secondaryText"
  }, Fz(mi(A.name)?.scope ?? "dynamic"))), A.client.type === "connected" && K4.default.createElement(gf1, {
    serverToolsCount: B,
    serverPromptsCount: K,
    serverResourcesCount: W.mcp.resources[A.name]?.length || 0
  }), A.client.type === "connected" && B > 0 && K4.default.createElement(k, null, K4.default.createElement(O, {
    bold: true
  }, "Tools: "), K4.default.createElement(O, {
    color: "secondaryText"
  }, B, " tools"))), H.length > 0 && K4.default.createElement(k, {
    marginTop: 1
  }, K4.default.createElement(SA, {
    options: H,
    onChange: async z => {
      if (z === "tools") {
        Q();
      } else if (z === "reconnectMcpServer") {
        F(true);
        try {
          let D = await J(A.name);
          let {
            message: C
          } = mf1(D, A.name);
          G?.(C);
        } catch (D) {
          G?.(df1(D, A.name));
        } finally {
          F(false);
        }
      } else if (z === "back") {
        Z();
      }
    },
    onCancel: Z
  }))), K4.default.createElement(k, {
    marginLeft: 3
  }, K4.default.createElement(O, {
    dimColor: true
  }, I.pending ? K4.default.createElement(K4.default.Fragment, null, "Press ", I.keyName, " again to exit") : K4.default.createElement(K4.default.Fragment, null, "Esc to go back"))));
}