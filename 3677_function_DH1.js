function DH1(A, B) {
  return A.substring(0, B.offset) + B.content + A.substring(B.offset + B.length);
}