function uu1(A, B) {
  if (typeof A != "function" || B != null && typeof B != "function") {
    throw new TypeError($oB);
  }
  function Q() {
    var Z = arguments;
    var G = B ? B.apply(this, Z) : Z[0];
    var Y = Q.cache;
    if (Y.has(G)) {
      return Y.get(G);
    }
    var I = A.apply(this, Z);
    Q.cache = Y.set(G, I) || Y;
    return I;
  }
  Q.cache = new (uu1.Cache || pb)();
  return Q;
}