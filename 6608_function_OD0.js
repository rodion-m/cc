async function OD0(A) {
  if (!A) {
    A = 43;
  }
  if (A < 43 || A > 128) {
    throw `Expected a length between 43 and 128. Received ${A}.`;
  }
  let B = await w_6(A);
  let Q = await q_6(B);
  return {
    code_verifier: B,
    code_challenge: Q
  };
}