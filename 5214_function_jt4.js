function jt4(A, B) {
  let Q = A.nodeName === "#text" ? A.nodeValue : sO1(A);
  let Z = VI0(Q);
  if (Z.width <= B) {
    return Z;
  }
  if (Z.width >= 1 && B > 0 && B < 1) {
    return Z;
  }
  let G = A.style?.textWrap ?? "wrap";
  let Y = Ju(Q, B, G);
  return VI0(Y);
}