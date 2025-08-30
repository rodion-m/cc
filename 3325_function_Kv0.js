(A, ...B) => {
  try {
    return !!A(...B);
  } catch (Q) {
    return false;
  }
}