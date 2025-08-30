LAA => {
  Object.defineProperty(LAA, "__esModule", {
    value: true
  });
  LAA.createObject = undefined;
  function pmQ(A, B) {
    return A.reduce(function (Q, Z, G) {
      Q[Z] = B[G];
      return Q;
    }, {});
  }
  LAA.createObject = pmQ;
}