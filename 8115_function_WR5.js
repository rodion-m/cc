function WR5(A, {
  getFn: B = i9.getFn,
  fieldNormWeight: Q = i9.fieldNormWeight
} = {}) {
  let {
    keys: Z,
    records: G
  } = A;
  let Y = new $g1({
    getFn: B,
    fieldNormWeight: Q
  });
  Y.setKeys(Z);
  Y.setIndexRecords(G);
  return Y;
}