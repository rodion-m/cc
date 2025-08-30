function pVA(A) {
  if (!in4(A)) {
    throw new Error("Invalid API key format. API key must contain only alphanumeric characters, dashes, and underscores.");
  }
  let B = V0();
  EN2();
  if (process.platform === "darwin") {
    try {
      let Z = F91();
      a7(`security add-generic-password -a $USER -s "${Z}" -w ${A}`);
    } catch (Z) {
      w1(Z);
      B.primaryApiKey = A;
    }
  } else {
    B.primaryApiKey = A;
  }
  if (!B.customApiKeyResponses) {
    B.customApiKeyResponses = {
      approved: [],
      rejected: []
    };
  }
  if (!B.customApiKeyResponses.approved) {
    B.customApiKeyResponses.approved = [];
  }
  let Q = mz(A);
  if (!B.customApiKeyResponses.approved.includes(Q)) {
    B.customApiKeyResponses.approved.push(Q);
  }
  PA(B);
  H81.cache.clear?.();
}