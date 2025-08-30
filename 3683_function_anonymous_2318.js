(A, B = true) => {
  if (!A) {
    return null;
  }
  try {
    return JSON.parse(A);
  } catch (Q) {
    if (B) {
      w1(Q);
    }
    return null;
  }
}