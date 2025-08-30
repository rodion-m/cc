function Nz1({
  ruleValues: A,
  ruleBehavior: B
}, Q) {
  if (A.length < 1) {
    return true;
  }
  let Z = A.map(r6);
  let G = $G(Q) || fG9();
  try {
    let Y = G.permissions || {};
    let I = {
      ...G,
      permissions: {
        ...Y,
        [B]: [...(Y[B] || []), ...Z]
      }
    };
    let W = y4(Q, I);
    if (W.error) {
      throw W.error;
    }
    return true;
  } catch (Y) {
    w1(Y instanceof Error ? Y : new Error(String(Y)));
    return false;
  }
}