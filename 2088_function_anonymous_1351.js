(Ey8, TL2) => {
  var aa4 = Iu();
  var sa4 = (A, B) => {
    let Q = aa4(A, B);
    if (Q && Q.prerelease.length) {
      return Q.prerelease;
    } else {
      return null;
    }
  };
  TL2.exports = sa4;
}