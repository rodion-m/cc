function SK6(A) {
  let B = new Fw(A);
  delete B.batches;
  delete B.countTokens;
  return B;
}