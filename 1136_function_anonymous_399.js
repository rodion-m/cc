R0A => {
  Object.defineProperty(R0A, "__esModule", {
    value: true
  });
  R0A.scheduleAsyncIterable = undefined;
  var UuQ = Y7();
  var O0A = $R();
  function EuQ(A, B) {
    if (!A) {
      throw new Error("Iterable cannot be null");
    }
    return new UuQ.Observable(function (Q) {
      O0A.executeSchedule(Q, B, function () {
        var Z = A[Symbol.asyncIterator]();
        O0A.executeSchedule(Q, B, function () {
          Z.next().then(function (G) {
            if (G.done) {
              Q.complete();
            } else {
              Q.next(G.value);
            }
          });
        }, 0, true);
      });
    });
  }
  R0A.scheduleAsyncIterable = EuQ;
}