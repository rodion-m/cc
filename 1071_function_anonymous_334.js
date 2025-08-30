ht0 => {
  Object.defineProperty(ht0, "__esModule", {
    value: true
  });
  ht0.createErrorClass = undefined;
  function BfQ(A) {
    function B(Z) {
      Error.call(Z);
      Z.stack = new Error().stack;
    }
    var Q = A(B);
    Q.prototype = Object.create(Error.prototype);
    Q.prototype.constructor = Q;
    return Q;
  }
  ht0.createErrorClass = BfQ;
}