m2A => {
  Object.defineProperty(m2A, "__esModule", {
    value: true
  });
  m2A.range = undefined;
  var fcQ = Y7();
  var hcQ = K$();
  function gcQ(A, B, Q) {
    if (B == null) {
      B = A;
      A = 0;
    }
    if (B <= 0) {
      return hcQ.EMPTY;
    }
    var Z = B + A;
    return new fcQ.Observable(Q ? function (G) {
      var Y = A;
      return Q.schedule(function () {
        if (Y < Z) {
          G.next(Y++);
          this.schedule();
        } else {
          G.complete();
        }
      });
    } : function (G) {
      var Y = A;
      while (Y < Z && !G.closed) {
        G.next(Y++);
      }
      G.complete();
    });
  }
  m2A.range = gcQ;
}