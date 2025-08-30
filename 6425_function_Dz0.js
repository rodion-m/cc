function Dz0(A, B, Q) {
  if (A.slice(0, B.length) != B) {
    throw Error(`string ${JSON.stringify(A)} doesn't start with prefix ${JSON.stringify(B)}; this is a bug`);
  }
  return Q + A.slice(B.length);
}