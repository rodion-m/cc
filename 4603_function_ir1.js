function ir1(A, B, Q) {
  let Z = new Map();
  let G = [];
  switch (Q) {
    case "allow":
      G = Fh(A);
      break;
    case "deny":
      G = gi(A);
      break;
    case "ask":
      G = jz1(A);
      break;
  }
  for (let Y of G) {
    if (Y.ruleValue.toolName === B && Y.ruleValue.ruleContent !== undefined && Y.ruleBehavior === Q) {
      Z.set(Y.ruleValue.ruleContent, Y);
    }
  }
  return Z;
}