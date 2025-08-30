om0 => {
  Object.defineProperty(om0, "__esModule", {
    value: true
  });
  var xzQ = pF1();
  function vzQ(A, B, Q) {
    let Z = xzQ.getActiveTransaction();
    if (Z) {
      Z.setMeasurement(A, B, Q);
    }
  }
  om0.setMeasurement = vzQ;
}