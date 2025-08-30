zBA => {
  Object.defineProperty(zBA, "__esModule", {
    value: true
  });
  zBA.reduce = undefined;
  var blQ = Pn1();
  var flQ = IB();
  function hlQ(A, B) {
    return flQ.operate(blQ.scanInternals(A, B, arguments.length >= 2, false, true));
  }
  zBA.reduce = hlQ;
}