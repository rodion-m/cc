function DdB({
  toolUseConfirm: A,
  onDone: B,
  onReject: Q
}) {
  let [Z] = pB();
  function G(Y) {
    if (Y === "yes-bypass-permissions") {
      B();
      A.onAllow(A.input, [{
        type: "setMode",
        mode: "bypassPermissions",
        destination: "session"
      }]);
    } else if (Y === "yes-accept-edits") {
      B();
      A.onAllow(A.input, [{
        type: "setMode",
        mode: "acceptEdits",
        destination: "session"
      }]);
    } else if (Y === "yes-default") {
      B();
      A.onAllow(A.input, [{
        type: "setMode",
        mode: "default",
        destination: "session"
      }]);
    } else {
      B();
      Q();
      A.onReject();
    }
  }
  return Iq.default.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    borderColor: "planMode",
    marginTop: 1,
    paddingLeft: 1,
    paddingRight: 1,
    paddingBottom: 1
  }, Iq.default.createElement(SE, {
    title: "Ready to code?"
  }), Iq.default.createElement(k, {
    flexDirection: "column",
    marginTop: 1
  }, Iq.default.createElement(O, null, "Here is Claude's plan:"), Iq.default.createElement(k, {
    borderStyle: "round",
    borderColor: "secondaryText",
    marginBottom: 1,
    paddingX: 1,
    overflow: "hidden"
  }, Iq.default.createElement(O, null, YX(A.input.plan, Z))), Iq.default.createElement(CO, {
    permissionResult: A.permissionResult,
    toolType: "tool"
  }), Iq.default.createElement(O, {
    color: "secondaryText"
  }, "Would you like to proceed?"), Iq.default.createElement(k, {
    marginTop: 1
  }, Iq.default.createElement(SA, {
    options: [...(A.toolUseContext.getToolPermissionContext().isBypassPermissionsModeAvailable ? [{
      label: "Yes, and bypass permissions",
      value: "yes-bypass-permissions"
    }] : [{
      label: "Yes, and auto-accept edits",
      value: "yes-accept-edits"
    }]), {
      label: "Yes, and manually approve edits",
      value: "yes-default"
    }, {
      label: "No, keep planning",
      value: "no"
    }],
    onChange: Y => G(Y),
    onCancel: () => G("no")
  }))));
}