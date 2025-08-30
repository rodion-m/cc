function CdB({
  toolUseConfirm: A,
  onDone: B,
  onReject: Q,
  verbose: Z
}) {
  let Y = (K => {
    let H = ZA1.inputSchema.safeParse(K);
    if (!H.success) {
      w1(new Error(`Failed to parse slash command tool input: ${H.error.message}`));
      return "";
    }
    return H.data.command;
  })(A.input);
  let W = PS(Y)?.commandName || "unknown";
  let J = UD.useMemo(() => ({
    completion_type: "tool_use_single",
    language_name: "none"
  }), []);
  zO(A, J);
  let X = K => {
    switch (K) {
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
      case "yes-exact":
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
              toolName: bd,
              ruleContent: Y
            }],
            behavior: "allow",
            destination: "localSettings"
          }]);
          B();
          break;
        }
      case "yes-prefix":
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
          let H = Y.indexOf(" ");
          let z = H > 0 ? Y.substring(0, H) : Y;
          A.onAllow(A.input, [{
            type: "addRules",
            rules: [{
              toolName: bd,
              ruleContent: `${z}:*`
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
  let F = KQ();
  let V = UD.useMemo(() => {
    let K = [{
      label: "Yes",
      value: "yes"
    }];
    let H = {
      label: `Yes, and don't ask again for ${o1.bold(Y)} in ${o1.bold(F)}`,
      value: "yes-exact"
    };
    let z = Y.indexOf(" ");
    let D = [];
    if (z > 0) {
      let w = Y.substring(0, z);
      D.push({
        label: `Yes, and don't ask again for ${o1.bold(w + ":*")} commands in ${o1.bold(F)}`,
        value: "yes-prefix"
      });
    }
    let C = {
      label: `No, and tell Claude what to do differently (${o1.bold.dim("esc")})`,
      value: "no"
    };
    return [...K, H, ...D, C];
  }, [Y, F]);
  return UD.default.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    borderColor: "permission",
    marginTop: 1,
    paddingLeft: 1,
    paddingRight: 1,
    paddingBottom: 1
  }, UD.default.createElement(SE, {
    title: "Tool use"
  }), UD.default.createElement(k, {
    flexDirection: "column",
    paddingX: 2,
    paddingY: 1
  }, UD.default.createElement(O, null, "SlashCommand(", Y, ")"), UD.default.createElement(O, {
    color: "secondaryText"
  }, "Execute slash command: /", W)), UD.default.createElement(k, {
    flexDirection: "column"
  }, UD.default.createElement(CO, {
    permissionResult: A.permissionResult,
    toolType: "tool"
  }), UD.default.createElement(O, null, "Do you want to proceed?"), UD.default.createElement(SA, {
    options: V,
    onChange: X,
    onCancel: () => X("no")
  })));
}