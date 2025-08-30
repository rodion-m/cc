function PP5(A, B) {
  let Q = [];
  let Z = A;
  while (Z) {
    let {
      isSidechain: G,
      parentUuid: Y,
      ...I
    } = Z;
    Q.unshift(I);
    Z = Z.parentUuid ? B.get(Z.parentUuid) : undefined;
  }
  return Q;
}