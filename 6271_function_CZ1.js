function CZ1(A) {
  let B = A.match(/^cell-(\d+)$/);
  if (B && B[1]) {
    let Q = parseInt(B[1], 10);
    if (isNaN(Q)) {
      return undefined;
    } else {
      return Q;
    }
  }
  return;
}