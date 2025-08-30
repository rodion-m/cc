$0A => {
  Object.defineProperty($0A, "__esModule", {
    value: true
  });
  $0A.scheduleArray = undefined;
  var VuQ = Y7();
  function KuQ(A, B) {
    return new VuQ.Observable(function (Q) {
      var Z = 0;
      return B.schedule(function () {
        if (Z === A.length) {
          Q.complete();
        } else {
          Q.next(A[Z++]);
          if (!Q.closed) {
            this.schedule();
          }
        }
      });
    });
  }
  $0A.scheduleArray = KuQ;
}