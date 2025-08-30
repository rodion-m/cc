PBA => {
  Object.defineProperty(PBA, "__esModule", {
    value: true
  });
  PBA.concatMap = undefined;
  var TBA = JN();
  var XpQ = g8();
  function FpQ(A, B) {
    if (XpQ.isFunction(B)) {
      return TBA.mergeMap(A, B, 1);
    } else {
      return TBA.mergeMap(A, 1);
    }
  }
  PBA.concatMap = FpQ;
}