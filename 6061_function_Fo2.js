function Fo2(A) {
  let B = {};
  B.major_version = t1.getValue(A, "i32");
  A += ZQ;
  B.minor_version = t1.getValue(A, "i32");
  A += ZQ;
  B.field_count = t1.getValue(A, "i32");
  return B;
}