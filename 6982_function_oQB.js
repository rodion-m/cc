function oQB(A, B) {
  if (A.size === 0 || B.size === 0) {
    return false;
  }
  for (let Q of A) {
    if (!B.has(Q)) {
      return false;
    }
  }
  return true;
}