function rlB({
  onAccept: A
}) {
  XJ.default.useEffect(() => {
    J1("tengu_bypass_permissions_mode_dialog_shown", {});
  }, []);
  function B(Z) {
    let G = V0();
    switch (Z) {
      case "accept":
        {
          J1("tengu_bypass_permissions_mode_dialog_accept", {});
          PA({
            ...G,
            bypassPermissionsModeAccepted: true
          });
          A();
          break;
        }
      case "decline":
        {
          C5(1);
          break;
        }
    }
  }
  let Q = I2();
  s0((Z, G) => {
    if (G.escape) {
      C5(0);
      return;
    }
  });
  return XJ.default.createElement(XJ.default.Fragment, null, XJ.default.createElement(k, {
    flexDirection: "column",
    gap: 1,
    padding: 1,
    borderStyle: "round",
    borderColor: "error"
  }, XJ.default.createElement(O, {
    bold: true,
    color: "error"
  }, "WARNING: Claude Code running in Bypass Permissions mode"), XJ.default.createElement(k, {
    flexDirection: "column",
    gap: 1
  }, XJ.default.createElement(O, null, "In Bypass Permissions mode, Claude Code will not ask for your approval before running potentially dangerous commands.", XJ.default.createElement(x3, null), "This mode should only be used in a sandboxed container/VM that has restricted internet access and can easily be restored if damaged."), XJ.default.createElement(O, null, "By proceeding, you accept all responsibility for actions taken while running in Bypass Permissions mode."), XJ.default.createElement(D5, {
    url: "https://docs.anthropic.com/s/claude-code-security"
  })), XJ.default.createElement(SA, {
    options: [{
      label: "No, exit",
      value: "decline"
    }, {
      label: "Yes, I accept",
      value: "accept"
    }],
    onChange: Z => B(Z),
    onCancel: () => B("decline")
  })), XJ.default.createElement(k, {
    marginLeft: 3
  }, XJ.default.createElement(O, {
    dimColor: true
  }, Q.pending ? XJ.default.createElement(XJ.default.Fragment, null, "Press ", Q.keyName, " again to exit") : XJ.default.createElement(XJ.default.Fragment, null, "Enter to confirm · Esc to exit"))));
}