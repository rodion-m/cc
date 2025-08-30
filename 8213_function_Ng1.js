function Ng1(A, B, Q, Z, G, Y) {
  let I = typeof A === "string" ? A : A.displayText;
  let W = B.substring(0, Z) + I + B.substring(Z + Q.length);
  G(W);
  let J = Z + I.length;
  Y(J);
}