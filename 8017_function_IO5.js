function IO5(A) {
  let {
    messageId: B,
    path: Q,
    toolUseConfirm: Z,
    toolPermissionContext: G,
    onDone: Y,
    completionType: I,
    languageName: W,
    operationType: J
  } = A;
  MT0("accept", I, W, B);
  let X = Q ? sz1(Q, J, G) : [];
  Y();
  Z.onAllow(Z.input, X);
}