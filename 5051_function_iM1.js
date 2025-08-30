function iM1(A) {
  let B = V0();
  if (B.customApiKeyResponses?.approved?.includes(A)) {
    return "approved";
  }
  if (B.customApiKeyResponses?.rejected?.includes(A)) {
    return "rejected";
  }
  return "new";
}