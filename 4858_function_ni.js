function ni(A, B) {
  let Q = P7(A);
  let Z = P7(B);
  let G = Q.replace(/^\/private\/var\//, "/var/").replace(/^\/private\/tmp(\/|$)/, "/tmp$1");
  let Y = Z.replace(/^\/private\/var\//, "/var/").replace(/^\/private\/tmp(\/|$)/, "/tmp$1");
  if (!G.startsWith(Y)) {
    return false;
  }
  let I = G[Y.length];
  if (I === undefined || I === RVA) {
    return true;
  }
  return false;
}