function RXA(A) {
  let B = r6(A.ruleValue);
  let Q = $G(A.source);
  if (!Q || !Q.permissions) {
    return false;
  }
  let Z = Q.permissions[A.ruleBehavior];
  if (!Z || !Z.includes(B)) {
    return false;
  }
  try {
    let G = {
      ...Q,
      permissions: {
        ...Q.permissions,
        [A.ruleBehavior]: Z.filter(I => I !== B)
      }
    };
    let {
      error: Y
    } = y4(A.source, G);
    if (Y) {
      return false;
    }
    return true;
  } catch (G) {
    w1(G instanceof Error ? G : new Error(String(G)));
    return false;
  }
}