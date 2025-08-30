function yP(A) {
  let B = A.split(`
`);
  let Q = 0;
  while (Q < B.length && B[Q]?.trim() === "") {
    Q++;
  }
  let Z = B.length - 1;
  while (Z >= 0 && B[Z]?.trim() === "") {
    Z--;
  }
  if (Q > Z) {
    return "";
  }
  return B.slice(Q, Z + 1).join(`
`);
}