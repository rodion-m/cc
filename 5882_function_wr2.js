function wr2() {
  let A = process.env.BASH_MAX_TIMEOUT_MS;
  if (A) {
    let B = parseInt(A, 10);
    if (!isNaN(B) && B > 0) {
      return Math.max(B, _j1());
    }
  }
  return Math.max(600000, _j1());
}