aNA => {
  Object.defineProperty(aNA, "__esModule", {
    value: true
  });
  aNA.default = undefined;
  var yM9 = kM9(X1("crypto"));
  function kM9(A) {
    if (A && A.__esModule) {
      return A;
    } else {
      return {
        default: A
      };
    }
  }
  function _M9(A) {
    if (Array.isArray(A)) {
      A = Buffer.from(A);
    } else if (typeof A === "string") {
      A = Buffer.from(A, "utf8");
    }
    return yM9.default.createHash("md5").update(A).digest();
  }
  var xM9 = _M9;
  aNA.default = xM9;
}