function VdB({
  toolUseConfirm: A,
  onDone: B,
  onReject: Q,
  verbose: Z
}) {
  let [G] = pB();
  let {
    url: Y
  } = A.input;
  let I = new URL(Y).hostname;
  let W = jE.useMemo(() => ({
    completion_type: "tool_use_single",
    language_name: "none"
  }), []);
  zO(A, W);
  let J = [{
    label: "Yes",
    value: "yes"
  }, {
    label: `Yes, and don't ask again for ${o1.bold(I)}`,
    value: "yes-dont-ask-again-domain"
  }, {
    label: `No, and tell Claude what to do differently (${o1.bold.dim("esc")})`,
    value: "no"
  }];
  function X(F) {
    switch (F) {
      case "yes":
        ev("tool_use_single", A, "accept");
        A.onAllow(A.input, []);
        B();
        break;
      case "yes-dont-ask-again-domain":
        {
          ev("tool_use_single", A, "accept");
          let V = vO5(A.input);
          let K = {
            toolName: A.tool.name,
            ruleContent: V
          };
          A.onAllow(A.input, [{
            type: "addRules",
            rules: [K],
            behavior: "allow",
            destination: "localSettings"
          }]);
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
  return jE.default.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    borderColor: "permission",
    marginTop: 1,
    paddingLeft: 1,
    paddingRight: 1,
    paddingBottom: 1
  }, jE.default.createElement(SE, {
    title: "Fetch"
  }), jE.default.createElement(k, {
    flexDirection: "column",
    paddingX: 2,
    paddingY: 1
  }, jE.default.createElement(O, null, AW.renderToolUseMessage(A.input, {
    theme: G,
    verbose: Z
  })), jE.default.createElement(O, {
    color: "secondaryText"
  }, A.description)), jE.default.createElement(k, {
    flexDirection: "column"
  }, jE.default.createElement(CO, {
    permissionResult: A.permissionResult,
    toolType: "tool"
  }), jE.default.createElement(O, null, "Do you want to allow Claude to fetch this content?"), jE.default.createElement(SA, {
    options: J,
    onChange: X,
    onCancel: () => X("no")
  })));
}