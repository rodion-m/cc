Ze0 => {
  Object.defineProperty(Ze0, "__esModule", {
    value: true
  });
  Ze0.createNotification = Ze0.nextNotification = Ze0.errorNotification = Ze0.COMPLETE_NOTIFICATION = undefined;
  Ze0.COMPLETE_NOTIFICATION = function () {
    return yK1("C", undefined, undefined);
  }();
  function XfQ(A) {
    return yK1("E", undefined, A);
  }
  Ze0.errorNotification = XfQ;
  function FfQ(A) {
    return yK1("N", A, undefined);
  }
  Ze0.nextNotification = FfQ;
  function yK1(A, B, Q) {
    return {
      kind: A,
      value: B,
      error: Q
    };
  }
  Ze0.createNotification = yK1;
}