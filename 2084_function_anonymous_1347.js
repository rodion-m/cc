(zy8, $L2) => {
  var EL2 = Iu();
  var ma4 = (A, B) => {
    let Q = EL2(A, null, true);
    let Z = EL2(B, null, true);
    let G = Q.compare(Z);
    if (G === 0) {
      return null;
    }
    let Y = G > 0;
    let I = Y ? Q : Z;
    let W = Y ? Z : Q;
    let J = !!I.prerelease.length;
    if (!!W.prerelease.length && !J) {
      if (!W.patch && !W.minor) {
        return "major";
      }
      if (W.compareMain(I) === 0) {
        if (W.minor && !W.patch) {
          return "minor";
        }
        return "patch";
      }
    }
    let F = J ? "pre" : "";
    if (Q.major !== Z.major) {
      return F + "major";
    }
    if (Q.minor !== Z.minor) {
      return F + "minor";
    }
    if (Q.patch !== Z.patch) {
      return F + "patch";
    }
    return "prerelease";
  };
  $L2.exports = ma4;
}