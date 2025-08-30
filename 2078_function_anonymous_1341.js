(Jy8, GL2) => {
  var QL2 = /^[0-9]+$/;
  var ZL2 = (A, B) => {
    let Q = QL2.test(A);
    let Z = QL2.test(B);
    if (Q && Z) {
      A = +A;
      B = +B;
    }
    if (A === B) {
      return 0;
    } else if (Q && !Z) {
      return -1;
    } else if (Z && !Q) {
      return 1;
    } else if (A < B) {
      return -1;
    } else {
      return 1;
    }
  };
  var _a4 = (A, B) => ZL2(B, A);
  GL2.exports = {
    compareIdentifiers: ZL2,
    rcompareIdentifiers: _a4
  };
}