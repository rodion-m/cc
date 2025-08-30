U4A => {
  Object.defineProperty(U4A, "__esModule", {
    value: true
  });
  U4A.switchMapTo = undefined;
  var C4A = mp();
  var osQ = g8();
  function tsQ(A, B) {
    if (osQ.isFunction(B)) {
      return C4A.switchMap(function () {
        return A;
      }, B);
    } else {
      return C4A.switchMap(function () {
        return A;
      });
    }
  }
  U4A.switchMapTo = tsQ;
}