function HVA(A, B) {
  let Q = [];
  let Z = B;
  while (Z) {
    Q.unshift(Z);
    Z = Z.parentUuid ? A.get(Z.parentUuid) : undefined;
  }
  return Q;
}