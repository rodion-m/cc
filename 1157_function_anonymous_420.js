qAA => {
  Object.defineProperty(qAA, "__esModule", {
    value: true
  });
  qAA.argsArgArrayOrObject = undefined;
  var gmQ = Array.isArray;
  var umQ = Object.getPrototypeOf;
  var mmQ = Object.prototype;
  var dmQ = Object.keys;
  function cmQ(A) {
    if (A.length === 1) {
      var B = A[0];
      if (gmQ(B)) {
        return {
          args: B,
          keys: null
        };
      }
      if (lmQ(B)) {
        var Q = dmQ(B);
        return {
          args: Q.map(function (Z) {
            return B[Z];
          }),
          keys: Q
        };
      }
    }
    return {
      args: A,
      keys: null
    };
  }
  qAA.argsArgArrayOrObject = cmQ;
  function lmQ(A) {
    return A && typeof A === "object" && umQ(A) === mmQ;
  }
}