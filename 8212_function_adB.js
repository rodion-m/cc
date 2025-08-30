async function adB(A, B = false) {
  if (!A && !B) {
    return [];
  }
  if (A === "" || A === "." || A === "./") {
    let Q = await uR5();
    pdB();
    return Q.slice(0, qg1).map(mT0);
  }
  try {
    let Q = Date.now();
    let Z = Q - uT0 > vR5;
    if (wg1.length === 0) {
      wg1 = await idB();
      uT0 = Q;
    } else if (Z) {
      pdB();
    }
    let G = A;
    let Y = "." + WJ.sep;
    if (A.startsWith(Y)) {
      G = A.substring(2);
    }
    return gR5(wg1, G);
  } catch (Q) {
    w1(Q);
    return [];
  }
}