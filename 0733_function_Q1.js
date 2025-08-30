(A, B, Q) => {
  Q = A != null ? CnB(UnB(A)) : {};
  let Z = B || !A || !A.__esModule ? yu1(Q, "default", {
    value: A,
    enumerable: true
  }) : Q;
  for (let G of EnB(A)) {
    if (!$nB.call(Z, G)) {
      yu1(Z, G, {
        get: () => A[G],
        enumerable: true
      });
    }
  }
  return Z;
}