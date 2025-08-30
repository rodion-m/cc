function alB({
  serverName: A,
  onDone: B
}) {
  function Q(G) {
    J1("tengu_mcp_dialog_choice", {
      choice: G
    });
    switch (G) {
      case "yes":
      case "yes_all":
        {
          let I = (g2() || {}).enabledMcpjsonServers || [];
          if (!I.includes(A)) {
            y4("localSettings", {
              enabledMcpjsonServers: [...I, A]
            });
          }
          if (G === "yes_all") {
            y4("localSettings", {
              enableAllProjectMcpServers: true
            });
          }
          B();
          break;
        }
      case "no":
        {
          let I = (g2() || {}).disabledMcpjsonServers || [];
          if (!I.includes(A)) {
            y4("localSettings", {
              disabledMcpjsonServers: [...I, A]
            });
          }
          B();
          break;
        }
    }
  }
  let Z = I2();
  s0((G, Y) => {
    if (Y.escape) {
      B();
      return;
    }
  });
  return qD.default.createElement(qD.default.Fragment, null, qD.default.createElement(k, {
    flexDirection: "column",
    gap: 1,
    padding: 1,
    borderStyle: "round",
    borderColor: "warning"
  }, qD.default.createElement(O, {
    bold: true,
    color: "warning"
  }, "New MCP server found in .mcp.json: ", A), qD.default.createElement(vg1, null), qD.default.createElement(SA, {
    options: [{
      label: "Use this and all future MCP servers in this project",
      value: "yes_all"
    }, {
      label: "Use this MCP server",
      value: "yes"
    }, {
      label: "Continue without using this MCP server",
      value: "no"
    }],
    onChange: G => Q(G),
    onCancel: () => Q("no")
  })), qD.default.createElement(k, {
    marginLeft: 3
  }, qD.default.createElement(O, {
    dimColor: true
  }, Z.pending ? qD.default.createElement(qD.default.Fragment, null, "Press ", Z.keyName, " again to exit") : qD.default.createElement(qD.default.Fragment, null, "Enter to confirm · Esc to reject"))));
}