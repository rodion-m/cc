function ek1(A, B) {
  return Sj(A, (Q, Z) => {
    if (Array.isArray(Q)) {
      return Q.map(G => ek1(G, B));
    }
    if (ib(Q)) {
      return ek1(Q, B);
    }
    return B(Q, Z, A);
  });
}