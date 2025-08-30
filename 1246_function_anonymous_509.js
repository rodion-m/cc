X9A => {
  Object.defineProperty(X9A, "__esModule", {
    value: true
  });
  X9A.multicast = undefined;
  var YaQ = uB1();
  var J9A = g8();
  var IaQ = iB1();
  function WaQ(A, B) {
    var Q = J9A.isFunction(A) ? A : function () {
      return A;
    };
    if (J9A.isFunction(B)) {
      return IaQ.connect(B, {
        connector: Q
      });
    }
    return function (Z) {
      return new YaQ.ConnectableObservable(Z, Q);
    };
  }
  X9A.multicast = WaQ;
}