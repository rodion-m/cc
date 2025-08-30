function $M0(A) {
  let B = yD5();
  let Q = BA();
  let Z = A.startsWith(B) ? "~" + A.slice(B.length) : null;
  let G = A.startsWith(Q) ? "./" + kD5(Q, A) : null;
  if (Z && G) {
    if (Z.length <= G.length) {
      return Z;
    } else {
      return G;
    }
  }
  return Z || G || A;
}