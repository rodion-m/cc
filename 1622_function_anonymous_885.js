XLA => {
  Object.defineProperty(XLA, "__esModule", {
    value: true
  });
  XLA.default = undefined;
  var iM9 = nM9(X1("crypto"));
  function nM9(A) {
    if (A && A.__esModule) {
      return A;
    } else {
      return {
        default: A
      };
    }
  }
  function aM9(A) {
    if (Array.isArray(A)) {
      A = Buffer.from(A);
    } else if (typeof A === "string") {
      A = Buffer.from(A, "utf8");
    }
    return iM9.default.createHash("sha1").update(A).digest();
  }
  var sM9 = aM9;
  XLA.default = sM9;
}