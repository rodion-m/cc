I2A => {
  Object.defineProperty(I2A, "__esModule", {
    value: true
  });
  I2A.iif = undefined;
  var edQ = pB1();
  function AcQ(A, B, Q) {
    return edQ.defer(function () {
      if (A()) {
        return B;
      } else {
        return Q;
      }
    });
  }
  I2A.iif = AcQ;
}