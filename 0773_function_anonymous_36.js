(qd5, C_0) => {
  var D_0 = typeof Symbol !== "undefined" && Symbol;
  var U2Q = Im1();
  C_0.exports = function A() {
    if (typeof D_0 !== "function") {
      return false;
    }
    if (typeof Symbol !== "function") {
      return false;
    }
    if (typeof D_0("foo") !== "symbol") {
      return false;
    }
    if (typeof Symbol("bar") !== "symbol") {
      return false;
    }
    return U2Q();
  };
}