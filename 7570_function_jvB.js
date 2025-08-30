function jvB({
  onAddRules: A,
  onCancel: B,
  ruleValues: Q,
  ruleBehavior: Z,
  initialContext: G,
  setToolPermissionContext: Y
}) {
  let I = v01.map(UO0);
  let W = SvB.useCallback(X => {
    if (X === "cancel") {
      B();
      return;
    } else if (v01.includes(X)) {
      let F = X;
      let V = iF(G, {
        type: "addRules",
        rules: Q,
        behavior: Z,
        destination: F
      });
      Jh({
        type: "addRules",
        rules: Q,
        behavior: Z,
        destination: F
      });
      Y(V);
      let K = Q.map(H => ({
        ruleValue: H,
        ruleBehavior: Z,
        source: F
      }));
      A(K);
    }
  }, [A, B, Q, Z, G, Y]);
  let J = `Add ${Z} permission rule${Q.length === 1 ? "" : "s"}`;
  return DX.createElement($v, {
    title: J,
    onCancel: B,
    borderColor: "permission"
  }, DX.createElement(k, {
    flexDirection: "column",
    paddingX: 2
  }, Q.map(X => DX.createElement(k, {
    flexDirection: "column",
    key: r6(X)
  }, DX.createElement(O, {
    bold: true
  }, r6(X)), DX.createElement(sf1, {
    ruleValue: X
  })))), DX.createElement(k, {
    flexDirection: "column",
    marginY: 1
  }, DX.createElement(O, null, Q.length === 1 ? "Where should this rule be saved?" : "Where should these rules be saved?"), DX.createElement(SA, {
    options: I,
    onChange: W,
    onCancel: B
  })));
}