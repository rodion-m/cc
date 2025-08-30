function iyB(A, B = 100) {
  if (A.length === 0) {
    return "";
  }
  let Q = BA();
  let Z = A.slice(0, 2);
  let G = A.length > 2;
  let Y = G ? 3 : 0;
  let I = (Z.length - 1) * 2;
  let W = B - I - Y;
  let J = Math.floor(W / Z.length);
  let F = Z.map(V => {
    if (V.startsWith(Q + nyB.sep)) {
      V = V.slice(Q.length + 1);
    }
    if (V.length <= J) {
      return V;
    }
    return "…" + V.slice(-(J - 1));
  }).join(", ");
  if (G) {
    F += ", …";
  }
  return F;
}