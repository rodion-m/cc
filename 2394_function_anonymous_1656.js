(t27, v0B) => {
  v0B.exports = function A(B) {
    var Q = 0;
    var Z = B.length;
    var G = 0;
    var Y;
    while (G < Z) {
      Q++;
      Y = B.charCodeAt(G++);
      if (Y >= 55296 && Y <= 56319 && G < Z) {
        Y = B.charCodeAt(G);
        if ((Y & 64512) == 56320) {
          G++;
        }
      }
    }
    return Q;
  };
}