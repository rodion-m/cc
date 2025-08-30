f0A => {
  Object.defineProperty(f0A, "__esModule", {
    value: true
  });
  f0A.throwError = undefined;
  var duQ = Y7();
  var cuQ = g8();
  function luQ(A, B) {
    var Q = cuQ.isFunction(A) ? A : function () {
      return A;
    };
    function Z(G) {
      return G.error(Q());
    }
    return new duQ.Observable(B ? function (G) {
      return B.schedule(Z, 0, G);
    } : Z);
  }
  f0A.throwError = luQ;
}