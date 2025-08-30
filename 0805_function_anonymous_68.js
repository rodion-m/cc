Sv0 => {
  Object.defineProperty(Sv0, "__esModule", {
    value: true
  });
  Sv0._getSortedObject = Sv0._DJB2Object = Sv0._DJB2 = undefined;
  var u9Q = hX1();
  var m9Q = A => {
    let B = 0;
    for (let Q = 0; Q < A.length; Q++) {
      let Z = A.charCodeAt(Q);
      B = (B << 5) - B + Z;
      B = B & B;
    }
    return String(B >>> 0);
  };
  Sv0._DJB2 = m9Q;
  var d9Q = (A, B) => {
    return Sv0._DJB2(JSON.stringify(Sv0._getSortedObject(A, B)));
  };
  Sv0._DJB2Object = d9Q;
  var c9Q = (A, B) => {
    if (A == null) {
      return null;
    }
    let Q = Object.keys(A).sort();
    let Z = {};
    Q.forEach(G => {
      let Y = A[G];
      if (B === 0 || u9Q._typeOf(Y) !== "object") {
        Z[G] = Y;
        return;
      }
      Z[G] = Sv0._getSortedObject(Y, B != null ? B - 1 : B);
    });
    return Z;
  };
  Sv0._getSortedObject = c9Q;
}