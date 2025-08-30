(A, B, Q = {}) => {
  let Z = new FC(B, Q);
  A = A.filter(G => Z.match(G));
  if (Z.options.nonull && !A.length) {
    A.push(B);
  }
  return A;
}