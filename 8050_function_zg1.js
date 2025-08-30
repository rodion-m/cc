function zg1({
  toolUseConfirm: A,
  onDone: B,
  onReject: Q,
  verbose: Z
}) {
  let [G] = pB();
  let Y = A.tool.userFacingName(A.input);
  let I = Y.endsWith(" (MCP)") ? Y.slice(0, -6) : Y;
  let W = jH.useMemo(() => ({
    completion_type: "tool_use_single",
    language_name: "none"
  }), []);
  zO(A, W);
  let J = V => {
    switch (V) {
      case "yes":
        uV({
          completion_type: "tool_use_single",
          event: "accept",
          metadata: {
            language_name: "none",
            message_id: A.assistantMessage.message.id,
            platform: dA.platform
          }
        });
        A.onAllow(A.input, []);
        B();
        break;
      case "yes-dont-ask-again":
        {
          uV({
            completion_type: "tool_use_single",
            event: "accept",
            metadata: {
              language_name: "none",
              message_id: A.assistantMessage.message.id,
              platform: dA.platform
            }
          });
          A.onAllow(A.input, [{
            type: "addRules",
            rules: [{
              toolName: A.tool.name
            }],
            behavior: "allow",
            destination: "localSettings"
          }]);
          B();
          break;
        }
      case "no":
        uV({
          completion_type: "tool_use_single",
          event: "reject",
          metadata: {
            language_name: "none",
            message_id: A.assistantMessage.message.id,
            platform: dA.platform
          }
        });
        A.onReject();
        Q();
        B();
        break;
    }
  };
  let X = KQ();
  let F = jH.useMemo(() => {
    return [{
      label: "Yes",
      value: "yes"
    }, {
      label: `Yes, and don't ask again for ${o1.bold(I)} commands in ${o1.bold(X)}`,
      value: "yes-dont-ask-again"
    }, {
      label: `No, and tell Claude what to do differently (${o1.bold.dim("esc")})`,
      value: "no"
    }];
  }, [I, X]);
  return jH.default.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    borderColor: "permission",
    marginTop: 1,
    paddingLeft: 1,
    paddingRight: 1,
    paddingBottom: 1
  }, jH.default.createElement(SE, {
    title: "Tool use"
  }), jH.default.createElement(k, {
    flexDirection: "column",
    paddingX: 2,
    paddingY: 1
  }, jH.default.createElement(O, null, I, "(", A.tool.renderToolUseMessage(A.input, {
    theme: G,
    verbose: Z
  }), ")", Y.endsWith(" (MCP)") ? jH.default.createElement(O, {
    color: "secondaryText"
  }, " (MCP)") : ""), jH.default.createElement(O, {
    color: "secondaryText"
  }, A.description)), jH.default.createElement(k, {
    flexDirection: "column"
  }, jH.default.createElement(CO, {
    permissionResult: A.permissionResult,
    toolType: "tool"
  }), jH.default.createElement(O, null, "Do you want to proceed?"), jH.default.createElement(SA, {
    options: F,
    onChange: J,
    onCancel: () => J("no")
  })));
}