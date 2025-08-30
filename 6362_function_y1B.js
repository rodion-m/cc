function y1B(A, B, Q) {
  let Z = M$(B, yQ, "deny");
  let G = Wz0(A, Z, Q);
  let Y = M$(B, yQ, "ask");
  let I = Wz0(A, Y, Q);
  let W = M$(B, yQ, "allow");
  let J = Wz0(A, W, Q);
  return {
    matchingDenyRules: G,
    matchingAskRules: I,
    matchingAllowRules: J
  };
}