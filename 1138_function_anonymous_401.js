y0A => {
  Object.defineProperty(y0A, "__esModule", {
    value: true
  });
  y0A.scheduled = undefined;
  var NuQ = D0A();
  var LuQ = E0A();
  var MuQ = q0A();
  var OuQ = Qn1();
  var RuQ = Zn1();
  var TuQ = ai1();
  var PuQ = ni1();
  var SuQ = gK1();
  var juQ = ti1();
  var yuQ = si1();
  var kuQ = ri1();
  var _uQ = uK1();
  var xuQ = j0A();
  function vuQ(A, B) {
    if (A != null) {
      if (TuQ.isInteropObservable(A)) {
        return NuQ.scheduleObservable(A, B);
      }
      if (SuQ.isArrayLike(A)) {
        return MuQ.scheduleArray(A, B);
      }
      if (PuQ.isPromise(A)) {
        return LuQ.schedulePromise(A, B);
      }
      if (yuQ.isAsyncIterable(A)) {
        return RuQ.scheduleAsyncIterable(A, B);
      }
      if (juQ.isIterable(A)) {
        return OuQ.scheduleIterable(A, B);
      }
      if (_uQ.isReadableStreamLike(A)) {
        return xuQ.scheduleReadableStreamLike(A, B);
      }
    }
    throw kuQ.createInvalidObservableTypeError(A);
  }
  y0A.scheduled = vuQ;
}