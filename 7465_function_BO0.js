function BO0({
  servers: A,
  onSelectServer: B,
  onComplete: Q
}) {
  let [Z] = pB();
  let G = I2();
  if (A.length === 0) {
    return null;
  }
  let Y = HH1();
  let I = A.some(J => J.client.type === "failed");
  let W = A.map(J => {
    let X = "";
    let F = "";
    let V = "";
    if (J.client.type === "connected") {
      F = eB("success", Z)(AA.tick);
      X = "connected · Enter to view details";
      V = `${F} ${X}`;
    } else if (J.client.type === "pending") {
      F = eB("secondaryText", Z)(AA.radioOff);
      X = "connecting...";
      V = `${F} ${X}`;
    } else if (J.client.type === "needs-auth") {
      F = eB("warning", Z)(AA.triangleUpOutline);
      X = "disconnected · Enter to login";
      V = `${F} ${X}`;
    } else if (J.client.type === "failed") {
      F = eB("error", Z)(AA.cross);
      X = "failed · Enter to view details";
      V = `${F} ${X}`;
    } else {
      F = eB("error", Z)(AA.cross);
      X = "failed";
      V = `${F} ${X}`;
    }
    return {
      label: o1.bold(J.name),
      value: J.name,
      description: V,
      dimDescription: false
    };
  });
  return RZ.default.createElement(k, {
    flexDirection: "column"
  }, RZ.default.createElement(Mb1, null), RZ.default.createElement(k, {
    flexDirection: "column",
    paddingX: 1,
    borderStyle: "round",
    borderColor: "secondaryBorder"
  }, RZ.default.createElement(k, {
    marginBottom: 1
  }, RZ.default.createElement(O, {
    bold: true
  }, "Manage MCP servers")), RZ.default.createElement(SA, {
    options: W,
    onChange: J => {
      let X = A.find(F => F.name === J);
      if (X) {
        B(X);
      }
    },
    onCancel: () => Q()
  }), I && RZ.default.createElement(k, {
    marginTop: 1
  }, RZ.default.createElement(O, {
    dimColor: true
  }, "※ Tip:", " ", Y ? `Error logs will be shown inline. Log files are also saved in
  ${ON.baseLogs()}` : `Run claude --debug to see logs inline, or view log files in
  ${ON.baseLogs()}`)), RZ.default.createElement(k, {
    flexDirection: "column",
    marginTop: 1
  }, RZ.default.createElement(O, {
    dimColor: true
  }, "MCP Config locations (by scope):"), ["user", "project", "local"].map(J => RZ.default.createElement(k, {
    key: J,
    flexDirection: "column",
    marginLeft: 1
  }, RZ.default.createElement(O, {
    dimColor: true
  }, "• ", Xh(J), ":"), RZ.default.createElement(k, {
    marginLeft: 2
  }, RZ.default.createElement(O, {
    dimColor: true
  }, "• ", Fz(J)))))), RZ.default.createElement(k, {
    marginTop: 1,
    marginLeft: 0
  }, RZ.default.createElement(O, {
    dimColor: true
  }, "For help configuring MCP servers, see:", " ", RZ.default.createElement(D5, {
    url: "https://docs.anthropic.com/en/docs/claude-code/mcp"
  }, "https://docs.anthropic.com/en/docs/claude-code/mcp")))), RZ.default.createElement(k, {
    marginLeft: 3
  }, RZ.default.createElement(O, {
    dimColor: true
  }, G.pending ? RZ.default.createElement(RZ.default.Fragment, null, "Press ", G.keyName, " again to exit") : RZ.default.createElement(RZ.default.Fragment, null, "Esc to exit"))));
}