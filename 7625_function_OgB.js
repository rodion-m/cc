function OgB({
  hookEventMetadata: A,
  exitStatePending: B,
  exitStateKeyName: Q,
  configDifference: Z,
  onSelectEvent: G
}) {
  return u2.createElement(u2.Fragment, null, u2.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    paddingLeft: 1,
    paddingRight: 1,
    borderColor: "warning"
  }, u2.createElement(k, {
    flexDirection: "column",
    marginBottom: 1
  }, u2.createElement(k, null, u2.createElement(O, {
    bold: true,
    color: "warning"
  }, "Hook Configuration")), u2.createElement(k, {
    flexDirection: "column"
  }, u2.createElement(k, {
    marginY: 0.5
  }, u2.createElement(O, null, o1.bold("Hooks"), " are shell commands you can register to run during Claude Code processing.", " ", u2.createElement(D5, {
    url: "https://docs.anthropic.com/en/docs/claude-code/hooks"
  }, "Docs"))), u2.createElement(k, {
    flexDirection: "column",
    paddingTop: 0.25
  }, u2.createElement(O, null, "• Each hook event has its own input and output behavior"), u2.createElement(O, null, "• Multiple hooks can be registered per event, executed in parallel"), u2.createElement(O, null, "• Any changes to hooks outside of /hooks require a restart"), u2.createElement(O, null, "• Timeout: 60 seconds"))), u2.createElement(k, {
    borderStyle: "round",
    borderColor: "error",
    paddingX: 1,
    marginY: 0.5
  }, u2.createElement(k, {
    flexDirection: "column"
  }, u2.createElement(O, {
    bold: true,
    color: "error"
  }, AA.warning, " CRITICAL SECURITY WARNING - USE AT YOUR OWN RISK"), u2.createElement(O, null, "Hooks execute arbitrary shell commands with YOUR full user permissions without confirmation."), u2.createElement(O, null, "• You are SOLELY RESPONSIBLE for ensuring your hooks are safe and secure"), u2.createElement(O, null, "• Hooks can modify, delete, or access ANY files your user account can access"), u2.createElement(O, null, "• Malicious or poorly written hooks can cause irreversible data loss or system damage"), u2.createElement(O, null, "• Anthropic provides NO WARRANTY and assumes NO LIABILITY for any damages resulting from hook usage"), u2.createElement(O, null, "• Only use hooks from trusted sources to prevent data exfiltration"), u2.createElement(O, null, "• Review", " ", u2.createElement(D5, {
    url: "https://docs.anthropic.com/en/docs/claude-code/hooks"
  }, "the hooks documentation"), " ", "before proceeding"))), Z && u2.createElement(k, {
    borderStyle: "round",
    borderColor: "warning",
    paddingX: 1,
    marginY: 0.5
  }, u2.createElement(k, {
    flexDirection: "column"
  }, u2.createElement(O, {
    bold: true,
    color: "warning"
  }, AA.warning, " Settings Changed"), u2.createElement(O, null, "Hook settings have been modified outside of this menu. Review the following changes carefully:"), u2.createElement(O, {
    dimColor: true
  }, Z)))), u2.createElement(k, {
    flexDirection: "column"
  }, u2.createElement(O, {
    bold: true
  }, "Select hook event:"), u2.createElement(SA, {
    onChange: Y => {
      if (Y === "disable-all") {
        G("disable-all");
      } else {
        G(Y);
      }
    },
    onCancel: () => {},
    options: [...Object.entries(A).map(([Y, I]) => ({
      label: `${Y} - ${I.summary}`,
      value: Y
    })), {
      label: o1.red("Disable all hooks"),
      value: "disable-all"
    }]
  }))), u2.createElement(k, {
    marginLeft: 3
  }, B ? u2.createElement(O, {
    dimColor: true
  }, "Press ", Q, " again to exit") : u2.createElement(O, {
    dimColor: true
  }, "Enter to acknowledge risks and continue · Esc to exit")));
}