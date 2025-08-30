function Oo(A) {
  let B = 0;
  for (let Q of A.split(`
`)) {
    B = Math.max(B, B3(Q));
  }
  return B;
}