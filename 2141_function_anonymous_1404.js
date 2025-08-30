(Av8, pI0) => {
  var vT2 = (A, B) => {
    for (let Q of Reflect.ownKeys(B)) {
      Object.defineProperty(A, Q, Object.getOwnPropertyDescriptor(B, Q));
    }
    return A;
  };
  pI0.exports = vT2;
  pI0.exports.default = vT2;
}