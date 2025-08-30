_1A => {
  Object.defineProperty(_1A, "__esModule", {
    value: true
  });
  _1A.empty = _1A.EMPTY = undefined;
  var k1A = Y7();
  _1A.EMPTY = new k1A.Observable(function (A) {
    return A.complete();
  });
  function XgQ(A) {
    if (A) {
      return FgQ(A);
    } else {
      return _1A.EMPTY;
    }
  }
  _1A.empty = XgQ;
  function FgQ(A) {
    return new k1A.Observable(function (B) {
      return A.schedule(function () {
        return B.complete();
      });
    });
  }
}