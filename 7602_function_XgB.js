function XgB({
  directoryPath: A,
  onRemove: B,
  onCancel: Q,
  permissionContext: Z,
  setPermissionContext: G
}) {
  let Y = I2();
  s0((J, X) => {
    if (X.escape) {
      Q();
    }
  });
  let I = mR0.useCallback(() => {
    let J = iF(Z, {
      type: "removeDirectories",
      directories: [A],
      destination: "session"
    });
    G(J);
    B();
  }, [A, Z, G, B]);
  let W = mR0.useCallback(J => {
    if (J === "yes") {
      I();
    } else {
      Q();
    }
  }, [I, Q]);
  return V3.createElement(V3.Fragment, null, V3.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    paddingLeft: 1,
    paddingRight: 1,
    borderColor: "error"
  }, V3.createElement(O, {
    bold: true,
    color: "error"
  }, "Remove directory from workspace?"), V3.createElement(k, {
    marginY: 1,
    marginX: 2,
    flexDirection: "column"
  }, V3.createElement(O, {
    bold: true
  }, A)), V3.createElement(O, null, "Claude Code will no longer have access to files in this directory."), V3.createElement(k, {
    marginY: 1
  }, V3.createElement(SA, {
    onChange: W,
    onCancel: Q,
    options: [{
      label: "Yes",
      value: "yes"
    }, {
      label: "No",
      value: "no"
    }]
  }))), V3.createElement(k, {
    marginLeft: 3
  }, Y.pending ? V3.createElement(O, {
    dimColor: true
  }, "Press ", Y.keyName, " again to exit") : V3.createElement(O, {
    dimColor: true
  }, "↑/↓ to select · Enter to confirm · Esc to cancel")));
}