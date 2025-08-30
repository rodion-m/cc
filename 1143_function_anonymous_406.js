l0A => {
  Object.defineProperty(l0A, "__esModule", {
    value: true
  });
  l0A.isObservable = undefined;
  var tuQ = Y7();
  var c0A = g8();
  function euQ(A) {
    return !!A && (A instanceof tuQ.Observable || c0A.isFunction(A.lift) && c0A.isFunction(A.subscribe));
  }
  l0A.isObservable = euQ;
}