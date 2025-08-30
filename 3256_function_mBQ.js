function mBQ(A, B) {
  let Q = P0.toCamelCase(" " + B);
  ["get", "set", "has"].forEach(Z => {
    Object.defineProperty(A, Z + Q, {
      value: function (G, Y, I) {
        return this[Z].call(this, B, G, Y, I);
      },
      configurable: true
    });
  });
}