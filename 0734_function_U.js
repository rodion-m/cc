(A, B) => () => {
  if (!B) {
    A((B = {
      exports: {}
    }).exports, B);
  }
  return B.exports;
}