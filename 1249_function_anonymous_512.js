z9A => {
  Object.defineProperty(z9A, "__esModule", {
    value: true
  });
  z9A.pluck = undefined;
  var DaQ = qR();
  function CaQ() {
    var A = [];
    for (var B = 0; B < arguments.length; B++) {
      A[B] = arguments[B];
    }
    var Q = A.length;
    if (Q === 0) {
      throw new Error("list of properties cannot be empty.");
    }
    return DaQ.map(function (Z) {
      var G = Z;
      for (var Y = 0; Y < Q; Y++) {
        var I = G?.[A[Y]];
        if (typeof I !== "undefined") {
          G = I;
        } else {
          return;
        }
      }
      return G;
    });
  }
  z9A.pluck = CaQ;
}