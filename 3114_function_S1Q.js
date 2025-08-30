function S1Q(A, B, Q, Z, G, Y, I) {
  switch (Q) {
    case P1Q:
      if (A.byteLength != B.byteLength || A.byteOffset != B.byteOffset) {
        return false;
      }
      A = A.buffer;
      B = B.buffer;
    case T1Q:
      if (A.byteLength != B.byteLength || !Y(new lc(A), new lc(B))) {
        return false;
      }
      return true;
    case E1Q:
    case $1Q:
    case N1Q:
      return jq(+A, +B);
    case w1Q:
      return A.name == B.name && A.message == B.message;
    case L1Q:
    case O1Q:
      return A == B + "";
    case q1Q:
      var W = Qy0;
    case M1Q:
      var J = Z & C1Q;
      W ||= ic;
      if (A.size != B.size && !J) {
        return false;
      }
      var X = I.get(A);
      if (X) {
        return X == B;
      }
      Z |= U1Q;
      I.set(A, B);
      var F = pJ1(W(A), W(B), Z, G, Y, I);
      I.delete(A);
      return F;
    case R1Q:
      if (cu1) {
        return cu1.call(A) == cu1.call(B);
      }
  }
  return false;
}