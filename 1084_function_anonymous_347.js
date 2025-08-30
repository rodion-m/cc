$e0 => {
  Object.defineProperty($e0, "__esModule", {
    value: true
  });
  $e0.pipeFromArray = $e0.pipe = undefined;
  var OfQ = wJ();
  function RfQ() {
    var A = [];
    for (var B = 0; B < arguments.length; B++) {
      A[B] = arguments[B];
    }
    return Ee0(A);
  }
  $e0.pipe = RfQ;
  function Ee0(A) {
    if (A.length === 0) {
      return OfQ.identity;
    }
    if (A.length === 1) {
      return A[0];
    }
    return function B(Q) {
      return A.reduce(function (Z, G) {
        return G(Z);
      }, Q);
    };
  }
  $e0.pipeFromArray = Ee0;
}