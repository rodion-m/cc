function Lz1() {
  let A = [];
  let B = D9();
  for (let Q of B.allowedTools) {
    A.push({
      source: "projectSettings",
      ruleBehavior: "allow",
      ruleValue: Xz(Q)
    });
  }
  for (let Q of L$) {
    A.push(...bi(Q));
  }
  return A;
}