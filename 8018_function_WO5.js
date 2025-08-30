function WO5(A) {
  let {
    messageId: B,
    toolUseConfirm: Q,
    onDone: Z,
    onReject: G,
    completionType: Y,
    languageName: I
  } = A;
  MT0("reject", Y, I, B);
  Z();
  G();
  Q.onReject();
}