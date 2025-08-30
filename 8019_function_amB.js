function amB({
  filePath: A,
  completionType: B,
  languageName: Q,
  toolUseConfirm: Z,
  toolPermissionContext: G,
  onDone: Y,
  onReject: I,
  parseInput: W,
  operationType: J = "write"
}) {
  let X = Xg1.useMemo(() => imB({
    filePath: A,
    toolPermissionContext: G,
    operationType: J
  }), [A, G, J]);
  let F = Xg1.useCallback((V, K) => {
    let H = nmB[V.type];
    if (!H) {
      return;
    }
    let z = {
      messageId: Z.assistantMessage.message.id,
      path: A,
      toolUseConfirm: Z,
      toolPermissionContext: G,
      onDone: Y,
      onReject: I,
      completionType: B,
      languageName: Q,
      operationType: J
    };
    let D = Z.onAllow;
    Z.onAllow = (C, w) => {
      D(K, w);
    };
    H(z);
  }, [A, B, Q, Z, G, Y, I, J]);
  s0((V, K) => {
    if (WV.check(V, K)) {
      let H = X.find(z => z.option.type === "accept-session");
      if (H) {
        let z = W(Z.input);
        F(H.option, z);
      }
    }
  });
  return {
    options: X,
    onChange: F
  };
}