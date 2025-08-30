(gk1, nD0) => {
  var kBB = pD0();
  var _BB = yBB();
  function Mx6(A, B) {
    var Q = new _BB(B);
    return Q.process(A);
  }
  gk1 = nD0.exports = Mx6;
  gk1.FilterCSS = _BB;
  for (hk1 in kBB) {
    gk1[hk1] = kBB[hk1];
  }
  var hk1;
  if (typeof window !== "undefined") {
    window.filterCSS = nD0.exports;
  }
}