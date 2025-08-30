function jK6(A) {
  let B = new az(A);
  delete B.promptCaching;
  delete B.messages.batches;
  delete B.messages.countTokens;
  return B;
}