function nlB({
  serverNames: A,
  onDone: B
}) {
  function Q(G) {
    let Y = g2() || {};
    let I = Y.enabledMcpjsonServers || [];
    let W = Y.disabledMcpjsonServers || [];
    let [J, X] = pu1(A, F => G.includes(F));
    J1("tengu_mcp_multidialog_choice", {
      approved: J.length,
      rejected: X.length
    });
    if (J.length > 0) {
      let F = [...new Set([...I, ...J])];
      y4("localSettings", {
        enabledMcpjsonServers: F
      });
    }
    if (X.length > 0) {
      let F = [...new Set([...W, ...X])];
      y4("localSettings", {
        disabledMcpjsonServers: F
      });
    }
    B();
  }
  let Z = I2();
  s0((G, Y) => {
    if (Y.escape) {
      let W = (g2() || {}).disabledMcpjsonServers || [];
      let J = [...new Set([...W, ...A])];
      y4("localSettings", {
        disabledMcpjsonServers: J
      });
      B();
      return;
    }
  });
  return kH.default.createElement(kH.default.Fragment, null, kH.default.createElement(k, {
    flexDirection: "column",
    gap: 1,
    padding: 1,
    borderStyle: "round",
    borderColor: "warning"
  }, kH.default.createElement(O, {
    bold: true,
    color: "warning"
  }, A.length, " new MCP servers found in .mcp.json"), kH.default.createElement(O, null, "Select any you wish to enable."), kH.default.createElement(vg1, null), kH.default.createElement(kg1, {
    options: A.map(G => ({
      label: G,
      value: G
    })),
    defaultValue: A,
    onSubmit: Q
  })), kH.default.createElement(k, {
    marginLeft: 3
  }, kH.default.createElement(O, {
    dimColor: true
  }, Z.pending ? kH.default.createElement(kH.default.Fragment, null, "Press ", Z.keyName, " again to exit") : kH.default.createElement(kH.default.Fragment, null, "Space to select · Enter to confirm · Esc to reject all"))));
}