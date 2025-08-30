function TT2(A) {
  let B = [];
  for (let Q of A) {
    if (Q.code === wZ.reset.open) {
      B = [];
    } else if (gI0.has(Q.code)) {
      B = B.filter(Z => Z.endCode !== Q.code);
    } else {
      B = B.filter(Z => Z.endCode !== Q.endCode);
      B.push(Q);
    }
  }
  return B;
}