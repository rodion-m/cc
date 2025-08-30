E9A => {
  Object.defineProperty(E9A, "__esModule", {
    value: true
  });
  E9A.publishBehavior = undefined;
  var qaQ = di1();
  var NaQ = uB1();
  function LaQ(A) {
    return function (B) {
      var Q = new qaQ.BehaviorSubject(A);
      return new NaQ.ConnectableObservable(B, function () {
        return Q;
      });
    };
  }
  E9A.publishBehavior = LaQ;
}