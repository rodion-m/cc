function Cz0(A, B, Q) {
  if (!B) {
    return A + Q;
  }
  if (A.slice(-B.length) != B) {
    throw Error(`string ${JSON.stringify(A)} doesn't end with suffix ${JSON.stringify(B)}; this is a bug`);
  }
  return A.slice(0, -B.length) + Q;
}