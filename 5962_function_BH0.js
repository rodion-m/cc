function BH0(A, B, Q, Z) {
  let G = Q - B;
  let Y = A.textCallback(B, Z);
  if (Y) {
    B += Y.length;
    while (B < Q) {
      let I = A.textCallback(B, Z);
      if (I && I.length > 0) {
        B += I.length;
        Y += I;
      } else {
        break;
      }
    }
    if (B > Q) {
      Y = Y.slice(0, G);
    }
  }
  return Y ?? "";
}