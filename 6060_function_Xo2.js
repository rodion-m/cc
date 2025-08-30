function Xo2(A, B = fB) {
  bU(B, A.startPosition);
  B += HM;
  bU(B, A.oldEndPosition);
  B += HM;
  bU(B, A.newEndPosition);
  B += HM;
  t1.setValue(B, A.startIndex, "i32");
  B += ZQ;
  t1.setValue(B, A.oldEndIndex, "i32");
  B += ZQ;
  t1.setValue(B, A.newEndIndex, "i32");
  B += ZQ;
}