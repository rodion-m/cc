(hy8, VM2) => {
  var es4 = IF();
  var Ar4 = wU();
  var Br4 = (A, B, Q) => {
    let Z = null;
    let G = null;
    let Y = null;
    try {
      Y = new Ar4(B, Q);
    } catch (I) {
      return null;
    }
    A.forEach(I => {
      if (Y.test(I)) {
        if (!Z || G.compare(I) === -1) {
          Z = I;
          G = new es4(Z, Q);
        }
      }
    });
    return Z;
  };
  VM2.exports = Br4;
}