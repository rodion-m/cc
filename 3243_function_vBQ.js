function vBQ(A) {
  function B(Q, Z, G, Y) {
    let I = Q[Y++];
    if (I === "__proto__") {
      return true;
    }
    let W = Number.isFinite(+I);
    let J = Y >= Q.length;
    I = !I && P0.isArray(G) ? G.length : I;
    if (J) {
      if (P0.hasOwnProp(G, I)) {
        G[I] = [G[I], Z];
      } else {
        G[I] = Z;
      }
      return !W;
    }
    if (!G[I] || !P0.isObject(G[I])) {
      G[I] = [];
    }
    if (B(Q, Z, G[I], Y) && P0.isArray(G[I])) {
      G[I] = xBQ(G[I]);
    }
    return !W;
  }
  if (P0.isFormData(A) && P0.isFunction(A.entries)) {
    let Q = {};
    P0.forEachEntry(A, (Z, G) => {
      B(_BQ(Z), G, Q, 0);
    });
    return Q;
  }
  return null;
}