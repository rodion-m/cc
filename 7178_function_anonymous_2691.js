async () => {
  NPB();
  let A = await cN0();
  let B = [];
  let Q = [];
  let Z = [];
  let G = M1();
  for (let Y of Object.keys(A.repositories)) {
    let I;
    try {
      I = LPB(Y);
    } catch {
      Z.push({
        repository: Y,
        error: `Invalid repository key format: ${Y}`
      });
      continue;
    }
    if (!G.existsSync(I)) {
      Z.push({
        repository: Y,
        error: `Repository directory not found: ${I}`
      });
      continue;
    }
    try {
      let W = fX5(I, Y);
      for (let J of W) {
        if (J.enabled) {
          B.push(J);
        } else {
          Q.push(J);
        }
      }
    } catch (W) {
      Z.push({
        repository: Y,
        error: W instanceof Error ? W.message : String(W)
      });
    }
  }
  x1(`Found ${B.length + Q.length} plugins (${B.length} enabled, ${Q.length} disabled) from ${Object.keys(A.repositories).length} repositories`);
  return {
    enabled: B,
    disabled: Q,
    errors: Z
  };
}