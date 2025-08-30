function Jj6(A) {
  let B = DV(A);
  if (B.length === 0) {
    return true;
  }
  let Q = B[0]?.trim();
  if (!Q) {
    return true;
  }
  return !Zj6.includes(Q);
}