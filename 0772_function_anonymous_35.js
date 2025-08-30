(wd5, z_0) => {
  z_0.exports = function A() {
    if (typeof Symbol !== "function" || typeof Object.getOwnPropertySymbols !== "function") {
      return false;
    }
    if (typeof Symbol.iterator === "symbol") {
      return true;
    }
    var B = {};
    var Q = Symbol("test");
    var Z = Object(Q);
    if (typeof Q === "string") {
      return false;
    }
    if (Object.prototype.toString.call(Q) !== "[object Symbol]") {
      return false;
    }
    if (Object.prototype.toString.call(Z) !== "[object Symbol]") {
      return false;
    }
    var G = 42;
    B[Q] = G;
    for (var Y in B) {
      return false;
    }
    if (typeof Object.keys === "function" && Object.keys(B).length !== 0) {
      return false;
    }
    if (typeof Object.getOwnPropertyNames === "function" && Object.getOwnPropertyNames(B).length !== 0) {
      return false;
    }
    var I = Object.getOwnPropertySymbols(B);
    if (I.length !== 1 || I[0] !== Q) {
      return false;
    }
    if (!Object.prototype.propertyIsEnumerable.call(B, Q)) {
      return false;
    }
    if (typeof Object.getOwnPropertyDescriptor === "function") {
      var W = Object.getOwnPropertyDescriptor(B, Q);
      if (W.value !== G || W.enumerable !== true) {
        return false;
      }
    }
    return true;
  };
}