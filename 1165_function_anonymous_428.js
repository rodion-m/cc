lAA => {
  Object.defineProperty(lAA, "__esModule", {
    value: true
  });
  lAA.defer = undefined;
  var UdQ = Y7();
  var EdQ = J4();
  function $dQ(A) {
    return new UdQ.Observable(function (B) {
      EdQ.innerFrom(A()).subscribe(B);
    });
  }
  lAA.defer = $dQ;
}