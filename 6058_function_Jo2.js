function Jo2(A, B) {
  bU(A, B.startPosition);
  A += HM;
  bU(A, B.endPosition);
  A += HM;
  t1.setValue(A, B.startIndex, "i32");
  A += ZQ;
  t1.setValue(A, B.endIndex, "i32");
  A += ZQ;
}