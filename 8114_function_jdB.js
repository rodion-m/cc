function jdB(A, B, {
  getFn: Q = i9.getFn,
  fieldNormWeight: Z = i9.fieldNormWeight
} = {}) {
  let G = new $g1({
    getFn: Q,
    fieldNormWeight: Z
  });
  G.setKeys(A.map(SdB));
  G.setSources(B);
  G.create();
  return G;
}