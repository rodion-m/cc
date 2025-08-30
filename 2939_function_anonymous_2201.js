(ub7, QfB) => {
  var gb7 = QfB.exports = {
    nextSkippingChildren: Vw5,
    nextAncestorSibling: WR0,
    next: Kw5,
    previous: Hw5,
    deepLastChild: BfB
  };
  function Vw5(A, B) {
    if (A === B) {
      return null;
    }
    if (A.nextSibling !== null) {
      return A.nextSibling;
    }
    return WR0(A, B);
  }
  function WR0(A, B) {
    for (A = A.parentNode; A !== null; A = A.parentNode) {
      if (A === B) {
        return null;
      }
      if (A.nextSibling !== null) {
        return A.nextSibling;
      }
    }
    return null;
  }
  function Kw5(A, B) {
    var Q = A.firstChild;
    if (Q !== null) {
      return Q;
    }
    if (A === B) {
      return null;
    }
    Q = A.nextSibling;
    if (Q !== null) {
      return Q;
    }
    return WR0(A, B);
  }
  function BfB(A) {
    while (A.lastChild) {
      A = A.lastChild;
    }
    return A;
  }
  function Hw5(A, B) {
    var Q = A.previousSibling;
    if (Q !== null) {
      return BfB(Q);
    }
    Q = A.parentNode;
    if (Q === B) {
      return null;
    }
    return Q;
  }
}