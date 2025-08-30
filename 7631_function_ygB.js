function ygB({
  selectedHook: A,
  eventSupportsMatcher: B,
  onDelete: Q,
  onCancel: Z
}) {
  return q7.createElement(q7.Fragment, null, q7.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    paddingLeft: 1,
    paddingRight: 1,
    borderColor: "error",
    gap: 1
  }, q7.createElement(O, {
    bold: true,
    color: "error"
  }, "Delete hook?"), q7.createElement(k, {
    flexDirection: "column",
    marginX: 2
  }, q7.createElement(O, {
    bold: true
  }, A.config.command), q7.createElement(O, {
    color: "secondaryText"
  }, "Event: ", A.event), B && q7.createElement(O, {
    color: "secondaryText"
  }, "Matcher: ", A.matcher), q7.createElement(O, {
    color: "secondaryText"
  }, wgB(A.source))), q7.createElement(O, null, "This will remove the hook configuration from your settings."), q7.createElement(SA, {
    onChange: G => G === "yes" ? Q() : Z(),
    onCancel: Z,
    options: [{
      label: "Yes",
      value: "yes"
    }, {
      label: "No",
      value: "no"
    }]
  })), q7.createElement(k, {
    marginLeft: 3
  }, q7.createElement(O, {
    dimColor: true
  }, "Enter to confirm · Esc to cancel")));
}