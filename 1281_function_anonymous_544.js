v4A => {
  Object.defineProperty(v4A, "__esModule", {
    value: true
  });
  v4A.timeoutWith = undefined;
  var TrQ = LK();
  var PrQ = cK1();
  var SrQ = dB1();
  function jrQ(A, B, Q) {
    var Z;
    var G;
    var Y;
    Q = Q ?? TrQ.async;
    if (PrQ.isValidDate(A)) {
      Z = A;
    } else if (typeof A === "number") {
      G = A;
    }
    if (B) {
      Y = function () {
        return B;
      };
    } else {
      throw new TypeError("No observable provided to switch to");
    }
    if (Z == null && G == null) {
      throw new TypeError("No timeout provided.");
    }
    return SrQ.timeout({
      first: Z,
      each: G,
      scheduler: Q,
      with: Y
    });
  }
  v4A.timeoutWith = jrQ;
}