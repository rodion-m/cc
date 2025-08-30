X2A => {
  Object.defineProperty(X2A, "__esModule", {
    value: true
  });
  X2A.timer = undefined;
  var BcQ = Y7();
  var QcQ = LK();
  var ZcQ = mB1();
  var GcQ = cK1();
  function YcQ(A = 0, B, Q = QcQ.async) {
    var Z = -1;
    if (B != null) {
      if (ZcQ.isScheduler(B)) {
        Q = B;
      } else {
        Z = B;
      }
    }
    return new BcQ.Observable(function (G) {
      var Y = GcQ.isValidDate(A) ? +A - Q.now() : A;
      if (Y < 0) {
        Y = 0;
      }
      var I = 0;
      return Q.schedule(function () {
        if (!G.closed) {
          G.next(I++);
          if (Z >= 0) {
            this.schedule(undefined, Z);
          } else {
            G.complete();
          }
        }
      }, Y);
    });
  }
  X2A.timer = YcQ;
}