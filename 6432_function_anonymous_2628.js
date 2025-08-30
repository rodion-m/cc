function (A, B = {}) {
  var Q;
  if (B.intlSegmenter) {
    if (B.intlSegmenter.resolvedOptions().granularity != "word") {
      throw new Error("The segmenter passed must have a granularity of \"word\"");
    }
    Q = Array.from(B.intlSegmenter.segment(A), function (Y) {
      return Y.segment;
    });
  } else {
    Q = A.match(Kj6) || [];
  }
  var Z = [];
  var G = null;
  Q.forEach(function (Y) {
    if (/\s/.test(Y)) {
      if (G == null) {
        Z.push(Y);
      } else {
        Z.push(Z.pop() + Y);
      }
    } else if (/\s/.test(G)) {
      if (Z[Z.length - 1] == G) {
        Z.push(Z.pop() + Y);
      } else {
        Z.push(G + Y);
      }
    } else {
      Z.push(Y);
    }
    G = Y;
  });
  return Z;
}