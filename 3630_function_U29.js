function U29(A, B) {
  if (!B) {
    return true;
  }
  if (A.length === 0) {
    return false;
  }
  if (B.isExclusive) {
    return !A.some(Q => B.exclude.includes(Q));
  } else {
    return A.some(Q => B.include.includes(Q));
  }
}