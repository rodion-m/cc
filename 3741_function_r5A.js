(A, B = {}) => {
  VQ1(A);
  if (B.nobrace || !/\{(?:(?!\{).)*\}/.test(A)) {
    return [A];
  }
  return i5A.default(A);
}