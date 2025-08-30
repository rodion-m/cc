function OXA() {
  let A = D9();
  if (!A.allowedTools && !A.ignorePatterns) {
    return;
  }
  let B = {
    ...A
  };
  let Q = vG9(A, bi("localSettings"));
  if (Q.length > 0) {
    Nz1({
      ruleValues: Q.map(Xz),
      ruleBehavior: "allow"
    }, "localSettings");
  }
  B.allowedTools = [];
  let Z = bG9(A, bi("localSettings"));
  if (Z.length > 0) {
    Nz1({
      ruleValues: Z,
      ruleBehavior: "deny"
    }, "localSettings");
  }
  delete B.ignorePatterns;
  u8(B);
}