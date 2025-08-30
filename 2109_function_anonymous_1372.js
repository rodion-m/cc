(gy8, HM2) => {
  var Qr4 = IF();
  var Zr4 = wU();
  var Gr4 = (A, B, Q) => {
    let Z = null;
    let G = null;
    let Y = null;
    try {
      Y = new Zr4(B, Q);
    } catch (I) {
      return null;
    }
    A.forEach(I => {
      if (Y.test(I)) {
        if (!Z || G.compare(I) === 1) {
          Z = I;
          G = new Qr4(Z, Q);
        }
      }
    });
    return Z;
  };
  HM2.exports = Gr4;
}