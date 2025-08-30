function TsB(A, B) {
  var Q = typeof A;
  B = B == null ? OsB : B;
  return !!B && (Q == "number" || Q != "symbol" && RsB.test(A)) && A > -1 && A % 1 == 0 && A < B;
}