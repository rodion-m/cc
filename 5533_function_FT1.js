function FT1({
  onAddDirectory: A,
  onCancel: B,
  permissionContext: Q,
  directoryPath: Z
}) {
  let [G, Y] = XP.useState("");
  let [I, W] = XP.useState(null);
  let J = I2();
  let X = XP.useMemo(() => UQ6, []);
  s0(XP.useCallback((K, H) => {
    if (H.escape || H.ctrl && K === "c") {
      B();
    }
  }, [B]));
  let F = XP.useCallback(K => {
    let H = U71(K, Q);
    if (H.resultType === "success") {
      A(H.absolutePath, false);
    } else {
      W(E71(H));
    }
  }, [Q, A]);
  let V = XP.useCallback(K => {
    if (!Z) {
      return;
    }
    switch (K) {
      case "yes-session":
        A(Z, false);
        break;
      case "yes-remember":
        A(Z, true);
        break;
      case "no":
        B();
        break;
    }
  }, [Z, A, B]);
  return f9.createElement(f9.Fragment, null, f9.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    paddingLeft: 1,
    paddingRight: 1,
    gap: 1,
    borderColor: "permission"
  }, f9.createElement(O, {
    bold: true,
    color: "permission"
  }, "Add directory to workspace"), Z ? f9.createElement(k, {
    flexDirection: "column",
    gap: 1
  }, f9.createElement(EQ6, {
    path: Z
  }), f9.createElement(SA, {
    options: X,
    onChange: V,
    onCancel: () => V("no")
  })) : f9.createElement(k, {
    flexDirection: "column",
    gap: 1,
    marginX: 2
  }, f9.createElement(aj2, null), f9.createElement($Q6, {
    value: G,
    onChange: Y,
    onSubmit: F,
    error: I
  }))), !Z && f9.createElement(k, {
    marginLeft: 3
  }, J.pending ? f9.createElement(O, {
    dimColor: true
  }, "Press ", J.keyName, " again to exit") : f9.createElement(O, {
    dimColor: true
  }, "Enter to add · Esc to cancel")));
}