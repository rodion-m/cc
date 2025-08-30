function YgB({
  onCancel: A,
  onSubmit: B,
  ruleBehavior: Q
}) {
  let [Z, G] = GgB.useState("");
  let Y = I2();
  s0((X, F) => {
    if (F.escape) {
      A();
    }
  });
  let {
    columns: I
  } = CQ();
  let W = I - 6;
  let J = X => {
    let F = X.trim();
    if (F.length === 0) {
      return;
    }
    let V = Xz(F);
    B(V, Q);
  };
  return X8.createElement(X8.Fragment, null, X8.createElement(k, {
    flexDirection: "column",
    gap: 1,
    borderStyle: "round",
    paddingLeft: 1,
    paddingRight: 1,
    borderColor: "permission"
  }, X8.createElement(O, {
    bold: true,
    color: "permission"
  }, "Add ", Q, " permission rule"), X8.createElement(k, {
    flexDirection: "column"
  }, X8.createElement(O, null, "Permission rules are a tool name, optionally followed by a specifier in parentheses.", X8.createElement(x3, null), "e.g.,", " ", X8.createElement(O, {
    bold: true
  }, r6({
    toolName: AW.name
  })), X8.createElement(O, {
    bold: false
  }, " or "), X8.createElement(O, {
    bold: true
  }, r6({
    toolName: yQ.name,
    ruleContent: "ls:*"
  }))), X8.createElement(k, {
    borderColor: "secondaryBorder",
    borderDimColor: true,
    borderStyle: "round",
    marginY: 1,
    paddingLeft: 1
  }, X8.createElement(g6, {
    showCursor: true,
    value: Z,
    onChange: G,
    onSubmit: J,
    placeholder: `Enter permission rule${AA.ellipsis}`,
    columns: W,
    cursorOffset: Z.length,
    onChangeCursorOffset: () => {}
  })))), X8.createElement(k, {
    marginLeft: 3
  }, Y.pending ? X8.createElement(O, {
    dimColor: true
  }, "Press ", Y.keyName, " again to exit") : X8.createElement(O, {
    dimColor: true
  }, "Enter to submit · Esc to cancel")));
}