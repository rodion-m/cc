function SI9(A) {
  return A.map(B => {
    let {
      isSidechain: Q,
      parentUuid: Z,
      ...G
    } = B;
    return G;
  });
}