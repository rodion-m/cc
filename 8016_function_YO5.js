function YO5(A) {
  let {
    messageId: B,
    toolUseConfirm: Q,
    onDone: Z,
    completionType: G,
    languageName: Y
  } = A;
  MT0("accept", G, Y, B);
  Z();
  Q.onAllow(Q.input, []);
}