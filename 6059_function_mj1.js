function mj1(A) {
  let B = {};
  B.startPosition = du(A);
  A += HM;
  B.endPosition = du(A);
  A += HM;
  B.startIndex = t1.getValue(A, "i32") >>> 0;
  A += ZQ;
  B.endIndex = t1.getValue(A, "i32") >>> 0;
  return B;
}