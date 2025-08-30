function vXA(A, B) {
  let Q = new Map();
  for (let G of A) {
    let Y = `${G.source}:${G.ruleBehavior}`;
    if (!Q.has(Y)) {
      Q.set(Y, []);
    }
    Q.get(Y).push(G.ruleValue);
  }
  let Z = [];
  for (let [G, Y] of Q) {
    let [I, W] = G.split(":");
    Z.push({
      type: B,
      rules: Y,
      behavior: W,
      destination: I
    });
  }
  return Z;
}