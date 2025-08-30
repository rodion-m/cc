function ur2(A, B) {
  try {
    let Q = new URL(A).hostname;
    return B.some(Z => mr2(Q, Z));
  } catch {
    return false;
  }
}