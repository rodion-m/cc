function IR5(A = 1, B = 3) {
  let Q = new Map();
  let Z = Math.pow(10, B);
  return {
    get(G) {
      let Y = G.match(YR5).length;
      if (Q.has(Y)) {
        return Q.get(Y);
      }
      let I = 1 / Math.pow(Y, A * 0.5);
      let W = parseFloat(Math.round(I * Z) / Z);
      Q.set(Y, W);
      return W;
    },
    clear() {
      Q.clear();
    }
  };
}