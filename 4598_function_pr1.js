function pr1(A, B) {
  if (B.ruleValue.ruleContent !== undefined) {
    return false;
  }
  if (B.ruleValue.toolName === A.name) {
    return true;
  }
  let Q = yy(B.ruleValue.toolName);
  let Z = yy(A.name);
  return Q !== null && Z !== null && Q.toolName === undefined && Q.serverName === Z.serverName;
}