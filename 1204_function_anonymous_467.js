yBA => {
  Object.defineProperty(yBA, "__esModule", {
    value: true
  });
  yBA.concatMapTo = undefined;
  var jBA = rK1();
  var VpQ = g8();
  function KpQ(A, B) {
    if (VpQ.isFunction(B)) {
      return jBA.concatMap(function () {
        return A;
      }, B);
    } else {
      return jBA.concatMap(function () {
        return A;
      });
    }
  }
  yBA.concatMapTo = KpQ;
}