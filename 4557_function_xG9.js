function xG9(A, B) {
  if (!A || !A.permissions) {
    return [];
  }
  let {
    permissions: Q
  } = A;
  let Z = [];
  for (let G of _G9) {
    let Y = Q[G];
    if (Y) {
      for (let I of Y) {
        Z.push({
          source: B,
          ruleBehavior: G,
          ruleValue: Xz(I)
        });
      }
    }
  }
  return Z;
}