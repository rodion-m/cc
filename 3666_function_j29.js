function j29(A, B) {
  let Q = 0;
  let Z = 0;
  let G = B.tabSize || 4;
  while (Q < A.length) {
    let Y = A.charAt(Q);
    if (Y === Yz[1]) {
      Z++;
    } else if (Y === "\t") {
      Z += G;
    } else {
      break;
    }
    Q++;
  }
  return Math.floor(Z / G);
}