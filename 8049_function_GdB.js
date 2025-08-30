function GdB({
  toolUseConfirm: A,
  onDone: B,
  onReject: Q
}) {
  let [Z] = pB();
  let {
    command: G,
    description: Y
  } = yQ.inputSchema.parse(A.input);
  let [I, W] = SZ.useState(false);
  let J = SZ.useMemo(() => ({
    completion_type: "tool_use_single",
    language_name: "none"
  }), []);
  zO(A, J);
  let X = SZ.useMemo(() => BdB({
    suggestions: A.permissionResult.behavior === "ask" ? A.permissionResult.suggestions : undefined
  }), [A]);
  s0((V, K) => {
    if (K.ctrl && V === "d") {
      W(H => !H);
    }
  });
  function F(V) {
    switch (V) {
      case "yes":
        ev("tool_use_single", A, "accept");
        A.onAllow(A.input, []);
        B();
        break;
      case "yes-apply-suggestions":
        {
          ev("tool_use_single", A, "accept");
          let H = A.permissionResult.behavior === "ask" ? A.permissionResult.suggestions || [] : [];
          A.onAllow(A.input, H);
          B();
          break;
        }
      case "no":
        ev("tool_use_single", A, "reject");
        A.onReject();
        Q();
        B();
        break;
    }
  }
  return SZ.default.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    borderColor: "permission",
    marginTop: 1,
    paddingLeft: 1,
    paddingRight: 1
  }, SZ.default.createElement(SE, {
    title: "Bash command"
  }), SZ.default.createElement(k, {
    flexDirection: "column",
    paddingX: 2,
    paddingY: 1
  }, SZ.default.createElement(O, null, yQ.renderToolUseMessage({
    command: G,
    description: Y
  }, {
    theme: Z,
    verbose: true
  })), SZ.default.createElement(O, {
    color: "secondaryText"
  }, A.description)), I ? SZ.default.createElement(SZ.default.Fragment, null, SZ.default.createElement(ZdB, {
    permissionResult: A.permissionResult
  }), A.toolUseContext.options.debug && SZ.default.createElement(k, {
    justifyContent: "flex-end",
    marginTop: 1
  }, SZ.default.createElement(O, {
    dimColor: true
  }, "Ctrl-D to hide debug info"))) : SZ.default.createElement(SZ.default.Fragment, null, SZ.default.createElement(k, {
    flexDirection: "column"
  }, SZ.default.createElement(CO, {
    permissionResult: A.permissionResult,
    toolType: "command"
  }), SZ.default.createElement(O, null, "Do you want to proceed?"), SZ.default.createElement(SA, {
    options: X,
    onChange: F,
    onCancel: () => F("no")
  })), A.toolUseContext.options.debug && SZ.default.createElement(k, {
    justifyContent: "flex-end"
  }, SZ.default.createElement(O, {
    dimColor: true
  }, "Ctrl-D to show debug info"))));
}