BLA => {
  Object.defineProperty(BLA, "__esModule", {
    value: true
  });
  BLA.default = undefined;
  var gM9 = uM9(X1("crypto"));
  function uM9(A) {
    if (A && A.__esModule) {
      return A;
    } else {
      return {
        default: A
      };
    }
  }
  var mM9 = {
    randomUUID: gM9.default.randomUUID
  };
  BLA.default = mM9;
}