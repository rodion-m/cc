Ob0 => {
  Object.defineProperty(Ob0, "__esModule", {
    value: true
  });
  Ob0.SDKType = undefined;
  var Mb0 = {};
  var El;
  Ob0.SDKType = {
    _get: A => {
      return (Mb0[A] ?? "js-mono") + (El ?? "");
    },
    _setClientType(A, B) {
      Mb0[A] = B;
    },
    _setBindingType(A) {
      if (!El || El === "-react") {
        El = "-" + A;
      }
    }
  };
}