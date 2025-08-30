hBA => {
  Object.defineProperty(hBA, "__esModule", {
    value: true
  });
  hBA.count = undefined;
  var kpQ = mf();
  function _pQ(A) {
    return kpQ.reduce(function (B, Q, Z) {
      if (!A || A(Q, Z)) {
        return B + 1;
      } else {
        return B;
      }
    }, 0);
  }
  hBA.count = _pQ;
}