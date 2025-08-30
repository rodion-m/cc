function fmB(A) {
  let B = A.checkpoints;
  if (B) {
    for (let Q of B) {
      qo1(Q).catch(Z => {});
    }
  }
}