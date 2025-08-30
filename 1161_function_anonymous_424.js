bAA => {
  Object.defineProperty(bAA, "__esModule", {
    value: true
  });
  bAA.mergeMap = undefined;
  var ZdQ = qR();
  var GdQ = J4();
  var YdQ = IB();
  var IdQ = pK1();
  var WdQ = g8();
  function vAA(A, B, Q = Infinity) {
    if (WdQ.isFunction(B)) {
      return vAA(function (Z, G) {
        return ZdQ.map(function (Y, I) {
          return B(Z, Y, G, I);
        })(GdQ.innerFrom(A(Z, G)));
      }, Q);
    } else if (typeof B === "number") {
      Q = B;
    }
    return YdQ.operate(function (Z, G) {
      return IdQ.mergeInternals(Z, G, A, Q);
    });
  }
  bAA.mergeMap = vAA;
}