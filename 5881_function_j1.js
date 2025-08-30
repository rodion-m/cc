function _j1() {
  let A = process.env.BASH_DEFAULT_TIMEOUT_MS;
  if (A) {
    let B = parseInt(A, 10);
    if (!isNaN(B) && B > 0) {
      return B;
    }
  }
  return 120000;
}