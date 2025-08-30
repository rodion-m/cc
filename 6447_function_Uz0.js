function Uz0(A) {
  Uz0 = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (B) {
    return typeof B;
  } : function (B) {
    if (B && typeof Symbol == "function" && B.constructor === Symbol && B !== Symbol.prototype) {
      return "symbol";
    } else {
      return typeof B;
    }
  };
  return Uz0(A);
}