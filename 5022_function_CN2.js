function CN2(A) {
  let B = V0();
  let Q = mz(A);
  return B.customApiKeyResponses?.approved?.includes(Q) ?? false;
}